import { ZCircusBy, ZCircusComponentModel } from "@zthun/cirque";
import {
  ZBoxComponentModel,
  ZGridViewComponentModel,
} from "@zthun/fashion-boutique";
import type { ZRomulatorConfigId } from "@zthun/romulator-client";

/**
 * Locates the grid of settings groups.
 */
export class ZRomulatorSettingsPageComponentModel extends ZCircusComponentModel {
  /**
   * The CSS selector for the root element.
   */
  public static readonly Selector = ".ZRomulatorSettingsPage-root";

  /**
   * Returns the component model for the settings grid.
   */
  public async grid(): Promise<ZGridViewComponentModel> {
    return Promise.resolve(new ZGridViewComponentModel(this.driver));
  }

  /**
   * Finds the grid item for a settings group.
   *
   * @param id -
   *        The settings group identifier.
   *
   * @returns
   *        The grid item for the requested group.
   */
  public async config(id: ZRomulatorConfigId): Promise<ZBoxComponentModel> {
    return ZCircusBy.first(this.driver, ZBoxComponentModel, id);
  }
}
