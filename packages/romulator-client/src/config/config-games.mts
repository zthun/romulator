/**
 * The persisted settings for the game library.
 */
export interface IZRomulatorConfigGames {
  /**
   * The path to the directory containing the game library. The API expands
   * environment tokens such as `${HOME}`.
   */
  gamesFolder?: string;
}

/**
 * Builds and merges game library settings.
 */
export class ZRomulatorConfigGamesBuilder {
  private _config: IZRomulatorConfigGames = {};

  /**
   * Sets the game library directory.
   *
   * @param games -
   *        The configured directory path.
   *
   * @returns
   *        This builder.
   */
  public gamesFolder(games: string): this {
    this._config.gamesFolder = games;
    return this;
  }

  /**
   * Replaces the settings with a deep copy.
   *
   * @param other -
   *        The game settings to copy.
   *
   * @returns
   *        This builder.
   */
  public copy(other: IZRomulatorConfigGames) {
    this._config = structuredClone(other);
    return this;
  }

  /**
   * Shallowly merges the supplied settings into the current values.
   *
   * @param other -
   *        The game settings to apply.
   *
   * @returns
   *        This builder.
   */
  public assign(other: Partial<IZRomulatorConfigGames>) {
    this._config = { ...this._config, ...other };
    return this;
  }

  /**
   * Builds a snapshot of the game settings.
   *
   * @returns
   *        A deep copy of the current settings.
   */
  public build(): IZRomulatorConfigGames {
    return structuredClone(this._config);
  }
}
