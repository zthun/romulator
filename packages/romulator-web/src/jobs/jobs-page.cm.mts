import { ZCircusBy, ZCircusComponentModel } from "@zthun/cirque";
import {
  ZGridViewComponentModel,
  ZTileComponentModel,
} from "@zthun/fashion-boutique";

/**
 * Locates the job grid and its loaded job tiles.
 */
export class ZRomulatorJobsPageComponentModel extends ZCircusComponentModel {
  /**
   * The CSS selector for the root element.
   */
  public static readonly Selector = ".ZRomulatorJobsPage-root";

  /**
   * Finds the job grid.
   */
  public grid(): Promise<ZGridViewComponentModel> {
    return ZCircusBy.first(this.driver, ZGridViewComponentModel);
  }

  /**
   * Waits for the job grid to finish loading and returns its component model.
   */
  public async load() {
    const grid = await this.grid();
    const suspense = await grid.suspense();
    await suspense.load();

    return grid;
  }

  /**
   * Returns the rendered job tiles after loading.
   */
  public async jobs(): Promise<ZTileComponentModel[]> {
    const grid = await this.load();

    return ZCircusBy.all(
      grid.driver,
      ZTileComponentModel,
      ".ZRomulatorJobTile-root",
    );
  }
}
