import { Controller, Get, Inject, Param, Query } from "@nestjs/common";
import { ApiTags } from "@nestjs/swagger";
import type { IZDataRequestQuery, IZPage } from "@zthun/helpful-query";
import { ZDataRequestBuilder } from "@zthun/helpful-query";
import type { IZRomulatorGame } from "@zthun/romulator-client";

import type { IZRomulatorGamesService } from "./games-service.mjs";
import { ZRomulatorGamesToken } from "./games-service.mjs";

/**
 * Handles HTTP requests under `/api/games`.
 */
@ApiTags("Games")
@Controller("games")
export class ZRomulatorGamesController {
  /**
   * Initializes a new instance of this object.
   *
   * @param _games -
   *        The service that handles games requests.
   */
  public constructor(
    @Inject(ZRomulatorGamesToken)
    private readonly _games: IZRomulatorGamesService,
  ) {}

  /**
   * Lists games.
   *
   * @param query -
   *        The HTTP query parameters for the page.
   *
   * @returns
   *        The requested page and total matching count.
   */
  @Get()
  public list(
    @Query() query: IZDataRequestQuery,
  ): Promise<IZPage<IZRomulatorGame>> {
    return this._games.list(new ZDataRequestBuilder().query(query).build());
  }

  /**
   * Retrieves a game by ID.
   *
   * @param identification -
   *        The identifier of the requested record.
   *
   * @returns
   *        The matching record.
   *
   * @throws
   *        The promise rejects with a `NotFoundException` when the record
   *        cannot be found.
   */
  @Get(":identification")
  public get(@Param("identification") identification: string) {
    return this._games.get(identification);
  }
}
