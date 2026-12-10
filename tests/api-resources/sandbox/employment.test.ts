// File generated from our OpenAPI spec by Stainless. See CONTRIBUTING.md for details.

import Finch from '@tryfinch/finch-api';

const client = new Finch({
  accessToken: 'My Access Token',
  clientID: '4ab15e51-11ad-49f4-acae-f343b7794375',
  clientSecret: 'My Client Secret',
  baseURL: process.env['TEST_API_BASE_URL'] ?? 'http://127.0.0.1:4010',
});

describe('resource employment', () => {
  test('update', async () => {
    const responsePromise = client.sandbox.employment.update('individual_id');
    const rawResponse = await responsePromise.asResponse();
    expect(rawResponse).toBeInstanceOf(Response);
    const response = await responsePromise;
    expect(response).not.toBeInstanceOf(Response);
    const dataAndResponse = await responsePromise.withResponse();
    expect(dataAndResponse.data).toBe(response);
    expect(dataAndResponse.response).toBe(rawResponse);
  });

  test('update: request options and params are passed correctly', async () => {
    // ensure the request options are being passed correctly by passing an invalid HTTP method in order to cause an error
    await expect(
      client.sandbox.employment.update(
        'individual_id',
        {
          entity_ids: ['550e8400-e29b-41d4-a716-446655440000'],
          benefit_eligibility_class: 'benefit_eligibility_class',
          class_code: 'class_code',
          custom_fields: [{ name: 'name', value: 'string' }],
          department: { name: 'name' },
          employment: { subtype: 'full_time', type: 'employee' },
          employment_status: 'active',
          end_date: 'end_date',
          first_name: 'first_name',
          flsa_status: 'exempt',
          highly_compensated_employee: true,
          income: {
            amount: 0,
            currency: 'currency',
            effective_date: '2019-12-27',
            unit: 'yearly',
          },
          income_history: [
            {
              amount: 0,
              currency: 'currency',
              effective_date: '2019-12-27',
              unit: 'yearly',
            },
          ],
          is_active: true,
          key_employee: true,
          last_name: 'last_name',
          latest_rehire_date: 'latest_rehire_date',
          location: {
            city: 'city',
            country: 'country',
            line1: 'line1',
            line2: 'line2',
            postal_code: 'postal_code',
            state: 'state',
            name: 'name',
            source_id: 'source_id',
          },
          manager: { id: '182bd5e5-6e1a-4fe4-a799-aa6d9a6ab26e' },
          middle_name: 'middle_name',
          source_id: 'source_id',
          start_date: '3/4/2020',
          title: 'title',
          union_code: 'union_code',
          union_local: 'union_local',
        },
        { path: '/_stainless_unknown_path' },
      ),
    ).rejects.toThrow(Finch.NotFoundError);
  });
});
