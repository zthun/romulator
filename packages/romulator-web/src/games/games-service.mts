import type { IZDataSource } from "@zthun/helpful-query";
import { useAsyncState } from "@zthun/helpful-react";
import type { IZRomulatorGame } from "@zthun/romulator-client";
import { ZHttpService } from "@zthun/webigail-http";
import type { IZRestfulGet } from "@zthun/webigail-rest";
import { ZRestfulService } from "@zthun/webigail-rest";
import { ZUrlBuilder } from "@zthun/webigail-url";
import { createContext, use } from "react";

import { ZRomulatorEnvironmentBuilder } from "../environment/environment.mjs";

/**
 * The browser service for retrieving games.
 */
export interface IZRomulatorGamesService
  extends IZRestfulGet<IZRomulatorGame>, IZDataSource<IZRomulatorGame> {}

/**
 * Creates the games service using the default API URL.
 */
export function createDefaultGamesService(): IZRomulatorGamesService {
  const { api } = new ZRomulatorEnvironmentBuilder().build();
  const endpoint = new ZUrlBuilder().parse(api).append("games").build();
  const http = new ZHttpService();
  return new ZRestfulService<IZRomulatorGame>(http, endpoint);
}

/**
 * Supplies the games service to React consumers.
 */
export const ZRomulatorGamesServiceContext = createContext(
  createDefaultGamesService(),
);

/**
 * Returns the games service from React context.
 */
export const useGamesService = () => use(ZRomulatorGamesServiceContext);

/**
 * Loads a game by ID.
 *
 * @param id -
 *        The game identifier.
 *
 * @returns
 *        The asynchronous state for the API request.
 */
export const useGame = (id: string) => {
  const service = useGamesService();

  return useAsyncState(() => service.get(id), [id]);
};
