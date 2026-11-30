import { ZCircusBy, ZCircusComponentModel } from "@zthun/cirque";
import {
  ZAlertComponentModel,
  ZBoxComponentModel,
  ZCardComponentModel,
  ZGridViewComponentModel,
  ZSuspenseComponentModel,
} from "@zthun/fashion-boutique";
import { firstDefined } from "@zthun/helpful-fn";
import { ZRomulatorSystemMediaType } from "@zthun/romulator-client";
import { kebabCase } from "lodash-es";

import { ZRomulatorMediaCardComponentModel } from "../media/media-card.cm.mjs";

const { Controller, Picture, Wheel } = ZRomulatorSystemMediaType;

/**
 * Locates and reads the UI elements on the system details page.
 */
export class ZRomulatorSystemPageComponentModel extends ZCircusComponentModel {
  /**
   * The CSS selector for the root element.
   */
  public static readonly Selector = ".ZRomulatorSystemPage-root";

  /**
   * Finds the loading indicator when present, or resolves to `null`.
   */
  public async loader(): Promise<ZSuspenseComponentModel | null> {
    return ZCircusBy.optional(
      this.driver,
      ZSuspenseComponentModel,
      "system-loading",
    );
  }

  /**
   * Checks whether the loading indicator is present.
   */
  public async loading(): Promise<boolean> {
    return (await this.loader()) != null;
  }

  /**
   * Waits for the loading indicator to disappear.
   */
  public load(): Promise<void> {
    return this.driver.wait(() => this.loading().then((l) => !l));
  }

  /**
   * Finds the error alert when present, or resolves to `null`.
   */
  public error(): Promise<ZAlertComponentModel | null> {
    return ZCircusBy.optional(this.driver, ZAlertComponentModel);
  }

  /**
   * Finds the metadata card when present, or resolves to `null`.
   */
  public info(): Promise<ZCardComponentModel | null> {
    return ZCircusBy.optional(this.driver, ZCardComponentModel, "info");
  }

  private media(
    type: ZRomulatorSystemMediaType,
  ): Promise<ZRomulatorMediaCardComponentModel> {
    return ZCircusBy.first(
      this.driver,
      ZRomulatorMediaCardComponentModel,
      type,
    );
  }

  /**
   * Finds the controller image card.
   */
  public controller = this.media.bind(this, Controller);
  /**
   * Finds the system picture card.
   */
  public picture = this.media.bind(this, Picture);
  /**
   * Finds the system logo card.
   */
  public wheel = this.media.bind(this, Wheel);

  private async field(key: string): Promise<string> {
    const info = await this.info();
    const klass = `.ZRomulatorSystemPage-${kebabCase(key)}`;
    const element = await info?.driver.select(klass);
    const value = await element?.attribute("data-value", "");
    return firstDefined("", value);
  }

  /**
   * Reads the displayed system name.
   */
  public name = this.field.bind(this, "Name");
  /**
   * Reads the displayed company.
   */
  public company = this.field.bind(this, "Company");
  /**
   * Reads the displayed hardware type.
   */
  public hardwareType = this.field.bind(this, "Hardware Type");
  /**
   * Reads the displayed media format.
   */
  public mediaFormat = this.field.bind(this, "Media Format");
  /**
   * Reads the displayed content type.
   */
  public contentType = this.field.bind(this, "Content Type");
  /**
   * Reads the displayed production start year.
   */
  public productionStart = this.field.bind(this, "Production Start");
  /**
   * Reads the displayed production end year.
   */
  public productionEnd = this.field.bind(this, "Production End");

  /**
   * Finds the games grid when present, or resolves to `null`.
   */
  public games(): Promise<ZGridViewComponentModel | null> {
    return ZCircusBy.optional(this.driver, ZGridViewComponentModel);
  }

  /**
   * Looks up a game tile by ID.
   *
   * @param id -
   *        The game identifier.
   *
   * @returns
   *        The tile in the system’s games grid, or `null` if absent.
   */
  public game(id: string): Promise<ZBoxComponentModel | null> {
    return ZCircusBy.optional(this.driver, ZBoxComponentModel, id);
  }
}
