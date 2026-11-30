import { Inject, Module } from "@nestjs/common";
import { ZLoggerModule } from "@zthun/lumberjacky-nest";

import { ZRomulatorFilesModule } from "../files/files-module.mjs";
import { ZRomulatorJobsController } from "./jobs-controller.mjs";
import type { IZRomulatorJobsRepository } from "./jobs-repository.mjs";
import {
  ZRomulatorJobsRepository,
  ZRomulatorJobsRepositoryToken,
} from "./jobs-repository.mjs";
import { ZRomulatorJobsService, ZRomulatorJobsToken } from "./jobs-service.mjs";

/**
 * Registers the job repository, service, and controller.
 */
@Module({
  imports: [ZLoggerModule, ZRomulatorFilesModule],
  controllers: [ZRomulatorJobsController],
  providers: [
    {
      provide: ZRomulatorJobsToken,
      useClass: ZRomulatorJobsService,
    },
    {
      provide: ZRomulatorJobsRepositoryToken,
      useClass: ZRomulatorJobsRepository,
    },
  ],
  exports: [ZRomulatorJobsToken],
})
export class ZRomulatorJobsModule {
  /**
   * Initializes a new instance of this object.
   *
   * @param _jobs -
   *        The job repository to initialize on startup.
   */
  public constructor(
    @Inject(ZRomulatorJobsRepositoryToken)
    private _jobs: IZRomulatorJobsRepository,
  ) {}

  /**
   * Initializes the file-backed job repository.
   */
  public async onModuleInit() {
    await this._jobs.init();
  }
}
