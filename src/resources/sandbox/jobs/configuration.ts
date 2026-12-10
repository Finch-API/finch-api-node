// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import { APIResource } from '../../../core/resource';
import { APIPromise } from '../../../core/api-promise';
import { RequestOptions } from '../../../internal/request-options';

export class Configuration extends APIResource {
  /**
   * Get configurations for sandbox jobs
   *
   * @example
   * ```ts
   * const sandboxJobConfigurations =
   *   await client.sandbox.jobs.configuration.retrieve();
   * ```
   */
  retrieve(
    query: ConfigurationRetrieveParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<ConfigurationRetrieveResponse> {
    return this._client.get('/sandbox/jobs/configuration', {
      query,
      ...options,
      __security: { bearerAuth: true },
    });
  }

  /**
   * Update configurations for sandbox jobs
   *
   * @example
   * ```ts
   * const sandboxJobConfiguration =
   *   await client.sandbox.jobs.configuration.update({
   *     completion_status: 'complete',
   *     type: 'data_sync_all',
   *   });
   * ```
   */
  update(params: ConfigurationUpdateParams, options?: RequestOptions): APIPromise<SandboxJobConfiguration> {
    const { entity_ids, ...body } = params;
    return this._client.put('/sandbox/jobs/configuration', {
      query: { entity_ids },
      body,
      ...options,
      __security: { bearerAuth: true },
    });
  }
}

export interface SandboxJobConfiguration {
  completion_status: 'complete' | 'reauth_error' | 'permissions_error' | 'error';

  type: 'data_sync_all';
}

export type ConfigurationRetrieveResponse = Array<SandboxJobConfiguration>;

export interface ConfigurationRetrieveParams {
  /**
   * The entity IDs to specify which entities' data to access. Provide exactly one
   * entity ID per request; a maximum of one is accepted. Required when the
   * connection has more than one entity — omitting it returns a `400`
   * `invalid_request_error`. Optional for single-entity connections.
   */
  entity_ids?: Array<string>;
}

export interface ConfigurationUpdateParams {
  /**
   * Body param
   */
  completion_status: 'complete' | 'reauth_error' | 'permissions_error' | 'error';

  /**
   * Body param
   */
  type: 'data_sync_all';

  /**
   * Query param: The entity IDs to specify which entities' data to access. Provide
   * exactly one entity ID per request; a maximum of one is accepted. Required when
   * the connection has more than one entity — omitting it returns a `400`
   * `invalid_request_error`. Optional for single-entity connections.
   */
  entity_ids?: Array<string>;
}

export declare namespace Configuration {
  export {
    type SandboxJobConfiguration as SandboxJobConfiguration,
    type ConfigurationRetrieveResponse as ConfigurationRetrieveResponse,
    type ConfigurationRetrieveParams as ConfigurationRetrieveParams,
    type ConfigurationUpdateParams as ConfigurationUpdateParams,
  };
}
