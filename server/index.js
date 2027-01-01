import http from 'node:http';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import path from 'node:path';
import os from 'node:os';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { createAuthHandler } from './auth.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const publicDir = path.resolve(__dirname, '../adminclient');

function sendJson(res, status, payload) {
  const body = JSON.stringify(payload);
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(body);
}

async function readBody(req) {
  let size = 0;
  const chunks = [];
  for await (const chunk of req) {
    size += chunk.length;
    if (size > 1000000) {
      const error = new Error('Payload too large');
      error.status = 413;
      throw error;
    }
    chunks.push(chunk);
  }
  return Buffer.concat(chunks).toString('utf8');
}

function validateTicket(input) {
  const data = input && typeof input === 'object' ? input : {};
  const name = String(data.name || '').trim();
  const email = String(data.email || '').trim();
  const message = String(data.message || '').trim();
  const errors = {};
  if (name.length < 2 || name.length > 80) errors.name = 'Name must be between 2 and 80 characters.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = 'Enter a valid email address.';
  if (message.length < 10 || message.length > 5000) errors.message = 'Message must be between 10 and 5000 characters.';
  return { errors, ticket: { name, email, message } };
}

function statsSummary(stats) {
  const ratings = Array.isArray(stats.ratings) ? stats.ratings : [];
  const average = ratings.length ? Math.round((ratings.reduce((sum, entry) => sum + entry.rating, 0) / ratings.length) * 10) / 10 : null;
  return { downloads: stats.downloads || 0, ratingAverage: average, ratingCount: ratings.length };
}

