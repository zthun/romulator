import { Module } from "@nestjs/common";
import { ZLoggerModule } from "@zthun/lumberjacky-nest";

import { ZRomulatorFilesModule } from "../files/files-module.mjs";
import { ZRomulatorMediaController } from "./media-controller.mjs";
import {
  ZRomulatorMediaGenerator,
  ZRomulatorMediaGeneratorToken,
} from "./media-generator.mjs";
import {
  ZRomulatorMediaService,
  ZRomulatorMediaToken,
} from "./media-service.mjs";

/**
 * Registers the media controller, service, and fallback image generator.
 */
@Module({
  imports: [ZLoggerModule, ZRomulatorFilesModule],
  controllers: [ZRomulatorMediaController],
  providers: [
    {
      provide: ZRomulatorMediaGeneratorToken,
      useClass: ZRomulatorMediaGenerator,
    },
    {
      provide: ZRomulatorMediaToken,
      useClass: ZRomulatorMediaService,
    },
  ],
})
export class ZRomulatorMediaModule {}
