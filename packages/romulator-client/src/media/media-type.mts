import { keyBy } from "lodash-es";

/**
 * Identifies the media categories stored for individual games.
 */
export enum ZRomulatorGameMediaType {
  /**
   * A 3D representation of the box art.
   */
  Box3d = "3dboxes",
  /**
   * Back of the game box.
   */
  BackCover = "backcovers",
  /**
   * Front of the game box.
   */
  Cover = "covers",
  /**
   * Fan art.
   */
  FanArt = "fanart",
  /**
   * Game manual.
   */
  Manual = "manuals",
  /**
   * A marquee of a game.
   */
  Marquee = "marquees",
  /**
   * The cartridge or disc label.
   */
  PhysicalMedia = "physicalmedia",
  /**
   * An in-game screenshot of gameplay.
   */
  Screenshot = "screenshots",
  /**
   * An in-game screenshot of the title screen.
   */
  Title = "titlescreens",
  /**
   * A video showcasing the game.
   */
  Video = "videos",
}

/**
 * Media type for a system.
 */
export enum ZRomulatorSystemMediaType {
  /**
   * An image of a system's controller.
   */
  Controller = "controller",
  /**
   * A picture of the system.
   *
   * These are real life looking photos of what
   * a system looks like.
   */
  Picture = "picture",
  /**
   * A wheel for a system.
   *
   * This is basically the logo.
   */
  Wheel = "wheel",
}

/**
 * Describes what a specific piece of media represents.
 */
export type ZRomulatorMediaType =
  ZRomulatorSystemMediaType | ZRomulatorGameMediaType;

const ZRomulatorSystemMediaTypeMap = keyBy(
  Object.values(ZRomulatorSystemMediaType),
);
const ZRomulatorGameMediaTypeMap = keyBy(
  Object.values(ZRomulatorGameMediaType),
);

/**
 * Checks whether a value is a supported system media category.
 *
 * @param candidate -
 *        The value to check.
 *
 * @returns
 *        `true` if the value matches a system media type string.
 */
export function isSystemMediaType(
  candidate: any,
): candidate is ZRomulatorSystemMediaType {
  return (
    typeof candidate === "string" &&
    Object.prototype.hasOwnProperty.call(
      ZRomulatorSystemMediaTypeMap,
      candidate,
    )
  );
}

/**
 * Checks whether a value is a supported game media category.
 *
 * @param candidate -
 *        The value to check.
 *
 * @returns
 *        `true` if the value matches a game media type string.
 */
export function isGameMediaType(
  candidate: any,
): candidate is ZRomulatorGameMediaType {
  return (
    typeof candidate === "string" &&
    Object.prototype.hasOwnProperty.call(ZRomulatorGameMediaTypeMap, candidate)
  );
}

/**
 * Checks whether a value is a supported system or game media category.
 *
 * @param candidate -
 *        The value to check.
 *
 * @returns
 *        `true` if the value matches a system or game media type string.
 */
export function isMediaType(candidate: any): candidate is ZRomulatorMediaType {
  return isSystemMediaType(candidate) || isGameMediaType(candidate);
}
