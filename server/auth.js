import crypto from 'node:crypto';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import path from 'node:path';
import os from 'node:os';

function sendJson(res, status, payload) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(payload));
}

function redirect(res, location) {
  res.writeHead(302, { Location: location });
  res.end();
}

function parseCookies(header = '') {
  const cookies = {};
  for (const part of header.split(';')) {
    const index = part.indexOf('=');
    if (index < 0) continue;
    cookies[part.slice(0, index).trim()] = decodeURIComponent(part.slice(index + 1).trim());
  }
  return cookies;
}

function makeCookie(name, value, options = {}) {
  const parts = [`${name}=${encodeURIComponent(value)}`, 'Path=/', 'HttpOnly', 'SameSite=Lax'];
  if (options.maxAge !== undefined) parts.push(`Max-Age=${options.maxAge}`);
  if (options.secure) parts.push('Secure');
  return parts.join('; ');
}

function buildProviders(env) {
  const providers = {};
  if (env.MICROSOFT_CLIENT_ID && env.MICROSOFT_CLIENT_SECRET && env.MICROSOFT_REDIRECT_URI) {
    const tenant = env.MICROSOFT_TENANT || 'common';
    providers.microsoft = {
      clientId: env.MICROSOFT_CLIENT_ID,
      clientSecret: env.MICROSOFT_CLIENT_SECRET,
      redirectUri: env.MICROSOFT_REDIRECT_URI,
      authorizeBase: `https://login.microsoftonline.com/${tenant}/oauth2/v2.0/authorize`,
      tokenUrl: `https://login.microsoftonline.com/${tenant}/oauth2/v2.0/token`,
      userUrl: 'https://graph.microsoft.com/v1.0/me',
      scope: 'openid profile email User.Read',
      mapUser: (profile) => ({
        id: profile.id,
        name: profile.displayName || profile.userPrincipalName || 'Microsoft User',
        email: profile.mail || profile.userPrincipalName || ''
      })
    };
  }
  if (env.DISCORD_CLIENT_ID && env.DISCORD_CLIENT_SECRET && env.DISCORD_REDIRECT_URI) {
    providers.discord = {
      clientId: env.DISCORD_CLIENT_ID,
      clientSecret: env.DISCORD_CLIENT_SECRET,
      redirectUri: env.DISCORD_REDIRECT_URI,
      authorizeBase: 'https://discord.com/oauth2/authorize',
      tokenUrl: 'https://discord.com/api/oauth2/token',
      userUrl: 'https://discord.com/api/users/@me',
      scope: 'identify email',
      mapUser: (profile) => ({
        id: profile.id,
        name: profile.global_name || profile.username || 'Discord User',
        email: profile.email || ''
      })
    };
  }
  return providers;
}

export function createAuthHandler(options = {}) {
  const sessionsFile = options.sessionsFile || process.env.SESSIONS_FILE || path.join(os.tmpdir(), 'xperia-client-sessions.json');
  const fetchImpl = options.fetchImpl || globalThis.fetch;
  const providers = options.providers || buildProviders(process.env);
  const secureCookies = options.secureCookies ?? process.env.COOKIE_SECURE === 'true';

  async function readSessions() {
    try {
      const raw = await readFile(sessionsFile, 'utf8');
      const data = JSON.parse(raw);
      return Array.isArray(data) ? data : [];
    } catch (error) {
      if (error.code === 'ENOENT') return [];
      throw error;
    }
  }

  async function writeSessions(sessions) {
    await mkdir(path.dirname(sessionsFile), { recursive: true });
    await writeFile(sessionsFile, JSON.stringify(sessions, null, 2) + '\n', 'utf8');
  }

  async function currentUser(req) {
    const token = parseCookies(req.headers.cookie).xperia_session;
    if (!token) return null;
    const sessions = await readSessions();
    return sessions.find((session) => session.token === token)?.user || null;
  }

  return async function handleAuth(req, res, pathname) {
    if (pathname === '/api/auth/config' && req.method === 'GET') {
      return sendJson(res, 200, { microsoft: Boolean(providers.microsoft), discord: Boolean(providers.discord) });
    }
    if (pathname === '/api/auth/me' && req.method === 'GET') {
      const user = await currentUser(req);
      if (!user) return sendJson(res, 401, { error: 'Not authenticated' });
      return sendJson(res, 200, { user });
    }
    if (pathname === '/api/auth/logout' && req.method === 'POST') {
      const token = parseCookies(req.headers.cookie).xperia_session;
      if (token) {
        const sessions = await readSessions();
        await writeSessions(sessions.filter((session) => session.token !== token));
      }
      res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8', 'Set-Cookie': makeCookie('xperia_session', '', { maxAge: 0, secure: secureCookies }) });
      res.end(JSON.stringify({ ok: true }));
      return;
    }

    const match = pathname.match(/^\/api\/auth\/(microsoft|discord)\/(start|callback)$/);
    if (!match) return sendJson(res, 404, { error: 'Not found' });
    const [, providerName, action] = match;
    const provider = providers[providerName];
    if (!provider) return redirect(res, '/adminclient/login.html?error=not-configured');

    if (action === 'start') {
      const state = crypto.randomBytes(16).toString('hex');
      const params = new URLSearchParams({
        client_id: provider.clientId,
        redirect_uri: provider.redirectUri,
        response_type: 'code',
        scope: provider.scope,
        state
      });
      res.writeHead(302, {
        Location: `${provider.authorizeBase}?${params.toString()}`,
        'Set-Cookie': makeCookie('oauth_state', `${providerName}.${state}`, { maxAge: 600, secure: secureCookies })
      });
      res.end();
      return;
    }

    const url = new URL(req.url, 'http://localhost');
    const code = url.searchParams.get('code');
    const state = url.searchParams.get('state');
    const expectedState = parseCookies(req.headers.cookie).oauth_state || '';
    if (!code || !state || expectedState !== `${providerName}.${state}`) return redirect(res, '/adminclient/login.html?error=oauth');

    try {
      const tokenResponse = await fetchImpl(provider.tokenUrl, {
        method: 'POST',
        headers: { 'content-type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({
          client_id: provider.clientId,
          client_secret: provider.clientSecret,
          code,
          redirect_uri: provider.redirectUri,
          grant_type: 'authorization_code'
        })
      });
      if (!tokenResponse.ok) throw new Error('Token exchange failed');
      const tokens = await tokenResponse.json();
      const userResponse = await fetchImpl(provider.userUrl, { headers: { authorization: `Bearer ${tokens.access_token}` } });
      if (!userResponse.ok) throw new Error('User request failed');
      const profile = await userResponse.json();
      const user = provider.mapUser(profile);
      const token = crypto.randomBytes(32).toString('hex');
      const sessions = await readSessions();
      sessions.push({ token, user, createdAt: new Date().toISOString() });
      await writeSessions(sessions);
      res.writeHead(302, {
        Location: '/adminclient/index.html?login=success',
        'Set-Cookie': [
          makeCookie('xperia_session', token, { maxAge: 604800, secure: secureCookies }),
          makeCookie('oauth_state', '', { maxAge: 0, secure: secureCookies })
        ]
      });
      res.end();
    } catch {
      redirect(res, '/adminclient/login.html?error=oauth');
    }
  };
}
