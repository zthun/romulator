import { resolve } from "node:path";

import {
  ZRomulatorConfigBuilder,
  ZRomulatorConfigGamesMetadata,
  ZRomulatorConfigId,
} from "@zthun/romulator-client";

import { ZDir } from "../dir/dir.js";

/**
 * Provides the settings groups recognized by the API.
 */
export abstract class ZRomulatorConfigKnown {
  /**
   * Returns the settings groups recognized by the API.
   */
  public static all() {
    return [ZRomulatorConfigKnown.games()];
  }

  private static create(id: ZRomulatorConfigId) {
    const file = resolve(ZDir.configs(), `${id}.json`);
    return new ZRomulatorConfigBuilder().id(id).file(file);
  }

  /**
   * Returns the descriptor for the game settings file and editable fields.
   */
  public static games() {
    return ZRomulatorConfigKnown.create(ZRomulatorConfigId.Games)
      .name("Game Settings")
      .description("Modify where your games are stored and related settings")
      .avatar("gamepad")
      .metadata(ZRomulatorConfigGamesMetadata.all())
      .build();
  }
}
