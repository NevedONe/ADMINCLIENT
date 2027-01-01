import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, rm } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { createSupportServer } from './index.js';

test('downloads and ratings update real stats', async (t) => {
  const directory = await mkdtemp(path.join(os.tmpdir(), 'xperia-stats-'));
  const server = createSupportServer({ ticketsFile: path.join(directory, 'tickets.json'), statsFile: path.join(directory, 'stats.json'), supportToken: 'test-token' });
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  t.after(async () => {
    await new Promise((resolve) => server.close(resolve));
    await rm(directory, { recursive: true, force: true });
  });
  const base = `http://127.0.0.1:${server.address().port}`;

  const initial = await (await fetch(base + '/api/stats')).json();
  assert.deepEqual(initial, { downloads: 0, ratingAverage: null, ratingCount: 0 });

  await fetch(base + '/api/downloads', { method: 'POST' });
  await fetch(base + '/api/downloads', { method: 'POST' });
  const afterDownloads = await (await fetch(base + '/api/stats')).json();
  assert.equal(afterDownloads.downloads, 2);

  const invalid = await fetch(base + '/api/ratings', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ rating: 0 })
  });
  assert.equal(invalid.status, 400);

  for (const rating of [5, 3]) {
    const response = await fetch(base + '/api/ratings', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ rating })
    });
    assert.equal(response.status, 201);
  }

  const finalStats = await (await fetch(base + '/api/stats')).json();
  assert.equal(finalStats.downloads, 2);
  assert.equal(finalStats.ratingAverage, 4);
  assert.equal(finalStats.ratingCount, 2);
});
