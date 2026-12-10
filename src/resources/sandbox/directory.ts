// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import * as HRISAPI from '../hris/hris';
import { APIPromise } from '../../core/api-promise';
import { RequestOptions } from '../../internal/request-options';

export class Directory extends APIResource {
  /**
   * Add new individuals to a sandbox company
   *
   * @example
   * ```ts
   * const directories = await client.sandbox.directory.create();
   * ```
   */
  create(
    params: DirectoryCreateParams | null | undefined = undefined,
    options?: RequestOptions,
  ): APIPromise<DirectoryCreateResponse> {
    const { entity_ids, body } = params ?? {};
    return this._client.post('/sandbox/directory', {
      query: { entity_ids },
      body: body,
      ...options,
      __security: { bearerAuth: true },
    });
  }
}

/**
 * The individuals which were created
 */
export type DirectoryCreateResponse = Array<unknown>;

export interface DirectoryCreateParams {
  /**
   * Query param: The entity IDs to specify which entities' data to access. Provide
   * exactly one entity ID per request; a maximum of one is accepted. Required when
   * the connection has more than one entity — omitting it returns a `400`
   * `invalid_request_error`. Optional for single-entity connections.
   */
  entity_ids?: Array<string>;

  /**
   * Body param: Array of individuals to create. Takes all combined fields from
   * `/individual` and `/employment` endpoints. All fields are optional.
   */
  body?: Array<DirectoryCreateParams.Body>;
}

export namespace DirectoryCreateParams {
  export interface Body {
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
    custom_fields?: Array<Body.CustomField> | null;

    /**
     * The department object.
     */
    department?: Body.Department | null;

    dob?: string | null;

    emails?: Array<Body.Email> | null;

    /**
     * The employment object.
     */
    employment?: Body.Employment | null;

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

    /**
     * Social Security Number of the individual in **encrypted** format. This field is
     * only available with the `ssn` scope enabled and the
     * `options: { include: ['ssn'] }` param set in the body.
     */
    encrypted_ssn?: string | null;

    end_date?: string | null;

    /**
     * The EEOC-defined ethnicity of the individual.
     */
    ethnicity?:
      | 'asian'
      | 'white'
      | 'black_or_african_american'
      | 'native_hawaiian_or_pacific_islander'
      | 'american_indian_or_alaska_native'
      | 'hispanic_or_latino'
      | 'two_or_more_races'
      | 'decline_to_specify'
      | null;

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
     * The gender of the individual.
     */
    gender?: 'female' | 'male' | 'other' | 'decline_to_specify' | null;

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
    manager?: Body.Manager | null;

    /**
     * The employee's marital status, used for beneficiary designation and spousal
     * consent workflows.
     */
    marital_status?: 'single' | 'married' | 'divorced' | 'widowed' | 'domestic_partner' | 'unknown' | null;

    /**
     * The legal middle name of the individual.
     */
    middle_name?: string | null;

    phone_numbers?: Array<Body.PhoneNumber | null> | null;

    /**
     * The preferred name of the individual.
     */
    preferred_name?: string | null;

    residence?: HRISAPI.Location | null;

    /**
     * The source system's unique employment identifier for this individual
     */
    source_id?: string | null;

    /**
     * Social Security Number of the individual. This field is only available with the
     * `ssn` scope enabled and the `options: { include: ['ssn'] }` param set in the
     * body.
     * [Click here to learn more about enabling the SSN field](/developer-resources/Enable-SSN-Field).
     */
    ssn?: string | null;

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

  export namespace Body {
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

    export interface Email {
      data?: string;

      type?: 'work' | 'personal' | null;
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

    export interface PhoneNumber {
      /**
       * The phone number. Format: E.164, with extension where applicable, e.g.
       * `+NNNNNNNNNNN xExtension`. If the number cannot be parsed, the raw value from
       * the provider is returned.
       */
      data?: string | null;

      type?: 'work' | 'personal' | null;
    }
  }
}

export declare namespace Directory {
  export {
    type DirectoryCreateResponse as DirectoryCreateResponse,
    type DirectoryCreateParams as DirectoryCreateParams,
  };
}
