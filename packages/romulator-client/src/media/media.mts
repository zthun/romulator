import { isUndefined, kebabCase, omitBy } from "lodash-es";
import { basename, extname, sep } from "pathe";

import type { ZRomulatorSystemId } from "../system/system-id.mjs";
import { isSystemId } from "../system/system-id.mjs";
import {
  isGameMediaType,
  isSystemMediaType,
  type ZRomulatorMediaType,
} from "./media-type.mjs";

/**
 * Represents a piece of media for a game or system.
 */
export interface IZRomulatorMedia {
  /**
   * The id of the media.
   */
  id?: string;

  /**
   * The id of the system that the media maps to.
   */
  system?: ZRomulatorSystemId;

  /**
   * The type of media this represents.
   */
  type?: ZRomulatorMediaType;

  /**
   * The game file stem in kebab case, when the asset belongs to a game.
   */
  game?: string;

  /**
   * The name of the file.
   */
  fileName?: string;

  /**
   * The file path or URL for the media.
   */
  url?: string;
}

/**
 * Builds media records from file paths or individual fields.
 */
export class ZRomulatorMediaBuilder {
  private _media: IZRomulatorMedia = {};

  /**
   * Sets the media identifier.
   *
   * @param id -
   *        The identifier used to look up the asset.
   *
   * @returns
   *        This builder.
   */
  public id(id: string) {
    this._media.id = id;
    return this;
  }

  /**
   * Sets the media category.
   *
   * @param type -
   *        The game or system media category.
   *
   * @returns
   *        This builder.
   */
  public type(type: ZRomulatorMediaType) {
    this._media.type = type;
    return this;
  }

  /**
   * Associates the asset with a system.
   *
   * @param system -
   *        The supported system identifier.
   *
   * @returns
   *        This builder.
   */
  public system(system: ZRomulatorSystemId) {
    this._media.system = system;
    return this;
  }

  /**
   * Sets or clears the game slug.
   *
   * @param game -
   *        The game file stem in kebab case, or `undefined` for system media.
   *
   * @returns
   *        This builder.
   */
  public game(game: string | undefined) {
    this._media.game = game;
    return this;
  }

  /**
   * Sets the file name.
   *
   * @param name -
   *        The base file name including its extension.
   *
   * @returns
   *        This builder.
   */
  public filename(name: string) {
    this._media.fileName = name;
    return this;
  }

  /**
   * Sets the asset location.
   *
   * @param url -
   *        The file path or URL for the asset.
   *
   * @returns
   *        This builder.
   */
  public url(url: string) {
    this._media.url = url;
    return this;
  }

  /**
   * Fills media fields from a path.
   *
   * Recognizes system files ending in `<system>/<type>.<ext>` and game files
   * ending in `<system>/<type>/<game>.<ext>`. For other paths, records the path
   * and any file name present.
   *
   * @param path -
   *        A slash-delimited path to the media asset.
   *
   * @returns
   *        This builder.
   */
  public from(path: string) {
    const hierarchy = path.split(sep);
    let builder = this.url(path);

    // The media structure is split into 2 or 3 parts
    // fileName = game file name or system media type name
    // parent = media type for games or system type for systems
    // grandparent = system type for games.

    const fileName = hierarchy[hierarchy.length - 1];
    const parent = hierarchy[hierarchy.length - 2];
    const grandparent = hierarchy[hierarchy.length - 3];

    if (!fileName) {
      // If we don't even have a file name - then this
      // isn't even media at all.
      return builder;
    }

    builder = builder.filename(fileName);
    const ext = extname(fileName);
    const title = basename(fileName, ext);

    if (isSystemMediaType(title) && isSystemId(parent)) {
      // This is media for system hardware
      const id = `${parent}-${kebabCase(title)}`;
      return builder.id(id).system(parent).type(title).game(undefined);
    }

    if (fileName && isGameMediaType(parent) && isSystemId(grandparent)) {
      // This is media for a game that is supported.  The id for a game
      // is the system id followed by the kebab case of the title, followed
      // by the media type.
      const game = kebabCase(title);
      const id = `${grandparent}-${game}-${parent}`;
      return builder.id(id).system(grandparent).type(parent).game(game);
    }

    return builder;
  }

  /**
   * Builds a snapshot of the media record.
   *
   * @returns
   *        A copy of the media record with undefined fields omitted.
   */
  public build() {
    const clone = structuredClone(this._media);
    return omitBy(clone, isUndefined) as IZRomulatorMedia;
  }
}
