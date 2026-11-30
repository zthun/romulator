import {
  Body,
  Controller,
  Get,
  Inject,
  Param,
  Patch,
  Query,
  UsePipes,
  ValidationPipe,
} from "@nestjs/common";
import { ApiBody, ApiParam, ApiTags } from "@nestjs/swagger";
import type { IZDataRequestQuery, IZPage } from "@zthun/helpful-query";
import { ZDataRequestBuilder } from "@zthun/helpful-query";
import type {
  IZRomulatorConfig,
  ZRomulatorConfigId,
} from "@zthun/romulator-client";

import { ZRomulatorConfigUpdateDto } from "./config-update.mjs";
import type { IZRomulatorConfigsService } from "./configs-service.mjs";
import { ZRomulatorConfigsToken } from "./configs-service.mjs";

/**
 * Handles HTTP requests under `/api/configs`.
 */
@ApiTags("Configs")
@Controller("configs")
export class ZRomulatorConfigsController {
  /**
   * Initializes a new instance of this object.
   *
   * @param _configs -
   *        The service that handles settings groups requests.
   */
  public constructor(
    @Inject(ZRomulatorConfigsToken)
    private readonly _configs: IZRomulatorConfigsService,
  ) {}

  /**
   * Lists settings groups.
   *
   * @param query -
   *        The HTTP query parameters for the page.
   *
   * @returns
   *        The requested page and total matching count.
   */
  @Get()
  public async list(
    @Query() query: IZDataRequestQuery,
  ): Promise<IZPage<IZRomulatorConfig>> {
    const request = new ZDataRequestBuilder().query(query).build();
    return this._configs.list(request);
  }

  /**
   * Updates the persisted contents of a settings group.
   *
   * @param identification -
   *        The settings group identifier.
   * @param payload -
   *        The new values to merge into the current contents.
   *
   * @returns
   *        The updated settings record.
   */
  @ApiParam({
    type: "string",
    name: "identification",
    description: "The id of the config",
  })
  @ApiBody({
    type: ZRomulatorConfigUpdateDto,
  })
  @Patch(":identification")
  @UsePipes(
    new ValidationPipe({
      transform: true,
      whitelist: true,
      skipMissingProperties: false,
      skipNullProperties: false,
      skipUndefinedProperties: false,
    }),
  )
  public async update(
    @Param("identification") identification: ZRomulatorConfigId,
    @Body() payload: ZRomulatorConfigUpdateDto,
  ): Promise<IZRomulatorConfig> {
    return this._configs.update(identification, payload);
  }

  /**
   * Retrieves a settings record by ID.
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
    description: "The id of the config",
  })
  @Get(":identification")
  public async get(
    @Param("identification") identification: ZRomulatorConfigId,
  ): Promise<IZRomulatorConfig> {
    return await this._configs.get(identification);
  }
}
