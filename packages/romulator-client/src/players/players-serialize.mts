import type { IZSerialize, ZOptional } from "@zthun/helpful-fn";

import type { IZRomulatorPlayers } from "./players.mjs";

/**
 * Serializes a player range for display.
 *
 * Equal bounds produce a single count. Different bounds produce a hyphenated
 * range.
 */
export class ZRomulatorPlayersSerialize implements IZSerialize<IZRomulatorPlayers> {
  /**
   * Formats a player count or range.
   *
   * @param candidate -
   *        The player range to serialize.
   *
   * @returns
   *        A count when the bounds match, a hyphenated range when they differ,
   *        or `undefined` for a missing range.
   */
  public serialize(
    candidate: ZOptional<IZRomulatorPlayers>,
  ): string | undefined {
    if (candidate == null) {
      return undefined;
    }

    const { min, max } = candidate;

    return min === max ? `${min}` : `${min}-${max}`;
  }
}
