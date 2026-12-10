// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import * as HRISAPI from '../hris/hris';
import { APIPromise } from '../../core/api-promise';
import { RequestOptions } from '../../internal/request-options';
import { path } from '../../internal/utils/path';

export class Employment extends APIResource {
  /**
   * Update sandbox employment
   *
   * @example
   * ```ts
   * const employment = await client.sandbox.employment.update(
   *   'individual_id',
   *   { start_date: '3/4/2020' },
   * );
   * ```
   */
  update(
    individualID: string,
    params: EmploymentUpdateParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<EmploymentUpdateResponse> {
    const { entity_ids, ...body } = params ?? {};
    return this._client.put(path`/sandbox/employment/${individualID}`, {
      query: { entity_ids },
      body,
      ...options,
      __security: { bearerAuth: true },
    });
  }
}

export interface EmploymentUpdateResponse {
  /**
   * A stable Finch `id` (UUID v4) for an individual in the company.
   */
  id?: string;

  /**
   * The employer defined benefit eligibility class that groups an employee into a
   * set of eligible benefit plans, as stored by the provider. Null when not
   * configured.
   */
  benefit_eligibility_class?: string | null;

  /**
   * Worker's compensation classification code for this employee
   */
  class_code?: string | null;

  /**
   * Custom fields for the individual. These are fields which are defined by the
   * employer in the system. Custom fields are not currently supported for assisted
   * connections.
   */
  custom_fields?: Array<EmploymentUpdateResponse.CustomField> | null;

  /**
   * The department object.
   */
  department?: EmploymentUpdateResponse.Department | null;

  /**
   * The employment object.
   */
  employment?: EmploymentUpdateResponse.Employment | null;

  /**
   * The detailed employment status of the individual.
   */
  employment_status?:
    | 'active'
    | 'deceased'
    | 'leave'
    | 'onboarding'
    | 'prehire'
    | 'retired'
    | 'terminated'
    | null;

  end_date?: string | null;

  /**
   * The legal first name of the individual.
   */
  first_name?: string | null;

  /**
   * The FLSA status of the individual. Available options: `exempt`, `non_exempt`,
   * `unknown`.
   */
  flsa_status?: 'exempt' | 'non_exempt' | 'unknown' | null;

  /**
   * IRS flag indicating whether the employee is classified as a Highly Compensated
   * Employee for nondiscrimination testing purposes (ADP/ACP tests). US-only.
   */
  highly_compensated_employee?: boolean | null;

  /**
   * The employee's income as reported by the provider. This may not always be
   * annualized income, but may be in units of bi-weekly, semi-monthly, daily, etc,
   * depending on what information the provider returns.
   */
  income?: HRISAPI.Income | null;

  /**
   * The array of income history.
   */
  income_history?: Array<HRISAPI.Income | null> | null;

  /**
   * `true` if the individual an an active employee or contractor at the company.
   */
  is_active?: boolean | null;

  /**
   * IRS flag indicating whether the employee is classified as a Key Employee for
   * top-heavy testing purposes. US-only.
   */
  key_employee?: boolean | null;

  /**
   * The legal last name of the individual.
   */
  last_name?: string | null;

  latest_rehire_date?: string | null;

  location?: HRISAPI.Location | null;

  /**
   * The manager object representing the manager of the individual within the org.
   */
  manager?: EmploymentUpdateResponse.Manager | null;

  /**
   * The legal middle name of the individual.
   */
  middle_name?: string | null;

  /**
   * The source system's unique employment identifier for this individual
   */
  source_id?: string | null;

  start_date?: string | null;

  /**
   * The current title of the individual.
   */
  title?: string | null;

  /**
   * The code identifying the union the employee is a member of, as configured in the
   * payroll system.
   */
  union_code?: string | null;

  /**
   * The local chapter or local number within the employee's union.
   */
  union_local?: string | null;
}

export namespace EmploymentUpdateResponse {
  export interface CustomField {
    name?: string | null;

    value?: string | null | Array<unknown> | null | unknown | number | null | boolean | null;
  }

  /**
   * The department object.
   */
  export interface Department {
    /**
     * The name of the department associated with the individual.
     */
    name?: string | null;
  }

  /**
   * The employment object.
   */
  export interface Employment {
    /**
     * The secondary employment type of the individual. Options: `full_time`,
     * `part_time`, `intern`, `temp`, `seasonal` and `individual_contractor`.
     */
    subtype?: 'full_time' | 'intern' | 'part_time' | 'temp' | 'seasonal' | 'individual_contractor' | null;

    /**
     * The main employment type of the individual.
     */
    type?: 'employee' | 'contractor' | null;
  }

