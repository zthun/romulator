import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname } from "node:path";

import {
  Inject,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from "@nestjs/common";
import { createError, firstDefined } from "@zthun/helpful-fn";
import type { IZDataRequest, IZPage } from "@zthun/helpful-query";
import {
  ZDataSearchFields,
  ZDataSourceStatic,
  ZDataSourceStaticOptionsBuilder,
  ZPageBuilder,
} from "@zthun/helpful-query";
import type { IZLogger } from "@zthun/lumberjacky-log";
import { ZLogEntryBuilder, ZLoggerContext } from "@zthun/lumberjacky-log";
import { ZLoggerToken } from "@zthun/lumberjacky-nest";
import type {
  IZRomulatorConfig,
  ZRomulatorConfigId,
} from "@zthun/romulator-client";
import { ZRomulatorConfigBuilder } from "@zthun/romulator-client";
import type { IZRestfulGet, IZRestfulUpdate } from "@zthun/webigail-rest";
import { find } from "lodash-es";

import { ZRomulatorConfigKnown } from "./config-known.mjs";

/**
 * The injection token for the settings service.
 */
export const ZRomulatorConfigsToken = Symbol("configs");

/**
 * Lists, reads, and updates settings records.
 */
export interface IZRomulatorConfigsService
  extends IZRestfulUpdate<IZRomulatorConfig>, IZRestfulGet<IZRomulatorConfig> {
  /**
   * Queries settings records.
   *
   * @param req -
   *        The paging, filtering, search, and sorting options.
   *
   * @returns
   *        The requested page and total matching count.
   */
  list(req: IZDataRequest): Promise<IZPage<IZRomulatorConfig>>;
}

/**
 * Loads and persists settings records in JSON files.
 */
@Injectable()
export class ZRomulatorConfigsService implements IZRomulatorConfigsService {
  private _logger: IZLogger;

  /**
   * Initializes a new instance of this object.
   *
   * @param _logger -
   *        The logger for settings reads and writes.
   */
  public constructor(@Inject(ZLoggerToken) _logger: IZLogger) {
    this._logger = new ZLoggerContext("ZRomulatorConfigsService", _logger);
  }

  /** {@inheritDoc IZRomulatorConfigsService.list} */
  public async list(req: IZDataRequest): Promise<IZPage<IZRomulatorConfig>> {
    const page = firstDefined(1, req.page);
    const size = firstDefined(Infinity, req.size);
    let msg = `Retrieving configs page, ${page}, with size, ${size}`;
    this._logger.log(new ZLogEntryBuilder().info().message(msg).build());

    const configs = ZRomulatorConfigKnown.all();
    const options = new ZDataSourceStaticOptionsBuilder()
      .search(new ZDataSearchFields())
      .build();
    const source = new ZDataSourceStatic<IZRomulatorConfig>(configs, options);

    const data = await source.retrieve(req);
    const count = await source.count(req);

    msg = `Responding with ${data.length} configs out of ${count} total`;
    this._logger.log(new ZLogEntryBuilder().info().message(msg).build());

    return new ZPageBuilder<IZRomulatorConfig>()
      .data(data)
      .count(count)
      .build();
  }

  /**
   * Loads a settings group and its persisted contents.
   *
   * @param id -
   *        The settings group identifier.
   *
   * @returns
   *        The settings record with its JSON contents, or empty contents if the
   *        file cannot be read or parsed.
   *
   * @throws
   *        The promise rejects with a `NotFoundException` for an unknown
   *        settings group.
   */
  public async get<T>(
    id: ZRomulatorConfigId,
  ): Promise<Required<IZRomulatorConfig<T>>> {
    const config = await this._find(id);
    let msg = `Attempting to read the file contents for config, ${id}.`;
    let contents: any = {};

    try {
      this._logger.log(new ZLogEntryBuilder().info().message(msg).build());
      const buffer = await readFile(config.file);
      const json = buffer.toString("utf-8");
      contents = JSON.parse(json);
      msg = `Finished reading config contents (${buffer.byteLength} bytes)`;
      this._logger.log(new ZLogEntryBuilder().info().message(msg).build());
    } catch (e) {
      msg = createError(e).message;
      this._logger.log(new ZLogEntryBuilder().warning().message(msg).build());
    }

    const result = new ZRomulatorConfigBuilder()
      .copy(config)
      .contents(contents)
      .build();

    return Promise.resolve(result as Required<IZRomulatorConfig<T>>);
  }

  /**
   * Shallowly merges new settings values into the persisted JSON.
   *
   * @param id -
   *        The settings group identifier.
   * @param record -
   *        The record containing the settings values to merge.
   *
   * @returns
   *        The settings record with the updated contents.
   *
   * @throws
   *        The promise rejects with a `NotFoundException` for an unknown group
   *        or an `InternalServerErrorException` if the file cannot be written.
   */
  public async update<T>(
    id: ZRomulatorConfigId,
    record: Pick<IZRomulatorConfig, "contents">,
  ): Promise<Required<IZRomulatorConfig<T>>> {
    const config = await this.get<T>(id);

    let msg = `Updating config file, ${id}`;
    this._logger.log(new ZLogEntryBuilder().info().message(msg).build());

    const next = { ...config.contents, ...record.contents };
    const json = JSON.stringify(next);

    try {
      await mkdir(dirname(config.file), { recursive: true });
      await writeFile(config.file, json);
      return new ZRomulatorConfigBuilder()
        .copy(config)
        .contents(next)
        .build() as Required<IZRomulatorConfig<T>>;
    } catch (e) {
      const error = createError(e);
      msg = `Unable to write to, ${config.file}`;
      this._logger.log(new ZLogEntryBuilder().error().message(msg).build());
      msg = error.message;
      this._logger.log(new ZLogEntryBuilder().error().message(msg).build());
      return Promise.reject(new InternalServerErrorException(error));
    }
  }

  private async _find(id: ZRomulatorConfigId): Promise<IZRomulatorConfig> {
    let msg = `Attempting to retrieve config, ${id}`;
    this._logger.log(new ZLogEntryBuilder().info().message(msg).build());
    const configs = ZRomulatorConfigKnown.all();
    const config = find(configs, (c) => c.id === id);

    if (config == null) {
      msg = `Could not find config, ${id}`;
      this._logger.log(new ZLogEntryBuilder().error().message(msg).build());
      return Promise.reject(new NotFoundException(msg));
    }

    msg = `Config, ${id}, found`;
    this._logger.log(new ZLogEntryBuilder().info().message(msg).build());

    return config;
  }
}
