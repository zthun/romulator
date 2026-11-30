import { Inject, Injectable, NotFoundException } from "@nestjs/common";
import { firstDefined, firstTruthy } from "@zthun/helpful-fn";
import type { IZDataRequest, IZPage } from "@zthun/helpful-query";
import {
  ZDataRequestBuilder,
  ZDataSourceStatic,
  ZDataSourceStaticOptionsBuilder,
  ZFilterBinaryBuilder,
  ZPageBuilder,
  ZSortBuilder,
} from "@zthun/helpful-query";
import {
  type IZLogger,
  ZLogEntryBuilder,
  ZLoggerContext,
} from "@zthun/lumberjacky-log";
import { ZLoggerToken } from "@zthun/lumberjacky-nest";
import type {
  IZRomulatorGame,
  ZRomulatorSystemId,
} from "@zthun/romulator-client";
import type { IZRestfulGet } from "@zthun/webigail-rest";

import {
  type IZRomulatorFilesGamesRepository,
  ZRomulatorFilesGamesRepositoryToken,
} from "../files/files-games-repository.mjs";
import {
  type IZRomulatorFilesSystemsRepository,
  ZRomulatorFilesSystemsRepositoryToken,
} from "../files/files-systems-repository.mjs";

/**
 * The injection token for the games service.
 */
export const ZRomulatorGamesToken = Symbol("romulator-games-service");

/**
 * The browser service for retrieving games.
 */
export interface IZRomulatorGamesService extends IZRestfulGet<IZRomulatorGame> {
  /**
   * Queries games.
   *
   * @param req -
   *        The paging, filtering, search, and sorting options.
   *
   * @returns
   *        The requested page and total matching count.
   */
  list(req: IZDataRequest): Promise<IZPage<IZRomulatorGame>>;
}

/**
 * Queries games for the REST API.
 */
@Injectable()
export class ZRomulatorGamesService implements IZRomulatorGamesService {
  private readonly _logger: IZLogger;

  /**
   * Initializes a new instance of this object.
   *
   * @param _systemsRepository -
   *        The system catalog used to match search terms against system names.
   * @param _filesRepository -
   *        The repository that supplies game records.
   * @param logger -
   *        The logger for game queries.
   */
  public constructor(
    @Inject(ZRomulatorFilesSystemsRepositoryToken)
    private readonly _systemsRepository: IZRomulatorFilesSystemsRepository,
    @Inject(ZRomulatorFilesGamesRepositoryToken)
    private readonly _filesRepository: IZRomulatorFilesGamesRepository,
    @Inject(ZLoggerToken)
    readonly logger: IZLogger,
  ) {
    this._logger = new ZLoggerContext("ZRomulatorGamesService", logger);
  }

  /** {@inheritDoc IZRomulatorGamesService.list} */
  public async list(req: IZDataRequest): Promise<IZPage<IZRomulatorGame>> {
    const msg = `Searching for games`;
    this._logger.log(new ZLogEntryBuilder().info().message(msg).build());

    const systems = await this._systemsRepository.systems();
    const games = await this._filesRepository.games();

    const match = (data: IZRomulatorGame, filter: string): boolean => {
      const needle = filter?.trim().toLowerCase();
      const { name = "", system = "" } = data;
      const systemId = system as ZRomulatorSystemId;
      const systemName = firstTruthy("", systems.get(systemId)?.name);

      if (!needle?.length) {
        return true;
      }

      return [name, system, systemName]
        .filter((s) => s.length)
        .some((k) => k.toLowerCase().includes(needle));
    };

    const options = new ZDataSourceStaticOptionsBuilder<IZRomulatorGame>()
      .search({ match })
      .build();
    const source = new ZDataSourceStatic(Array.from(games.values()), options);

    const $sort = new ZSortBuilder()
      .sorts(firstDefined([], req.sort))
      .ascending("system")
      .ascending("name")
      .build();
    const $request = new ZDataRequestBuilder().copy(req).sort($sort).build();

    const data = await source.retrieve($request);
    const count = await source.count($request);

    return new ZPageBuilder().count(count).data(data).build();
  }

  /**
   * Looks up a game by ID.
   *
   * @param id -
   *        The identifier of the requested record.
   *
   * @returns
   *        The matching record.
   *
   * @throws
   *        The promise rejects with a `NotFoundException` when the game cannot
   *        be found.
   */
  public async get(id: string): Promise<IZRomulatorGame> {
    const filter = new ZFilterBinaryBuilder()
      .subject("id")
      .equal()
      .value(id)
      .build();
    const request = new ZDataRequestBuilder().filter(filter).size(1).build();

    const { data: games } = await this.list(request);
    const [game] = games;

    if (game == null) {
      const message = `Game, ${id}, was not found.`;
      throw new NotFoundException(message);
    }

    return game;
  }
}
