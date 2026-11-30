import { Controller, Get, Inject, Param, Query } from "@nestjs/common";
import { ApiParam, ApiTags } from "@nestjs/swagger";
import type { IZDataRequestQuery, IZPage } from "@zthun/helpful-query";
import { ZDataRequestBuilder } from "@zthun/helpful-query";
import type { IZRomulatorSystem } from "@zthun/romulator-client";

import type { IZRomulatorSystemsService } from "./systems-service.mjs";
import { ZRomulatorSystemsToken } from "./systems-service.mjs";

/**
 * Handles HTTP requests under `/api/systems`.
 */
@ApiTags("Systems")
@Controller("systems")
export class ZRomulatorSystemsController {
  /**
   * Initializes a new instance of this object.
   *
   * @param _systems -
   *        The service that handles systems requests.
   */
  public constructor(
    @Inject(ZRomulatorSystemsToken)
    private readonly _systems: IZRomulatorSystemsService,
  ) {}

  /**
   * Lists systems.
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
  ): Promise<IZPage<IZRomulatorSystem>> {
    return this._systems.list(new ZDataRequestBuilder().query(query).build());
  }

  /**
   * Retrieves a system by ID.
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
  @ApiParam({
    type: "string",
    name: "identification",
    description: "The id of the system",
  })
  @Get(":identification")
  public get(@Param("identification") identification: string) {
    return this._systems.get(identification);
  }
}
