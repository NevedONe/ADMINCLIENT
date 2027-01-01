import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, rm } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { createSupportServer } from './index.js';

test('support tickets can be created and listed', async (t) => {
  const directory = await mkdtemp(path.join(os.tmpdir(), 'xperia-support-'));
  const server = createSupportServer({ ticketsFile: path.join(directory, 'tickets.json'), supportToken: 'test-token' });
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  t.after(async () => {
    await new Promise((resolve) => server.close(resolve));
    await rm(directory, { recursive: true, force: true });
  });
  const base = `http://127.0.0.1:${server.address().port}`;

  const invalid = await fetch(base + '/api/tickets', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ name: 'A', email: 'invalid', message: 'short' })
  });
  assert.equal(invalid.status, 400);

  const created = await fetch(base + '/api/tickets', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ name: 'Test Player', email: 'player@example.com', message: 'I need help with my client.' })
  });
  assert.equal(created.status, 201);
  const createdBody = await created.json();
  assert.equal(createdBody.ticket.status, 'open');
  assert.ok(createdBody.ticket.id);

  const unauthorized = await fetch(base + '/api/tickets');
  assert.equal(unauthorized.status, 401);

  const list = await fetch(base + '/api/tickets', { headers: { 'x-support-token': 'test-token' } });
  assert.equal(list.status, 200);
  const listBody = await list.json();
  assert.equal(listBody.tickets.length, 1);
  assert.equal(listBody.tickets[0].email, 'player@example.com');
});
