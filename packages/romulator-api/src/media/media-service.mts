import { createReadStream } from "node:fs";
import { unlink } from "node:fs/promises";
import { Readable } from "node:stream";

import {
  ForbiddenException,
  Inject,
  Injectable,
  NotAcceptableException,
  NotFoundException,
  StreamableFile,
} from "@nestjs/common";
import { createError, firstDefined, firstTruthy } from "@zthun/helpful-fn";
import {
  type IZDataRequest,
  type IZPage,
  ZDataSearchFields,
  ZDataSourceStatic,
  ZDataSourceStaticOptionsBuilder,
  ZPageBuilder,
} from "@zthun/helpful-query";
import {
  type IZLogger,
  ZLogEntryBuilder,
  ZLoggerContext,
} from "@zthun/lumberjacky-log";
import { ZLoggerToken } from "@zthun/lumberjacky-nest";
import {
  type IZRomulatorMedia,
  ZRomulatorMediaBuilder,
} from "@zthun/romulator-client";
import type { IZRestfulDelete, IZRestfulGet } from "@zthun/webigail-rest";
import { ZMimeTypeImage } from "@zthun/webigail-url";
import { findIndex } from "lodash-es";
import { lookup } from "mime-types";

import type { IZRomulatorFilesRepository } from "../files/files-repository.mjs";
import { ZRomulatorFilesRepositoryToken } from "../files/files-repository.mjs";
import type { IZRomulatorMediaGenerator } from "./media-generator.mjs";
import { ZRomulatorMediaGeneratorToken } from "./media-generator.mjs";

/**
 * The injection token for the media service.
 */
export const ZRomulatorMediaToken = Symbol("romulator-media-service");

/**
 * Lists, streams, and deletes media assets.
 */
export interface IZRomulatorMediaService
  extends IZRestfulGet<IZRomulatorMedia>, IZRestfulDelete {
  /**
   * Queries media.
   *
   * @param req -
   *        The paging, filtering, search, and sorting options.
   *
   * @returns
   *        The requested page and total matching count.
   */
  list(req: IZDataRequest): Promise<IZPage<IZRomulatorMedia>>;
  /**
   * Streams an asset or generates a fallback SVG when the file is missing.
   *
   * @param id -
   *        The requested media identifier.
   * @param accept -
   *        The comma-separated media types accepted by the client.
   *
   * @returns
   *        The file stream or generated image.
   *
   * @throws
   *        The promise rejects with a `NotAcceptableException` when the client
   *        does not accept the response media type.
   */
  download(id: string, accept: string): Promise<StreamableFile>;
}

/**
 * Serves media from the library and generates fallback images.
 */
@Injectable()
export class ZRomulatorMediaService implements IZRomulatorMediaService {
  private _logger: IZLogger;

  /**
   * Initializes a new instance of this object.
   *
   * @param _generator -
   *        The generator used for fallback assets.
   * @param _files -
   *        The index of files in the games media directory.
   * @param logger -
   *        The logger for media operations.
   */
  public constructor(
    @Inject(ZRomulatorMediaGeneratorToken)
    private _generator: IZRomulatorMediaGenerator,
    @Inject(ZRomulatorFilesRepositoryToken)
    private _files: IZRomulatorFilesRepository,
    @Inject(ZLoggerToken)
    logger: IZLogger,
  ) {
    this._logger = new ZLoggerContext("ZRomulatorMediaService", logger);
  }

  private async findAllMedia(): Promise<IZRomulatorMedia[]> {
    const files = await this._files.media();

    return files
      .map((f) => new ZRomulatorMediaBuilder().from(f.path).build())
      .filter((media) => !!media.id);
  }

  /** {@inheritDoc IZRomulatorMediaService.list} */
  public async list(req: IZDataRequest): Promise<IZPage<IZRomulatorMedia>> {
    let msg = `Querying media`;
    this._logger.log(new ZLogEntryBuilder().info().message(msg).build());
    const time = new Date();
    const mediaList = await this.findAllMedia();
    const span = new Date().getTime() - time.getTime();
    msg = `Found ${mediaList.length} media files. Search took ${span} milliseconds`;
    this._logger.log(new ZLogEntryBuilder().info().message(msg).build());

    const options = new ZDataSourceStaticOptionsBuilder<IZRomulatorMedia>()
      .search(new ZDataSearchFields())
      .build();
    const source = new ZDataSourceStatic(mediaList, options);
    const page = await source.retrieve(req);
    const count = await source.count(req);

    return new ZPageBuilder<IZRomulatorMedia>().data(page).count(count).build();
  }

