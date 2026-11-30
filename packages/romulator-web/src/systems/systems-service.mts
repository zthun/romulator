import { ZLazy } from "@zthun/helpful-fn";
import type { IZDataRequest, IZDataSource } from "@zthun/helpful-query";
import { useAsyncState } from "@zthun/helpful-react";
import type { IZRomulatorSystem } from "@zthun/romulator-client";
import type { IZHttpService } from "@zthun/webigail-http";
import { ZHttpService } from "@zthun/webigail-http";
import type { IZRestfulGet, IZRestfulService } from "@zthun/webigail-rest";
import { ZRestfulService } from "@zthun/webigail-rest";
import { ZUrlBuilder } from "@zthun/webigail-url";
import { createContext, use } from "react";

import { ZRomulatorEnvironmentBuilder } from "../environment/environment.mjs";

/**
 * The browser service for retrieving systems.
 */
export interface IZRomulatorSystemsService
  extends IZRestfulGet<IZRomulatorSystem>, IZDataSource<IZRomulatorSystem> {}

/**
 * Queries the systems API through an HTTP service.
 */
export class ZRomulatorSystemsService implements IZRomulatorSystemsService {
  private _rest: ZLazy<IZRestfulService<IZRomulatorSystem>>;

  /**
   * Returns the URL for the systems collection.
   */
  public endpoint() {
    const { api } = new ZRomulatorEnvironmentBuilder().build();
    return new ZUrlBuilder().parse(api).append("systems").build();
  }

  /**
   * Initializes a new instance of this object.
   *
   * @param _http -
   *        The HTTP service used to access the API.
   */
  public constructor(_http: IZHttpService) {
    this._rest = new ZLazy(async () =>
      Promise.resolve(new ZRestfulService(_http, this.endpoint())),
    );
  }

  /**
   * Fetches the requested page of systems.
   *
   * @param request -
   *        The paging, filtering, search, and sorting options.
   *
   * @returns
   *        The matching records on the requested page.
   */
  public async retrieve(request: IZDataRequest): Promise<IZRomulatorSystem[]> {
    return (await this._rest.get()).retrieve(request);
  }

  /**
   * Counts systems matching a query.
   *
   * @param request -
   *        The options used to select matching systems.
   *
   * @returns
   *        The total number of matching systems.
   */
  public async count(request: IZDataRequest): Promise<number> {
    return (await this._rest.get()).count(request);
  }

  /**
   * Fetches a system record by ID.
   *
   * @param id -
   *        The system identifier.
   *
   * @returns
   *        The matching system.
   */
  public async get(id: string): Promise<IZRomulatorSystem> {
    return (await this._rest.get()).get(id);
  }
}

/**
 * Creates the systems service using the default API URL.
 */
export function createDefaultSystemsService(): IZRomulatorSystemsService {
  return new ZRomulatorSystemsService(new ZHttpService());
}

/**
 * Supplies the systems service to React consumers.
 */
export const ZRomulatorSystemsServiceContext = createContext(
  createDefaultSystemsService(),
);

/**
 * Returns the systems service from React context.
 */
export const useSystemsService = () => use(ZRomulatorSystemsServiceContext);

/**
 * Loads a system by ID.
 *
 * @param id -
 *        The system identifier.
 *
 * @returns
 *        The asynchronous state for the API request.
 */
export const useSystem = (id: string) => {
  const service = useSystemsService();

  return useAsyncState(() => service.get(id), [id]);
};
