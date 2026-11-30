import { Inject, Module } from "@nestjs/common";
import { ZFileSystemModule } from "@zthun/crumbtrail-nest";
import { ZLoggerModule } from "@zthun/lumberjacky-nest";

import { ZRomulatorConfigsModule } from "../config/configs-module.mjs";
import {
  ZRomulatorFilesGamesRepository,
  ZRomulatorFilesGamesRepositoryToken,
} from "./files-games-repository.mjs";
import type { IZRomulatorFilesRepository } from "./files-repository.mjs";
import {
  ZRomulatorFilesRepository,
  ZRomulatorFilesRepositoryToken,
} from "./files-repository.mjs";
import {
  ZRomulatorFilesSystemsRepository,
  ZRomulatorFilesSystemsRepositoryToken,
} from "./files-systems-repository.mjs";

/**
 * Provides the file index and the repositories for games and systems.
 */
@Module({
  imports: [ZFileSystemModule, ZRomulatorConfigsModule, ZLoggerModule],
  providers: [
    {
      provide: ZRomulatorFilesRepositoryToken,
      useClass: ZRomulatorFilesRepository,
    },
    {
      provide: ZRomulatorFilesSystemsRepositoryToken,
      useClass: ZRomulatorFilesSystemsRepository,
    },
    {
      provide: ZRomulatorFilesGamesRepositoryToken,
      useClass: ZRomulatorFilesGamesRepository,
    },
  ],
  exports: [
    ZRomulatorFilesRepositoryToken,
    ZRomulatorFilesSystemsRepositoryToken,
    ZRomulatorFilesGamesRepositoryToken,
  ],
})
export class ZRomulatorFilesModule {
  /**
   * Initializes a new instance of this object.
   *
   * @param _files -
   *        The index to start and release with the module.
   */
  public constructor(
    @Inject(ZRomulatorFilesRepositoryToken)
    private readonly _files: IZRomulatorFilesRepository,
  ) {}

  /**
   * Initializes the game library file index.
   */
  public async onModuleInit() {
    await this._files.init();
  }

  /**
   * Releases the game library file index and its watchers.
   */
  public async onModuleDestroy() {
    await this._files.dispose();
  }
}
