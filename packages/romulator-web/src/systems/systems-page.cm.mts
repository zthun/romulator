import { ZCircusBy, ZCircusComponentModel } from "@zthun/cirque";
import {
  ZGridViewComponentModel,
  ZTileComponentModel,
} from "@zthun/fashion-boutique";

/**
 * Locates the systems grid and system tiles.
 */
export class ZRomulatorSystemsPageComponentModel extends ZCircusComponentModel {
  /**
   * The CSS selector for the root element.
   */
  public static readonly Selector = ".ZRomulatorSystemsPage-root";

  /**
   * Returns the component model for the systems grid.
   */
  public grid(): Promise<ZGridViewComponentModel> {
    return Promise.resolve(new ZGridViewComponentModel(this.driver));
  }

  /**
   * Finds the system tile when present, or resolves to `null`.
   *
   * @param id -
   *        The system identifier.
   *
   * @returns
   *        The tile in the systems grid, or `null` if absent.
   */
  public async system(id: string): Promise<ZTileComponentModel | null> {
    const grid = await this.grid();
    return ZCircusBy.optional(grid.driver, ZTileComponentModel, id);
  }

  /**
   * Returns the rendered system tiles.
   */
  public async systems(): Promise<ZTileComponentModel[]> {
    const grid = await this.grid();
    return ZCircusBy.all(
      grid.driver,
      ZTileComponentModel,
      ".ZRomulatorSystemsPage-tile",
    );
  }
}
