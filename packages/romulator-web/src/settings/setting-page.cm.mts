import { ZCircusBy, ZCircusComponentModel } from "@zthun/cirque";
import {
  ZCardComponentModel,
  ZFormComponentModel,
  ZSuspenseComponentModel,
} from "@zthun/fashion-boutique";

/**
 * Locates the settings form and loading state.
 */
export class ZRomulatorSettingPageComponentModel extends ZCircusComponentModel {
  /**
   * The CSS selector for the root element.
   */
  public static readonly Selector = ".ZRomulatorSettingPage-root";

  /**
   * Finds the settings card.
   */
  public card(): Promise<ZCardComponentModel> {
    return ZCircusBy.first(this.driver, ZCardComponentModel);
  }

  /**
   * Finds the component that tracks loading.
   */
  public suspense(): Promise<ZSuspenseComponentModel> {
    return ZCircusBy.first(this.driver, ZSuspenseComponentModel);
  }

  /**
   * Finds the settings form.
   */
  public form(): Promise<ZFormComponentModel> {
    return ZCircusBy.first(this.driver, ZFormComponentModel);
  }
}
