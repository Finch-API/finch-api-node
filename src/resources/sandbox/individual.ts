// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../core/resource';
import * as HRISAPI from '../hris/hris';
import { APIPromise } from '../../core/api-promise';
import { RequestOptions } from '../../internal/request-options';
import { path } from '../../internal/utils/path';

export class Individual extends APIResource {
  /**
   * Update sandbox individual
   *
   * @example
   * ```ts
   * const individual = await client.sandbox.individual.update(
   *   'individual_id',
   * );
   * ```
   */
  update(
    individualID: string,
    params: IndividualUpdateParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<IndividualUpdateResponse> {
    const { entity_ids, ...body } = params ?? {};
    return this._client.put(path`/sandbox/individual/${individualID}`, {
      query: { entity_ids },
      body,
      ...options,
      __security: { bearerAuth: true },
    });
  }
}

export interface IndividualUpdateResponse {
  /**
   * A stable Finch `id` (UUID v4) for an individual in the company.
   */
  id?: string;

  dob?: string | null;

  emails?: Array<IndividualUpdateResponse.Email> | null;

  /**
   * Social Security Number of the individual in **encrypted** format. This field is
   * only available with the `ssn` scope enabled and the
   * `options: { include: ['ssn'] }` param set in the body.
   */
  encrypted_ssn?: string | null;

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
   * The gender of the individual.
   */
  gender?: 'female' | 'male' | 'other' | 'decline_to_specify' | null;

  /**
   * The legal last name of the individual.
   */
  last_name?: string | null;

  /**
   * The employee's marital status, used for beneficiary designation and spousal
   * consent workflows.
   */
  marital_status?: 'single' | 'married' | 'divorced' | 'widowed' | 'domestic_partner' | 'unknown' | null;

  /**
   * The legal middle name of the individual.
   */
  middle_name?: string | null;

  phone_numbers?: Array<IndividualUpdateResponse.PhoneNumber | null> | null;

  /**
   * The preferred name of the individual.
   */
  preferred_name?: string | null;

  residence?: HRISAPI.Location | null;

  /**
   * Social Security Number of the individual. This field is only available with the
   * `ssn` scope enabled and the `options: { include: ['ssn'] }` param set in the
   * body.
   * [Click here to learn more about enabling the SSN field](/developer-resources/Enable-SSN-Field).
   */
  ssn?: string | null;
}

export namespace IndividualUpdateResponse {
  export interface Email {
    data?: string;

    type?: 'work' | 'personal' | null;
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

export interface IndividualUpdateParams {
  /**
   * Query param: The entity IDs to specify which entities' data to access. Provide
   * exactly one entity ID per request; a maximum of one is accepted. Required when
   * the connection has more than one entity — omitting it returns a `400`
   * `invalid_request_error`. Optional for single-entity connections.
   */
  entity_ids?: Array<string>;

  /**
   * Body param
   */
  dob?: string | null;

  /**
   * Body param
   */
  emails?: Array<IndividualUpdateParams.Email> | null;

  /**
   * Body param: Social Security Number of the individual in **encrypted** format.
   * This field is only available with the `ssn` scope enabled and the
   * `options: { include: ['ssn'] }` param set in the body.
   */
  encrypted_ssn?: string | null;

  /**
   * Body param: The EEOC-defined ethnicity of the individual.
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
   * Body param: The legal first name of the individual.
   */
  first_name?: string | null;

  /**
   * Body param: The gender of the individual.
   */
  gender?: 'female' | 'male' | 'other' | 'decline_to_specify' | null;

  /**
   * Body param: The legal last name of the individual.
   */
  last_name?: string | null;

  /**
   * Body param: The employee's marital status, used for beneficiary designation and
   * spousal consent workflows.
   */
  marital_status?: 'single' | 'married' | 'divorced' | 'widowed' | 'domestic_partner' | 'unknown' | null;

  /**
   * Body param: The legal middle name of the individual.
   */
  middle_name?: string | null;

  /**
   * Body param
   */
  phone_numbers?: Array<IndividualUpdateParams.PhoneNumber | null> | null;

  /**
   * Body param: The preferred name of the individual.
   */
  preferred_name?: string | null;

  /**
   * Body param
   */
  residence?: HRISAPI.Location | null;

  /**
   * Body param: Social Security Number of the individual. This field is only
   * available with the `ssn` scope enabled and the `options: { include: ['ssn'] }`
   * param set in the body.
   * [Click here to learn more about enabling the SSN field](/developer-resources/Enable-SSN-Field).
   */
  ssn?: string | null;
}

export namespace IndividualUpdateParams {
  export interface Email {
    data?: string;

    type?: 'work' | 'personal' | null;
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

export declare namespace Individual {
  export {
    type IndividualUpdateResponse as IndividualUpdateResponse,
    type IndividualUpdateParams as IndividualUpdateParams,
  };
}
