import { expect, test } from '@playwright/test';

test.describe('API no mesmo processo Node', () => {
  test('GET /api/health responde 200 com {"status":"ok"} em JSON (BOOT-02)', async ({
    request,
  }) => {
    const response = await request.get('/api/health');
    expect(response.status()).toBe(200);
    expect(response.headers()['content-type']).toContain('application/json');
    expect(await response.json()).toEqual({ status: 'ok' });
  });

  test('responde 404 para rota inexistente (BOOT-03)', async ({ request }) => {
    const response = await request.get('/rota-que-nao-existe');
    expect(response.status()).toBe(404);
  });

  test('responde 404 para endpoint de API inexistente (BOOT-03)', async ({ request }) => {
    const response = await request.get('/api/nao-existe');
    expect(response.status()).toBe(404);
  });
});
