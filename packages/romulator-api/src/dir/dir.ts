import { homedir } from "node:os";
import { resolve } from "node:path";

/**
 * Resolves Romulator data directories for the account running the API.
 */
export abstract class ZDir {
  /**
   * Returns the Romulator data directory under the current account’s home
   * directory.
   */
  public static application() {
    return resolve(homedir(), ".zthunworks", "romulator");
  }

  /**
   * Returns the directory for persisted settings.
   */
  public static configs() {
    return resolve(ZDir.application(), "configs");
  }

  /**
   * Returns the directory for persisted job records.
   */
  public static jobs() {
    return resolve(ZDir.application(), "jobs");
  }
}
