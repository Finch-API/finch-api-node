// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import { APIPromise } from '../../core/api-promise';
import { RequestOptions } from '../../internal/request-options';
import { path } from '../../internal/utils/path';

export class Manual extends APIResource {
  /**
   * Check the status and outcome of a job by `job_id`. This includes all deductions
   * jobs including those for both automated and assisted integrations. `finch_code`
   * is not only for errors. A successful individual result (`201` or `200`) may
   * include `finch_code: pending_employer_approval` when the payroll system may
   * still require an admin to approve the deduction change. The job `status` stays
   * `complete`. Finch does not send a later confirmation. To confirm the change took
   * effect, read the enrollment back until it matches the requested change.
   */
  retrieve(
    jobID: string,
    query: ManualRetrieveParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<ManualAsyncJob> {
    return this._client.get(path`/jobs/manual/${jobID}`, {
      query,
      ...options,
      __security: { bearerAuth: true },
    });
  }
}

export interface ManualAsyncJob {
  /**
   * Specific information about the job, such as individual statuses for batch jobs.
   */
  body: Array<unknown> | null;

  job_id: string;

  /**
   * The datetime by which the job is expected to be completed. Only returned for
   * jobs that include requests Finch processes manually (assisted).
   */
  sla_deadline: string;

  status: 'pending' | 'in_progress' | 'error' | 'complete';
}

export interface ManualRetrieveParams {
  /**
   * The entity IDs to specify which entities' data to access. Provide exactly one
   * entity ID per request; a maximum of one is accepted. Required when the
   * connection has more than one entity — omitting it returns a `400`
   * `invalid_request_error`. Optional for single-entity connections.
   */
  entity_ids?: Array<string>;
}

export declare namespace Manual {
  export { type ManualAsyncJob as ManualAsyncJob, type ManualRetrieveParams as ManualRetrieveParams };
}
