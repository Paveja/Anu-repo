import assert from 'node:assert/strict';
import { createApp } from '../server.js';

const app = createApp();
await new Promise((resolve) => app.listen(0, '127.0.0.1', resolve));
const { port } = app.address();
const get = (path) => fetch(`http://127.0.0.1:${port}${path}`);

try {
  const health = await get('/api/health');
  assert.equal(health.status, 200);
  assert.deepEqual(await health.json(), { status: 'ok' });

  const overview = await get('/api/overview');
  assert.equal(overview.status, 200);
  const data = await overview.json();
  assert.equal(data.services.length, 3);
  assert.equal(data.usage.used, 72);

  const page = await get('/');
  assert.equal(page.status, 200);
  assert.match(await page.text(), /Northstar/);

  const missing = await get('/api/missing');
  assert.equal(missing.status, 404);
} finally {
  app.close();
}

console.log('server tests passed');
