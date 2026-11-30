import { ZUrlBuilder } from "@zthun/webigail-url";

/**
 * The browser app’s service configuration.
 */
export interface IZRomulatorEnvironment {
  /**
   * The base URL of the Romulator API.
   */
  api: string;
}

/**
 * Creates the browser app’s default service configuration.
 */
export class ZRomulatorEnvironmentBuilder {
  private _env: IZRomulatorEnvironment;

  /**
   * Initializes a new instance of this object.
   */
  public constructor() {
    this._env = {
      api: new ZUrlBuilder()
        .protocol("http")
        .hostname("localhost")
        .port(3000)
        .append("api")
        .build(),
    };
  }

  /**
   * Returns a copy of the browser service configuration.
   */
  public build() {
    return structuredClone(this._env);
  }
}