export function createSupportServer(options = {}) {
  const ticketsFile = options.ticketsFile || process.env.TICKETS_FILE || path.join(os.tmpdir(), 'xperia-client-tickets.json');
  const statsFile = options.statsFile || process.env.STATS_FILE || path.join(os.tmpdir(), 'xperia-client-stats.json');
  const supportToken = options.supportToken ?? process.env.SUPPORT_TOKEN;
  const authHandler = createAuthHandler({ sessionsFile: options.sessionsFile || process.env.SESSIONS_FILE, fetchImpl: options.fetchImpl, providers: options.providers, secureCookies: options.secureCookies });
  let queue = Promise.resolve();

  async function readTickets() {
    try {
      const raw = await readFile(ticketsFile, 'utf8');
      const data = JSON.parse(raw);
      return Array.isArray(data) ? data : [];
    } catch (error) {
      if (error.code === 'ENOENT') return [];
      throw error;
    }
  }

  async function writeTickets(tickets) {
    await mkdir(path.dirname(ticketsFile), { recursive: true });
    await writeFile(ticketsFile, JSON.stringify(tickets, null, 2) + '\n', 'utf8');
  }

  async function readStats() {
    try {
      const raw = await readFile(statsFile, 'utf8');
      const data = JSON.parse(raw);
      return { downloads: Number(data.downloads) || 0, ratings: Array.isArray(data.ratings) ? data.ratings : [] };
    } catch (error) {
      if (error.code === 'ENOENT') return { downloads: 0, ratings: [] };
      throw error;
    }
  }

  async function writeStats(stats) {
    await mkdir(path.dirname(statsFile), { recursive: true });
    await writeFile(statsFile, JSON.stringify(stats, null, 2) + '\n', 'utf8');
  }

  async function handleApi(req, res, pathname) {
    if (pathname === '/api/health' && req.method === 'GET') return sendJson(res, 200, { ok: true });
    if (pathname === '/api/stats' && req.method === 'GET') return sendJson(res, 200, statsSummary(await readStats()));
    if (pathname === '/api/downloads' && req.method === 'POST') {
      queue = queue.then(async () => {
        const stats = await readStats();
        stats.downloads += 1;
        await writeStats(stats);
      });
      await queue;
      return sendJson(res, 200, { downloads: (await readStats()).downloads });
    }
    if (pathname === '/api/ratings' && req.method === 'POST') {
      let input;
      try {
        input = JSON.parse(await readBody(req));
      } catch {
        return sendJson(res, 400, { error: 'Invalid JSON' });
      }
      const rating = Number(input?.rating);
      if (!Number.isInteger(rating) || rating < 1 || rating > 5) return sendJson(res, 400, { error: 'Rating must be between 1 and 5.' });
      const comment = typeof input.comment === 'string' ? input.comment.trim().slice(0, 1000) : '';
      queue = queue.then(async () => {
        const stats = await readStats();
        stats.ratings.push({ id: crypto.randomUUID(), rating, comment, createdAt: new Date().toISOString() });
        await writeStats(stats);
      });
      await queue;
      return sendJson(res, 201, { stats: statsSummary(await readStats()) });
    }
    if (pathname === '/api/tickets' && req.method === 'POST') {
      let input;
      try {
        input = JSON.parse(await readBody(req));
      } catch {
        return sendJson(res, 400, { error: 'Invalid JSON' });
      }
      const { errors, ticket } = validateTicket(input);
      if (Object.keys(errors).length) return sendJson(res, 400, { error: 'Validation failed', fields: errors });
      const created = { id: crypto.randomUUID(), ...ticket, status: 'open', createdAt: new Date().toISOString() };
      queue = queue.then(async () => {
        const tickets = await readTickets();
        tickets.push(created);
        await writeTickets(tickets);
      });
      await queue;
      return sendJson(res, 201, { ticket: created });
    }
    if (pathname === '/api/tickets' && req.method === 'GET') {
      if (!supportToken) return sendJson(res, 503, { error: 'Support token not configured' });
      if (req.headers['x-support-token'] !== supportToken) return sendJson(res, 401, { error: 'Unauthorized' });
      const tickets = await readTickets();
      return sendJson(res, 200, { tickets: [...tickets].reverse() });
    }
    return sendJson(res, 404, { error: 'Not found' });
  }

  async function serveStatic(req, res, pathname) {
    if (req.method !== 'GET' && req.method !== 'HEAD') return sendJson(res, 405, { error: 'Method not allowed' });
    let relative = pathname;
    if (relative === '/') relative = '/index.html';
    if (relative === '/adminclient' || relative === '/adminclient/') relative = '/index.html';
    if (relative.startsWith('/adminclient/')) relative = relative.slice('/adminclient'.length);
    const filePath = path.resolve(publicDir, '.' + relative);
    if (!filePath.startsWith(publicDir + path.sep)) return sendJson(res, 403, { error: 'Forbidden' });
    try {
      const data = await readFile(filePath);
      const types = {
        '.html': 'text/html; charset=utf-8',
        '.css': 'text/css; charset=utf-8',
        '.js': 'text/javascript; charset=utf-8',
        '.svg': 'image/svg+xml',
        '.jpg': 'image/jpeg',
        '.jpeg': 'image/jpeg',
        '.png': 'image/png',
        '.json': 'application/json; charset=utf-8'
      };
      res.writeHead(200, { 'Content-Type': types[path.extname(filePath).toLowerCase()] || 'application/octet-stream' });
      res.end(req.method === 'HEAD' ? undefined : data);
    } catch (error) {
      if (error.code === 'ENOENT') return sendJson(res, 404, { error: 'Not found' });
      throw error;
    }
  }

  return http.createServer(async (req, res) => {
    try {
      const url = new URL(req.url, 'http://localhost');
      const pathname = decodeURIComponent(url.pathname);
      if (pathname.startsWith('/api/auth/')) return await authHandler(req, res, pathname);
      if (pathname.startsWith('/api/')) return await handleApi(req, res, pathname);
      return await serveStatic(req, res, pathname);
    } catch (error) {
      if (!res.headersSent) sendJson(res, error.status || 500, { error: error.message || 'Internal server error' });
      else res.end();
    }
  });
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  const server = createSupportServer();
  const port = Number(process.env.PORT || 3000);
  const host = process.env.HOST || '127.0.0.1';
  server.listen(port, host, () => console.log(`Xperia Support listening on http://${host}:${port}`));
}
