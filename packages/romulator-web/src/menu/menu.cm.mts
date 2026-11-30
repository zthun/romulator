import { ZCircusBy, ZCircusComponentModel } from "@zthun/cirque";
import {
  ZButtonComponentModel,
  ZDialogComponentModel,
  ZListItemComponentModel,
} from "@zthun/fashion-boutique";

/**
 * Opens and closes the navigation drawer and locates its entries.
 */
export class ZRomulatorMenuComponentModel extends ZCircusComponentModel {
  /**
   * The CSS selector for the root element.
   */
  public static readonly Selector = ".ZRomulatorMenu-root";

  private async listItem(
    name: string,
  ): Promise<ZListItemComponentModel | null> {
    const drawer = await this.drawer();
    const opened = await drawer.opened();

    if (!opened) {
      return null;
    }

    return ZCircusBy.first(drawer.driver, ZListItemComponentModel, name);
  }

  /**
   * Finds the Systems entry when the drawer is open.
   */
  public systems = this.listItem.bind(this, "systems");
  /**
   * Finds the Games entry when the drawer is open.
   */
  public games = this.listItem.bind(this, "games");
  /**
   * Finds the Jobs entry when the drawer is open.
   */
  public jobs = this.listItem.bind(this, "jobs");
  /**
   * Finds the Settings entry when the drawer is open.
   */
  public settings = this.listItem.bind(this, "settings");

  /**
   * Finds the navigation drawer.
   */
  public drawer(): Promise<ZDialogComponentModel> {
    return ZCircusBy.first(this.driver, ZDialogComponentModel, "navigation");
  }

  /**
   * Finds the button that opens the navigation drawer.
   */
  public button(): Promise<ZButtonComponentModel> {
    return ZCircusBy.first(this.driver, ZButtonComponentModel, "toggler");
  }

  /**
   * Opens the drawer and waits for it to finish opening.
   */
  public async open(): Promise<void> {
    const drawer = await this.drawer();

    if (await drawer.opened()) {
      return;
    }

    const button = await this.button();
    await button.click();
    await drawer.waitForOpen();
  }

  /**
   * Closes the drawer and waits for it to finish closing.
   */
  public async close(): Promise<void> {
    const drawer = await this.drawer();

    if (!(await drawer.opened())) {
      return;
    }

    await drawer.close();
    await drawer.waitForClose();
  }
}
