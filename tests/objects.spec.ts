import { expect, test } from '@playwright/test';

type DevicePayload = {
  name: string;
  data: {
    year: number;
    price: number;
    'CPU model': string;
    'Hard disk size': string;
  };
};

const uniqueSuffix = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

const createPayload: DevicePayload = {
  name: `Amused Group Test Device ${uniqueSuffix}`,
  data: {
    year: 2026,
    price: 1999.99,
    'CPU model': 'Playwright Test CPU',
    'Hard disk size': '1 TB'
  }
};

const updatePayload: DevicePayload = {
  name: `Amused Group Updated Device ${uniqueSuffix}`,
  data: {
    year: 2027,
    price: 2099.49,
    'CPU model': 'Playwright Test CPU Gen 2',
    'Hard disk size': '2 TB'
  }
};

let createdId: string;

test.describe.serial('RESTful API object lifecycle', () => {
  test('1) gets the list of all objects', async ({ request }) => {
    const response = await request.get('/objects');
    expect(response.ok()).toBeTruthy();
    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(Array.isArray(body)).toBe(true);
    expect(body.length).toBeGreaterThan(0);
    expect(body[0]).toEqual(
      expect.objectContaining({
        id: expect.any(String),
        name: expect.any(String)
      })
    );
  });

  test('2) adds an object using POST', async ({ request }) => {
    const response = await request.post('/objects', {
      data: createPayload
    });

    expect(response.ok()).toBeTruthy();
    expect(response.status()).toBe(200);

    const body = await response.json();
    createdId = body.id;

    expect(createdId).toMatch(/\S+/);
    expect(body).toEqual(
      expect.objectContaining({
        id: expect.any(String),
        name: createPayload.name,
        data: createPayload.data,
        createdAt: expect.anything()
      })
    );
    expect(typeof body.createdAt === 'string' || typeof body.createdAt === 'number').toBe(true);
  });

  test('3) gets the newly added object by id', async ({ request }) => {
    expect(createdId).toBeTruthy();

    const response = await request.get(`/objects/${createdId}`);
    expect(response.ok()).toBeTruthy();
    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body).toEqual(
      expect.objectContaining({
        id: createdId,
        name: createPayload.name,
        data: createPayload.data
      })
    );
  });

  test('4) updates the created object using PUT', async ({ request }) => {
    expect(createdId).toBeTruthy();

    const response = await request.put(`/objects/${createdId}`, {
      data: updatePayload
    });

    expect(response.ok()).toBeTruthy();
    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body).toEqual(
      expect.objectContaining({
        id: createdId,
        name: updatePayload.name,
        data: updatePayload.data,
        updatedAt: expect.anything()
      })
    );
    expect(typeof body.updatedAt === 'string' || typeof body.updatedAt === 'number').toBe(true);
  });

  test('5) deletes the created object using DELETE', async ({ request }) => {
    expect(createdId).toBeTruthy();

    const response = await request.delete(`/objects/${createdId}`);
    expect([200, 202, 204]).toContain(response.status());

    if (response.status() !== 204) {
      const body = await response.json();
      expect(body.message).toContain(createdId);
    }
  });

  test('6) confirms the deleted object is no longer retrievable', async ({ request }) => {
    expect(createdId).toBeTruthy();

    const response = await request.get(`/objects/${createdId}`);
    expect(response.ok()).toBeFalsy();
    expect(response.status()).toBe(404);

    const body = await response.json();
    expect(body.error || body.message).toBeTruthy();
  });
});
