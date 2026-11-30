import { castEnum, castNumber, createGuid } from "@zthun/helpful-fn";
import { get, isUndefined, omitBy } from "lodash-es";

import { ZJobStatus } from "./job-status.mjs";
import { ZJobType } from "./job-type.mjs";

/**
 * Represents a job in the romulator system.
 */
export interface IZJob {
  /**
   * The id of the job.
   */
  id?: string;

  /**
   * The job type.
   */
  type?: ZJobType;

  /**
   * Status of the job.
   */
  status?: ZJobStatus;

  /**
   * The percent completed.
   *
   * If the job does not track completion
   * rates, then this will be 0 while the
   * job is not complete, and 100 when it
   * is complete.  There will be nothing
   * else in-between.
   *
   * This can be a non-0 and non-100 if the
   * job is canceled or failed.  An incomplete
   * job should show the last completion status
   * before finished.
   */
  percent?: number;

  /**
   * The parameters for the job.
   */
  context?: any;

  /**
   * The creation date of the job.
   */
  createdAt?: string;
}

/**
 * A builder that constructs IZJob instances.
 */
export class ZJobBuilder {
  private _job: IZJob = {
    type: ZJobType.Ping,
  };

  /**
   * Sets the unique identifier for the job.
   *
   * @param val -
   *        The job ID. Omit it to clear the ID.
   *
   * @returns
   *        This builder.
   */
  public id(val?: string) {
    this._job.id = val;
    return this;
  }

  /**
   * Sets the id to a new generated guid if the id is not set.
   *
   * @returns
   *        This object.
   */
  public guid() {
    return this._job.id ? this : this.id(createGuid());
  }

  /**
   * Sets the job type.
   *
   * @param val -
   *        The job type.
   * @returns
   *        This builder.
   */
  public type(val?: ZJobType) {
    this._job.type = val;
    return this;
  }

  /**
   * Sets the job type to ping.
   *
   * @returns
   *        This object.
   */
  public ping = this.type.bind(this, ZJobType.Ping);

  /**
   * Sets the job type to scrape.
   *
   * @returns
   *        This object.
   */
  public scrape = this.type.bind(this, ZJobType.Scrape);

  /**
   * Sets the state of the job.
   *
   * @param status -
   *        The status of the job.
   *
   * @returns
   *        This object.
   */
  public status(status?: ZJobStatus) {
    this._job.status = status;

    return this;
  }

  /**
   * Sets the status to idle.
   *
   * @returns
   *        This object.
   */
  public idle = this.status.bind(this, ZJobStatus.Idle);

  /**
   * Sets the state status to running.
   *
   * @returns
   *        This object.
   */
  public running = this.status.bind(this, ZJobStatus.Running);

  /**
   * Sets the state status to canceled.
   *
   * @returns
   *        This object.
   */
  public canceled = this.status.bind(this, ZJobStatus.Canceled);

  /**
   * Sets the state status to failed.
   *
   * @returns
   *        This object.
   */
  public failed = this.status.bind(this, ZJobStatus.Failed);

  /**
   * Sets the status to success.
   *
   * @returns
   *        This object.
   */
  public success = this.status.bind(this, ZJobStatus.Success);

  /**
   * Clamps progress to 0 through 100 and rounds it to the nearest integer.
   *
   * @param val -
   *        The percentage complete. Omit it to clear progress.
   *
   * @returns
   *        This builder.
   */
  public percent(val?: number) {
    this._job.percent = val;

    if (this._job.percent != null) {
      this._job.percent = Math.min(100, Math.max(0, this._job.percent));
      this._job.percent = Math.round(this._job.percent);
    }

    return this;
  }

  /**
   * Sets the percentage to 0.
   */
  public start = this.percent.bind(this, 0);

  /**
   * Sets the percentage to 100.
   */
  public complete = this.percent.bind(this, 100);

  /**
   * Sets the job context or parameters.
   *
   * @param val -
   *        Context to attach to the job.
   * @returns
   *        This builder.
   */
  public context(val?: any) {
    this._job.context = val;
    return this;
  }

  /**
   * Sets the date and time when the job was created.
   *
   * @param val -
   *        The ISO string representation of the job creation date.
   *
   * @returns
   *        This object.
   */
  public createdAt(val?: string) {
    this._job.createdAt = val;
    return this;
  }

  /**
   * Removes information about the job that does not need to be written
   * to a job file.
   *
   * The file creation time supplies the date and the filename supplies the ID.
   *
   * @returns
   *        This object.
   */
  public redact() {
    delete this._job.id;
    delete this._job.createdAt;

    return this;
  }

  /**
   * Loads the job type, status, progress, and context from a candidate file
   * record. The job ID and creation date are preserved.
   *
   * @param candidate -
   *        The parsed contents of a job file.
   *
   * @returns
   *        This builder.
   */
  public parse(candidate: unknown) {
    const type = get(candidate, "type");
    const context = get(candidate, "context");
    const status = get(candidate, "status");
    const percent = get(candidate, "percent");

    return this.type(castEnum(ZJobType, type))
      .status(castEnum(ZJobStatus, status))
      .percent(castNumber(percent, 0))
      .context(context);
  }

  /**
   * Copies the values from another job into this builder.
   *
   * @param other -
   *        The job to duplicate.
   * @returns
   *        This builder.
   */
  public copy(other: IZJob) {
    this._job = structuredClone(other);
    return this;
  }

  /**
   * Builds a clean IZJob instance with undefined values removed.
   *
   * @returns
   *        The constructed job.
   */
  public build() {
    const clone = structuredClone(this._job);
    return omitBy(clone, isUndefined) as IZJob;
  }
}
