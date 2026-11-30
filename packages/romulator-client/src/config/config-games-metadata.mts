import { type IZMetadata, ZMetadataBuilder } from "@zthun/helpful-query";

/**
 * Defines the editable fields for game library settings.
 */
export abstract class ZRomulatorConfigGamesMetadata {
  /**
   * Returns the metadata for all editable game settings.
   *
   * @returns
   *        The field definitions, currently containing the games folder field.
   */
  public static all(): IZMetadata[] {
    return [ZRomulatorConfigGamesMetadata.gamesFolder()];
  }

  /**
   * Defines an editable file path field with a fallback of `${HOME}/Games`.
   *
   * @returns
   *        The metadata for the `gamesFolder` setting.
   */
  public static gamesFolder(): IZMetadata {
    return new ZMetadataBuilder()
      .id("games-folder")
      .path("gamesFolder")
      .name("Games Folder")
      .fallback("${HOME}/Games")
      .editable()
      .file()
      .build();
  }
}