  /**
   * The manager object representing the manager of the individual within the org.
   */
  export interface Manager {
    /**
     * A stable Finch `id` (UUID v4) for an individual in the company.
     */
    id?: string;
  }
}

export interface EmploymentUpdateParams {
  /**
   * Query param: The entity IDs to specify which entities' data to access. Provide
   * exactly one entity ID per request; a maximum of one is accepted. Required when
   * the connection has more than one entity — omitting it returns a `400`
   * `invalid_request_error`. Optional for single-entity connections.
   */
  entity_ids?: Array<string>;

  /**
   * Body param: The employer defined benefit eligibility class that groups an
   * employee into a set of eligible benefit plans, as stored by the provider. Null
   * when not configured.
   */
  benefit_eligibility_class?: string | null;

  /**
   * Body param: Worker's compensation classification code for this employee
   */
  class_code?: string | null;

  /**
   * Body param: Custom fields for the individual. These are fields which are defined
   * by the employer in the system. Custom fields are not currently supported for
   * assisted connections.
   */
  custom_fields?: Array<EmploymentUpdateParams.CustomField> | null;

  /**
   * Body param: The department object.
   */
  department?: EmploymentUpdateParams.Department | null;

  /**
   * Body param: The employment object.
   */
  employment?: EmploymentUpdateParams.Employment | null;

  /**
   * Body param: The detailed employment status of the individual.
   */
  employment_status?:
    | 'active'
    | 'deceased'
    | 'leave'
    | 'onboarding'
    | 'prehire'
    | 'retired'
    | 'terminated'
    | null;

  /**
   * Body param
   */
  end_date?: string | null;

  /**
   * Body param: The legal first name of the individual.
   */
  first_name?: string | null;

  /**
   * Body param: The FLSA status of the individual. Available options: `exempt`,
   * `non_exempt`, `unknown`.
   */
  flsa_status?: 'exempt' | 'non_exempt' | 'unknown' | null;

  /**
   * Body param: IRS flag indicating whether the employee is classified as a Highly
   * Compensated Employee for nondiscrimination testing purposes (ADP/ACP tests).
   * US-only.
   */
  highly_compensated_employee?: boolean | null;

  /**
   * Body param: The employee's income as reported by the provider. This may not
   * always be annualized income, but may be in units of bi-weekly, semi-monthly,
   * daily, etc, depending on what information the provider returns.
   */
  income?: HRISAPI.Income | null;

  /**
   * Body param: The array of income history.
   */
  income_history?: Array<HRISAPI.Income | null> | null;

  /**
   * Body param: `true` if the individual an an active employee or contractor at the
   * company.
   */
  is_active?: boolean | null;

  /**
   * Body param: IRS flag indicating whether the employee is classified as a Key
   * Employee for top-heavy testing purposes. US-only.
   */
  key_employee?: boolean | null;

  /**
   * Body param: The legal last name of the individual.
   */
  last_name?: string | null;

  /**
   * Body param
   */
  latest_rehire_date?: string | null;

  /**
   * Body param
   */
  location?: HRISAPI.Location | null;

  /**
   * Body param: The manager object representing the manager of the individual within
   * the org.
   */
  manager?: EmploymentUpdateParams.Manager | null;

  /**
   * Body param: The legal middle name of the individual.
   */
  middle_name?: string | null;

  /**
   * Body param: The source system's unique employment identifier for this individual
   */
  source_id?: string | null;

  /**
   * Body param
   */
  start_date?: string | null;

  /**
   * Body param: The current title of the individual.
   */
  title?: string | null;

  /**
   * Body param: The code identifying the union the employee is a member of, as
   * configured in the payroll system.
   */
  union_code?: string | null;

  /**
   * Body param: The local chapter or local number within the employee's union.
   */
  union_local?: string | null;
}

export namespace EmploymentUpdateParams {
  export interface CustomField {
    name?: string | null;

    value?: string | null | Array<unknown> | null | unknown | number | null | boolean | null;
  }

  /**
   * The department object.
   */
  export interface Department {
    /**
     * The name of the department associated with the individual.
     */
    name?: string | null;
  }

  /**
   * The employment object.
   */
  export interface Employment {
    /**
     * The secondary employment type of the individual. Options: `full_time`,
     * `part_time`, `intern`, `temp`, `seasonal` and `individual_contractor`.
     */
    subtype?: 'full_time' | 'intern' | 'part_time' | 'temp' | 'seasonal' | 'individual_contractor' | null;

    /**
     * The main employment type of the individual.
     */
    type?: 'employee' | 'contractor' | null;
  }

  /**
   * The manager object representing the manager of the individual within the org.
   */
  export interface Manager {
    /**
     * A stable Finch `id` (UUID v4) for an individual in the company.
     */
    id?: string;
  }
}

export declare namespace Employment {
  export {
    type EmploymentUpdateResponse as EmploymentUpdateResponse,
    type EmploymentUpdateParams as EmploymentUpdateParams,
  };
}
