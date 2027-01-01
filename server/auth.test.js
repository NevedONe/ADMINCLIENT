import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, rm } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { createSupportServer } from './index.js';

const providers = {
  microsoft: {
    clientId: 'ms-id',
    clientSecret: 'ms-secret',
    redirectUri: 'http://localhost/api/auth/microsoft/callback',
    authorizeBase: 'https://login.microsoftonline.com/common/oauth2/v2.0/authorize',
    tokenUrl: 'https://auth.test/microsoft/token',
    userUrl: 'https://auth.test/microsoft/me',
    scope: 'openid profile email User.Read',
    mapUser: (profile) => ({ id: profile.id, name: profile.displayName, email: profile.mail })
  }
};

const fetchImpl = async (url) => {
  if (url === 'https://auth.test/microsoft/token') {
    return new Response(JSON.stringify({ access_token: 'access-token' }), { status: 200, headers: { 'content-type': 'application/json' } });
  }
  if (url === 'https://auth.test/microsoft/me') {
    return new Response(JSON.stringify({ id: 'ms-1', displayName: 'Test User', mail: 'user@example.com' }), { status: 200, headers: { 'content-type': 'application/json' } });
  }
  throw new Error(`Unexpected fetch: ${url}`);
};

test('microsoft oauth creates a session and logout removes it', async (t) => {
  const directory = await mkdtemp(path.join(os.tmpdir(), 'xperia-auth-'));
  const server = createSupportServer({ sessionsFile: path.join(directory, 'sessions.json'), providers, fetchImpl });
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  t.after(async () => {
    await new Promise((resolve) => server.close(resolve));
    await rm(directory, { recursive: true, force: true });
  });
  const base = `http://127.0.0.1:${server.address().port}`;

  const config = await (await fetch(base + '/api/auth/config')).json();
  assert.deepEqual(config, { microsoft: true, discord: false });

  const start = await fetch(base + '/api/auth/microsoft/start', { redirect: 'manual' });
  assert.equal(start.status, 302);
  const location = new URL(start.headers.get('location'));
  assert.equal(location.origin + location.pathname, 'https://login.microsoftonline.com/common/oauth2/v2.0/authorize');
  const state = location.searchParams.get('state');
  assert.ok(state);
  const stateCookie = start.headers.get('set-cookie').match(/oauth_state=([^;]+)/)[1];

  const callback = await fetch(base + `/api/auth/microsoft/callback?code=code123&state=${state}`, {
    headers: { cookie: `oauth_state=${stateCookie}` },
    redirect: 'manual'
  });
  assert.equal(callback.status, 302);
  assert.equal(callback.headers.get('location'), '/adminclient/index.html?login=success');
  const sessionCookie = callback.headers.get('set-cookie').match(/xperia_session=([^;]+)/)[1];

  const me = await fetch(base + '/api/auth/me', { headers: { cookie: `xperia_session=${sessionCookie}` } });
  assert.equal(me.status, 200);
  const meBody = await me.json();
  assert.equal(meBody.user.name, 'Test User');
  assert.equal(meBody.user.email, 'user@example.com');

  const logout = await fetch(base + '/api/auth/logout', { method: 'POST', headers: { cookie: `xperia_session=${sessionCookie}` } });
  assert.equal(logout.status, 200);
  const afterLogout = await fetch(base + '/api/auth/me', { headers: { cookie: `xperia_session=${sessionCookie}` } });
  assert.equal(afterLogout.status, 401);
});

test('unconfigured providers redirect to the login error page', async (t) => {
  const directory = await mkdtemp(path.join(os.tmpdir(), 'xperia-auth-empty-'));
  const server = createSupportServer({ sessionsFile: path.join(directory, 'sessions.json'), providers: {}, fetchImpl });
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  t.after(async () => {
    await new Promise((resolve) => server.close(resolve));
    await rm(directory, { recursive: true, force: true });
  });
  const base = `http://127.0.0.1:${server.address().port}`;
  const response = await fetch(base + '/api/auth/microsoft/start', { redirect: 'manual' });
  assert.equal(response.status, 302);
  assert.equal(response.headers.get('location'), '/adminclient/login.html?error=not-configured');
});
