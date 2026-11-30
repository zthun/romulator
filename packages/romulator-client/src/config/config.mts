import { firstDefined } from "@zthun/helpful-fn";
import type { IZMetadata } from "@zthun/helpful-query";
import { castArray } from "lodash-es";

/**
 * Represents a list of known config ids
 */
export enum ZRomulatorConfigId {
  /**
   * Config for games.
   */
  Games = "games",

  /**
   * Config id for media.
   */
  Media = "media",
}

/**
 * A settings record with its display metadata, backing file, and optional
 * contents.
 */
export interface IZRomulatorConfig<T = any> {
  /**
   * The identifier of the settings group.
   */
  id: ZRomulatorConfigId;
  /**
   * The display name of the settings group.
   */
  name: string;

  /**
   * The icon name used to represent the settings group.
   */
  avatar?: string;
  /**
   * The current settings values, when loaded.
   */
  contents?: T;
  /**
   * A short explanation of what the settings control.
   */
  description?: string;
  /**
   * The path to the JSON file that stores the settings.
   */
  file: string;
  /**
   * The field definitions used to render and edit the settings.
   */
  metadata?: IZMetadata[];
}

/**
 * Builds settings records and returns independent snapshots.
 */
export class ZRomulatorConfigBuilder<T = any> {
  private _config: IZRomulatorConfig<T> = {
    id: ZRomulatorConfigId.Games,
    name: "",
    file: "",
  };

  /**
   * Sets the settings group identifier.
   *
   * @param id -
   *        The identifier for the settings group.
   *
   * @returns
   *        This builder.
   */
  public id(id: ZRomulatorConfigId) {
    this._config.id = id;
    return this;
  }

  /**
   * Sets the icon used to display the settings group.
   *
   * @param id -
   *        The icon name.
   *
   * @returns
   *        This builder.
   */
  public avatar(id: string) {
    this._config.avatar = id;
    return this;
  }

  /**
   * Sets the display name.
   *
   * @param name -
   *        The settings group name.
   *
   * @returns
   *        This builder.
   */
  public name(name: string) {
    this._config.name = name;
    return this;
  }

  /**
   * Sets the description shown to users.
   *
   * @param description -
   *        The text that explains what the settings control.
   *
   * @returns
   *        This builder.
   */
  public description(description: string) {
    this._config.description = description;
    return this;
  }

  /**
   * Sets the JSON file backing the settings record.
   *
   * @param path -
   *        The path to the JSON file.
   *
   * @returns
   *        This builder.
   */
  public file(path: string) {
    this._config.file = path;
    return this;
  }

  /**
   * Sets or clears the settings values.
   *
   * @param contents -
   *        The settings values, or `undefined` to clear them.
   *
   * @returns
   *        This builder.
   */
  public contents(contents?: T) {
    this._config.contents = contents;
    return this;
  }

  /**
   * Appends one or more field definitions.
   *
   * @param meta -
   *        The metadata entries to append in order.
   *
   * @returns
   *        This builder.
   */
  public metadata(meta: IZMetadata | IZMetadata[]) {
    const metadata = firstDefined([], this._config.metadata);
    this._config.metadata = metadata.concat(castArray(meta));
    return this;
  }

  /**
   * Replaces the record with a deep copy.
   *
   * @param other -
   *        The settings record to copy.
   *
   * @returns
   *        This builder.
   */
  public copy(other: IZRomulatorConfig<T>) {
    this._config = structuredClone(other);
    return this;
  }

  /**
   * Builds a snapshot of the settings record.
   *
   * @returns
   *        A deep copy of the current record.
   */
  public build() {
    return structuredClone(this._config);
  }
}
