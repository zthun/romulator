import { ZCircusBy, ZCircusComponentModel } from "@zthun/cirque";
import {
  ZGridViewComponentModel,
  ZTileComponentModel,
} from "@zthun/fashion-boutique";

/**
 * Locates the catalog grid and game tiles.
 */
export class ZRomulatorGamesPageComponentModel extends ZCircusComponentModel {
  /**
   * The CSS selector for the root element.
   */
  public static readonly Selector = ".ZRomulatorGamesPage-root";

  /**
   * Returns the component model for the game catalog grid.
   */
  public grid(): Promise<ZGridViewComponentModel> {
    return Promise.resolve(new ZGridViewComponentModel(this.driver));
  }

  /**
   * Finds the game tile when present, or resolves to `null`.
   *
   * @param id -
   *        The game identifier.
   *
   * @returns
   *        The tile in the catalog, or `null` if absent.
   */
  public async game(id: string): Promise<ZTileComponentModel | null> {
    const grid = await this.grid();
    return ZCircusBy.optional(grid.driver, ZTileComponentModel, id);
  }

  /**
   * Returns the rendered game tiles.
   */
  public async games(): Promise<ZTileComponentModel[]> {
    const grid = await this.grid();
    return ZCircusBy.all(
      grid.driver,
      ZTileComponentModel,
      ".ZRomulatorGameTile-root",
    );
  }
}
