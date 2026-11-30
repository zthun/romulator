import { ZCircusComponentModel } from "@zthun/cirque";
import { ZRomulatorSystemMediaType } from "@zthun/romulator-client";

/**
 * Reads the asset attributes on a media card.
 */
export class ZRomulatorMediaCardComponentModel extends ZCircusComponentModel {
  /**
   * The CSS selector for the root element.
   */
  public static readonly Selector = ".ZRomulatorMediaCard-root";

  /**
   * Reads the media category, defaulting to the system picture type.
   */
  public type() {
    return this.driver.attribute<ZRomulatorSystemMediaType>(
      "data-type",
      ZRomulatorSystemMediaType.Picture,
    );
  }

  /**
   * Reads the target identifier, defaulting to an empty string.
   */
  public identifier() {
    return this.driver.attribute<string>("data-identifier", "");
  }
}
