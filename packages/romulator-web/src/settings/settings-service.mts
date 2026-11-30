import type { IZDataSource } from "@zthun/helpful-query";
import { useAsyncState } from "@zthun/helpful-react";
import type {
  IZRomulatorConfig,
  ZRomulatorConfigId,
} from "@zthun/romulator-client";
import { ZHttpService } from "@zthun/webigail-http";
import {
  type IZRestfulGet,
  type IZRestfulUpdate,
  ZRestfulService,
} from "@zthun/webigail-rest";
import { createContext, use } from "react";

import { ZRomulatorEnvironmentBuilder } from "../environment/environment.mjs";

/**
 * The browser service for retrieving settings and saving settings changes.
 */
export interface IZRomulatorSettingsService
  extends
    IZDataSource<IZRomulatorConfig>,
    IZRestfulGet<IZRomulatorConfig>,
    IZDataSource<IZRomulatorConfig>,
    IZRestfulUpdate<IZRomulatorConfig> {}

/**
 * Creates the settings service using the default API URL.
 */
export function createDefaultSettingsService(): IZRomulatorSettingsService {
  const env = new ZRomulatorEnvironmentBuilder().build();
  const http = new ZHttpService();
  const endpoint = `${env.api}/configs`;
  return new ZRestfulService(http, endpoint);
}

/**
 * Supplies the settings service to React consumers.
 */
export const ZRomulatorSettingsContext = createContext(
  createDefaultSettingsService(),
);

/**
 * Returns the settings service from React context.
 */
export const useSettingsService = () => use(ZRomulatorSettingsContext);

/**
 * Loads a settings group by ID.
 *
 * @param id -
 *        The settings group identifier.
 *
 * @returns
 *        The asynchronous state for the API request.
 */
export const useSetting = (id: ZRomulatorConfigId) => {
  const service = useSettingsService();
  return useAsyncState(() => service.get(id), [id]);
};