  private async query(id: string): Promise<IZRomulatorMedia | null> {
    const mediaList = await this.findAllMedia();
    const index = findIndex(mediaList, (m) => m.id === id);

    return firstDefined(null, mediaList[index]);
  }

  /**
   * Looks up a media record by ID.
   *
   * @param id -
   *        The identifier of the requested record.
   *
   * @returns
   *        The matching record.
   *
   * @throws
   *        The promise rejects with a `NotFoundException` when the media cannot
   *        be found.
   */
  public async get(id: string): Promise<IZRomulatorMedia> {
    const time = new Date();
    let log = `Searching for media with id, ${id}.`;
    this._logger.log(new ZLogEntryBuilder().info().message(log).build());
    const media = await this.query(id);

    const span = new Date().getTime() - time.getTime();

    if (media == null) {
      const msg = `Could not find any media with id, ${id}.`;
      log = `${msg} Search took ${span} milliseconds`;
      this._logger.log(new ZLogEntryBuilder().warning().message(log).build());
      throw new NotFoundException(msg);
    }

    log = `Found media, ${media.url} after ${span} milliseconds`;
    this._logger.log(new ZLogEntryBuilder().info().message(log).build());

    return media;
  }

  /** {@inheritDoc IZRomulatorMediaService.download} */
  public async download(id: string, accept: string): Promise<StreamableFile> {
    const log = `Download request received for ${id}`;
    this._logger.log(new ZLogEntryBuilder().info().message(log).build());
    const media = await this.query(id);
    const url = firstDefined("", media?.url);
    const fileName = firstDefined("", media?.fileName);
    const mime: string = firstTruthy(
      ZMimeTypeImage.SVG,
      lookup(fileName),
    ) as string;

    const accepts = accept.split(",").map((h) => h.split(";")[0].trim());

    const acceptable = accepts.some((a) => {
      if (a === "*/*") {
        return true;
      }
      if (a.endsWith("/*")) {
        return mime.startsWith(a.slice(0, -1));
      }
      return a === mime;
    });

    if (!acceptable) {
      const msg =
        `The media requested is of type ${mime}. ` +
        `The request only accepts ${accept}.`;
      this._logger.log(new ZLogEntryBuilder().error().message(msg).build());
      throw new NotAcceptableException(msg);
    }

    const generate = async () => {
      // Note that this isn't perfect and is just a fallback to a wheel + marquee for now.
      // When we get to retrieving other media besides wheels, we will generate
      // everything, but for now, this will be fine enough.
      const log = `Media, ${id}, does not exist.  Generating one`;
      this._logger.log(new ZLogEntryBuilder().warning().message(log).build());

      const parts = id.split("-");
      parts.pop();
      const name = parts.join(" ");
      const buffer = await this._generator.generate(name);

      return Readable.from(buffer);
    };

    const stream = media == null ? await generate() : createReadStream(url);

    return new StreamableFile(stream, {
      type: mime,
      disposition: `inline; filename=${fileName}`,
    });
  }

  /**
   * Deletes the file for a media record.
   *
   * @param id -
   *        The media identifier.
   *
   * @returns
   *        A promise that resolves once the file is deleted.
   *
   * @throws
   *        The promise rejects with a `NotFoundException` for missing media or
   *        a `ForbiddenException` if deleting the file fails.
   */
  public async delete(id: string): Promise<void> {
    const { url } = await this.get(id);
    const _url = firstDefined("", url);

    let log = `Attempting to delete file ${_url}`;
    this._logger.log(new ZLogEntryBuilder().info().message(log).build());

    try {
      await unlink(_url);
    } catch (err) {
      const { message } = createError(err);
      this._logger.log(new ZLogEntryBuilder().error().message(message).build());
      throw new ForbiddenException(message);
    }

    log = `Deleted ${url}`;
    this._logger.log(new ZLogEntryBuilder().info().message(log).build());
  }
}
