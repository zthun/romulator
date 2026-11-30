import { Inject, Injectable, NotFoundException } from "@nestjs/common";
import { firstDefined } from "@zthun/helpful-fn";
import type { IZDataRequest, IZPage } from "@zthun/helpful-query";
import {
  ZDataRequestBuilder,
  ZDataSearchFields,
  ZDataSourceStatic,
  ZDataSourceStaticOptionsBuilder,
  ZPageBuilder,
  ZSortBuilder,
} from "@zthun/helpful-query";
import {
  type IZLogger,
  ZLogEntryBuilder,
  ZLoggerContext,
} from "@zthun/lumberjacky-log";
import { ZLoggerToken } from "@zthun/lumberjacky-nest";
import { type IZJob } from "@zthun/romulator-client";
import type { IZRestfulGet } from "@zthun/webigail-rest";

import {
  type IZRomulatorJobsRepository,
  ZRomulatorJobsRepositoryToken,
} from "./jobs-repository.mjs";

/**
 * The injection token for the jobs service.
 */
export const ZRomulatorJobsToken = Symbol("romulator-jobs-service");

/**
 * Reads jobs for the REST API.
 */
export interface IZRomulatorJobsService extends IZRestfulGet<IZJob> {
  /**
   * Queries jobs.
   *
   * @param req -
   *        The paging, filtering, search, and sorting options.
   *
   * @returns
   *        The requested page and total matching count.
   */
  list(req: IZDataRequest): Promise<IZPage<IZJob>>;
}

/**
 * Queries jobs for the REST API.
 */
@Injectable()
export class ZRomulatorJobsService implements IZRomulatorJobsService {
  private _logger: IZLogger;

  /**
   * Initializes a new instance of this object.
   *
   * @param logger -
   *        The logger for job queries.
   * @param _files -
   *        The repository that supplies job records.
   */
  public constructor(
    @Inject(ZLoggerToken)
    logger: IZLogger,
    @Inject(ZRomulatorJobsRepositoryToken)
    private _files: IZRomulatorJobsRepository,
  ) {
    this._logger = new ZLoggerContext("ZRomulatorJobsService", logger);
  }

  /** {@inheritDoc IZRomulatorJobsService.list} */
  public async list(req: IZDataRequest): Promise<IZPage<IZJob>> {
    let msg = "Querying jobs";
    this._logger.log(new ZLogEntryBuilder().info().message(msg).build());

    const sort = new ZSortBuilder()
      .sorts(firstDefined([], req.sort))
      .ascending("createdAt")
      .build();
    const options = new ZDataSourceStaticOptionsBuilder<IZJob>()
      .search(new ZDataSearchFields())
      .build();

    const time = new Date();
    const jobs = await this._files.jobs();
    const span = new Date().getTime() - time.getTime();
    msg = `Found ${jobs.length} jobs. Search took ${span} milliseconds`;
    this._logger.log(new ZLogEntryBuilder().info().message(msg).build());

    const source = new ZDataSourceStatic(jobs, options);
    const request = new ZDataRequestBuilder().copy(req).sort(sort).build();
    const data = await source.retrieve(request);
    const count = await source.count(request);

    return new ZPageBuilder<IZJob>().data(data).count(count).build();
  }

  /**
   * Looks up a job by ID.
   *
   * @param id -
   *        The identifier of the requested record.
   *
   * @returns
   *        The matching record.
   *
   * @throws
   *        The promise rejects with a `NotFoundException` when the job cannot
   *        be found.
   */
  public async get(id: string): Promise<IZJob> {
    const time = new Date();
    let msg = `Searching for job with id, ${id}`;
    this._logger.log(new ZLogEntryBuilder().info().message(msg).build());

    const jobs = await this._files.jobs();
    const [candidate] = jobs.filter((j) => j.id === id);
    const span = new Date().getTime() - time.getTime();

    if (candidate == null) {
      msg = `Job, ${id}, was not found.`;
      this._logger.log(new ZLogEntryBuilder().warning().message(msg).build());
      throw new NotFoundException(msg);
    }

    msg = `Found ${candidate.type} job after ${span} milliseconds`;
    this._logger.log(new ZLogEntryBuilder().info().message(msg).build());

    return candidate;
  }
}
