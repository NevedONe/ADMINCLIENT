const { app, BrowserWindow, ipcMain, shell, dialog } = require('electron');
const { spawn, spawnSync } = require('child_process');
const path = require('path');
const fs = require('fs');
const fsp = require('fs').promises;
const http = require('http');
const { Client, Authenticator } = require('minecraft-launcher-core');

const LOADER_VERSION = '0.20.1';
const SUPPORTED_VERSIONS = ['26.3', '26.2', '26.1.2', '26.1'];
const DEFAULT_VERSION = '26.2';

let win = null;
let launching = false;

function send(channel, payload) {
  if (win && !win.isDestroyed()) {
    win.webContents.send(channel, payload);
  }
}

let logFileReady = false;
function log(line) {
  const text = String(line);
  send('launcher-log', text);
  if (!logFileReady) {
    logFileReady = true;
    const stamp = new Date().toISOString() + ' \u2014 Launcher-Start\n';
    fsp.appendFile(path.join(dataDir(), 'launcher-log.txt'), stamp).catch(() => {});
  }
  fsp.appendFile(path.join(dataDir(), 'launcher-log.txt'), text + '\n').catch(() => {});
}

function javaHint(msg) {
  if (/spawn|ENOENT|javaw|java\.exe/i.test(msg)) {
    return 'Kein Java gefunden \u2014 installiere Java 21+ (z. B. von adoptium.net) oder starte einmal den offiziellen Minecraft-Launcher.';
  }
  if (/invalid session|failed to verify|authentication/i.test(msg)) {
    return 'Anmeldung abgelaufen \u2014 bitte einmal im Launcher abmelden und erneut mit Microsoft anmelden.';
  }
  return null;
}

function progress(payload) {
  send('launcher-progress', payload);
}

function dataDir() {
  return path.join(app.getPath('appData'), '.adminclient');
}

function readClientId() {
  const candidates = [
    path.join(dataDir(), 'msa-client-id.txt'),
    path.join(__dirname, 'msa-client-id.txt')
  ];
  for (const c of candidates) {
    try {
      const v = fs.readFileSync(c, 'utf8').trim();
      if (v && /^[0-9a-fA-F][0-9a-fA-F-]{18,}$/.test(v)) return v;
    } catch (e) { /* nicht vorhanden */ }
  }
  return null;
}

async function readSession() {
  try {
    return JSON.parse(await fsp.readFile(path.join(dataDir(), 'session.json'), 'utf8'));
  } catch (e) {
    return null;
  }
}

async function writeSession(s) {
  await fsp.mkdir(dataDir(), { recursive: true });
  await fsp.writeFile(path.join(dataDir(), 'session.json'), JSON.stringify(s, null, 2), 'utf8');
}

async function msAuthenticate(statusCb) {
  const clientId = readClientId();
  if (!clientId) {
    const err = new Error('MSA_SETUP');
    err.code = 'MSA_SETUP';
    throw err;
  }
  const port = 8737;
  const redirectUri = 'http://localhost:' + port + '/callback';
  const authUrl = 'https://login.microsoftonline.com/consumers/oauth2/v2.0/authorize'
    + '?client_id=' + encodeURIComponent(clientId)
    + '&response_type=code'
    + '&redirect_uri=' + encodeURIComponent(redirectUri)
    + '&scope=' + encodeURIComponent('XboxLive.signin offline_access')
    + '&prompt=select_account';

  statusCb('Verbinde mit Microsoft \u2014 der Browser \u00f6ffnet sich gleich ...');
  const code = await new Promise((resolve, reject) => {
    const server = http.createServer((req, res) => {
      const u = new URL(req.url, 'http://localhost');
      if (u.pathname !== '/callback') { res.writeHead(404); res.end(); return; }
      const c = u.searchParams.get('code');
      const errDesc = u.searchParams.get('error_description');
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
      res.end('<html><body style="background:#080808;color:#f2f2f2;font-family:Segoe UI,sans-serif;display:flex;align-items:center;justify-content:center;height:100vh;margin:0">'
        + '<div style="text-align:center"><h2 style="color:#e50924;letter-spacing:2px">ADMINCLIENT</h2>'
        + '<p>' + (c ? 'Angemeldet! Du kannst dieses Fenster schlie\u00dfen.' : 'Fehler: ' + (errDesc || 'unbekannt')) + '</p>'
        + '</div></body></html>');
      server.close();
      if (c) resolve(c); else reject(new Error(errDesc || 'Anmeldung im Browser abgebrochen.'));
    });
    server.on('error', reject);
    server.listen(port, '127.0.0.1', () => { shell.openExternal(authUrl); });
    setTimeout(() => { try { server.close(); } catch (e) {} reject(new Error('Timeout: Anmeldung im Browser nicht abgeschlossen.')); }, 300000);
  });

  statusCb('Tausche Microsoft-Token ...');
  const tokenRes = await fetch('https://login.microsoftonline.com/consumers/oauth2/v2.0/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      client_id: clientId,
      code,
      redirect_uri: redirectUri,
      grant_type: 'authorization_code',
      scope: 'XboxLive.signin offline_access'
    })
  });
  if (!tokenRes.ok) throw new Error('Microsoft-Token fehlgeschlagen (HTTP ' + tokenRes.status + ').');
  const tok = await tokenRes.json();

  statusCb('Verbinde mit Xbox Live ...');
  const xblRes = await fetch('https://user.auth.xboxlive.com/user/authenticate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
    body: JSON.stringify({
      Properties: { AuthMethod: 'RPS', SiteName: 'user.auth.xboxlive.com', RpsTicket: 'd=' + tok.access_token },
      RelyingParty: 'http://auth.xboxlive.com',
      TokenType: 'JWT'
    })
  });
  if (!xblRes.ok) throw new Error('Xbox Live fehlgeschlagen (HTTP ' + xblRes.status + ').');
  const xbl = await xblRes.json();

  statusCb('Pr\u00fcfe Xbox-Rechte ...');
  const xstsRes = await fetch('https://xsts.auth.xboxlive.com/xsts/authorize', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
    body: JSON.stringify({
      Properties: { SandboxId: 'RETAIL', UserTokens: [xbl.Token] },
      RelyingParty: 'urn:minecraft:xyz',
      TokenType: 'JWT'
    })
  });
  if (!xstsRes.ok) {
    throw new Error('Xbox-Anmeldung abgelehnt (HTTP ' + xstsRes.status + ') \u2014 hat dieser Account Minecraft?');
  }
  const xsts = await xstsRes.json();
  if (!xsts.Token) throw new Error('Xbox-Anmeldung fehlgeschlagen.');
  const uhs = xsts.DisplayClaims.xui[0].uhs;

  statusCb('Verbinde mit Minecraft-Diensten ...');
  const mcRes = await fetch('https://api.minecraftservices.com/authentication/login_with_xbox', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ identityToken: 'XBL3.0 x=' + uhs + ';' + xsts.Token })
  });
  if (!mcRes.ok) throw new Error('Minecraft-Anmeldung fehlgeschlagen (HTTP ' + mcRes.status + ').');
  const mc = await mcRes.json();
  if (!mc.access_token) throw new Error('Minecraft-Anmeldung fehlgeschlagen.');

  const profRes = await fetch('https://api.minecraftservices.com/minecraft/profile', {
    headers: { Authorization: 'Bearer ' + mc.access_token }
  });
  if (!profRes.ok) throw new Error('Kein Minecraft-Profil gefunden \u2014 geh\u00f6rt Minecraft zu diesem Account?');
  const prof = await profRes.json();
  if (!prof.id || !prof.name) throw new Error('Kein Minecraft-Profil gefunden.');

  return {
    type: 'msa',
    name: prof.name,
    uuid: prof.id,
    accessToken: mc.access_token,
    expiresAt: Date.now() + (mc.expires_in || 86400) * 1000
  };
}

ipcMain.handle('open-url', async (_event, url) => {
  if (typeof url === 'string' && /^https:\/\//.test(url)) {
    await shell.openExternal(url);
    return { ok: true };
  }
  return { ok: false };
});

ipcMain.handle('get-session', async () => {
  const s = await readSession();
  return s && s.type === 'msa' && s.uuid ? { name: s.name, uuid: s.uuid } : null;
});

ipcMain.handle('ms-logout', async () => {
  try { await fsp.unlink(path.join(dataDir(), 'session.json')); } catch (e) {}
  return { ok: true };
});

function skinPath() {
  return path.join(dataDir(), 'skin.png');
}

ipcMain.handle('skin-pick', async () => {
  try {
    const res = await dialog.showOpenDialog(win, {
      title: 'Minecraft-Skin auswählen',
      filters: [{ name: 'Minecraft Skin', extensions: ['png'] }],
      properties: ['openFile']
    });
    if (res.canceled || !res.filePaths || !res.filePaths[0]) return { ok: false, canceled: true };
    await fsp.mkdir(dataDir(), { recursive: true });
    await fsp.copyFile(res.filePaths[0], skinPath());
    return { ok: true };
  } catch (err) {
    return { ok: false, error: (err && err.message) || String(err) };
  }
});

ipcMain.handle('skin-get', async () => {
  try {
    const buf = await fsp.readFile(skinPath());
    return 'data:image/png;base64,' + buf.toString('base64');
  } catch (e) {
    return null;
  }
});

ipcMain.handle('skin-clear', async () => {
  try { await fsp.unlink(skinPath()); } catch (e) {}
  return { ok: true };
});

/* ---------- Skin-Bibliothek (mehrere Skin-Dateien, NoRisk-Style) ---------- */

function skinsDir() {
  return path.join(dataDir(), 'skins');
}

function sanitizeSkinName(raw) {
  const base = path.basename(String(raw || ''), '.png');
  const clean = base.replace(/[^A-Za-z0-9_\- ]/g, '').trim();
  return clean || 'Skin';
}

async function readSkinActive() {
  try { return await fsp.readFile(skinPath()); } catch (e) { return null; }
}

ipcMain.handle('skins-list', async () => {
  const out = [];
  const active = await readSkinActive();
  try {
    const files = (await fsp.readdir(skinsDir())).filter((f) => f.toLowerCase().endsWith('.png')).sort((a, b) => a.localeCompare(b, 'de'));
    for (const f of files) {
      const buf = await fsp.readFile(path.join(skinsDir(), f));
      let isActive = false;
      if (active) {
        try { isActive = Buffer.compare(buf, active) === 0; } catch (e) {}
      }
      out.push({ name: f.slice(0, -4), active: isActive, thumb: 'data:image/png;base64,' + buf.toString('base64') });
    }
  } catch (e) {}
  return { ok: true, skins: out };
});

ipcMain.handle('skins-add', async () => {
  try {
    const res = await dialog.showOpenDialog(win, {
      title: 'Skin zur Bibliothek hinzuf\u00fcgen',
      filters: [{ name: 'Minecraft Skin', extensions: ['png'] }],
      properties: ['openFile']
    });
    if (res.canceled || !res.filePaths || !res.filePaths[0]) return { ok: false, canceled: true };
    const src = res.filePaths[0];
    const base = sanitizeSkinName(src);
    await fsp.mkdir(skinsDir(), { recursive: true });
    let dest = path.join(skinsDir(), base + '.png');
    let n = 2;
    while (fs.existsSync(dest)) { dest = path.join(skinsDir(), base + ' ' + n + '.png'); n++; }
    await fsp.copyFile(src, dest);
    const name = path.basename(dest, '.png');
    log('Skin zur Bibliothek hinzugef\u00fcgt: ' + name);
    return { ok: true, name };
  } catch (err) {
    return { ok: false, error: (err && err.message) || String(err) };
  }
});

ipcMain.handle('skins-select', async (_event, name) => {
  try {
    const file = path.join(skinsDir(), sanitizeSkinName(name) + '.png');
    if (!fs.existsSync(file)) return { ok: false, error: 'Skin nicht gefunden.' };
    await fsp.mkdir(dataDir(), { recursive: true });
    await fsp.copyFile(file, skinPath());
    log('Aktiver Skin: ' + sanitizeSkinName(name));
    return { ok: true };
  } catch (err) {
    return { ok: false, error: (err && err.message) || String(err) };
  }
});

ipcMain.handle('skins-delete', async (_event, name) => {
  try {
    const clean = sanitizeSkinName(name);
    const file = path.join(skinsDir(), clean + '.png');
    let wasActive = false;
    const active = await readSkinActive();
    if (active) {
      try { wasActive = Buffer.compare(await fsp.readFile(file), active) === 0; } catch (e) {}
    }
    await fsp.unlink(file);
    if (wasActive) { try { await fsp.unlink(skinPath()); } catch (e) {} }
    log('Skin aus Bibliothek entfernt: ' + clean);
    return { ok: true, wasActive };
  } catch (err) {
    return { ok: false, error: (err && err.message) || String(err) };
  }
});

/* ---------- Capes (eigene ADMINCLIENT-Capes, kostenlos) ---------- */

function capesResDir() {
  return path.join(__dirname, 'resources', 'capes');
}

function capePath() {
  return path.join(dataDir(), 'cape.png');
}

ipcMain.handle('capes-list', async () => {
  const out = [];
  const active = await (async () => { try { return await fsp.readFile(capePath()); } catch (e) { return null; } })();
  try {
    const files = (await fsp.readdir(capesResDir())).filter((f) => f.toLowerCase().endsWith('.png')).sort((a, b) => a.localeCompare(b, 'de'));
    for (const f of files) {
      const buf = await fsp.readFile(path.join(capesResDir(), f));
      let isActive = false;
      if (active) { try { isActive = Buffer.compare(buf, active) === 0; } catch (e) {} }
      out.push({ name: f.slice(0, -4), active: isActive, thumb: 'data:image/png;base64,' + buf.toString('base64') });
    }
  } catch (e) {}
  return { ok: true, capes: out };
});

ipcMain.handle('capes-select', async (_event, name) => {
  try {
    const clean = String(name || '').replace(/[^A-Za-z0-9_\- ]/g, '').trim();
    const file = path.join(capesResDir(), clean + '.png');
    if (!fs.existsSync(file)) return { ok: false, error: 'Cape nicht gefunden.' };
    await fsp.mkdir(dataDir(), { recursive: true });
    await fsp.copyFile(file, capePath());
    log('Aktives Cape: ' + clean);
    return { ok: true };
  } catch (err) {
    return { ok: false, error: (err && err.message) || String(err) };
  }
});

ipcMain.handle('capes-clear', async () => {
  try { await fsp.unlink(capePath()); } catch (e) {}
  return { ok: true };
});

ipcMain.handle('ms-login', async () => {
  try {
    const session = await msAuthenticate((msg) => send('launcher-log', msg));
    await writeSession(session);
    return { ok: true, profile: { name: session.name, uuid: session.uuid } };
  } catch (err) {
    if (err.code === 'MSA_SETUP') {
      return { ok: false, setup: true, idPath: path.join(dataDir(), 'msa-client-id.txt') };
    }
    return { ok: false, error: (err && err.message) || String(err) };
  }
});

function findJava() {
  const isWin = process.platform === 'win32';
  const exe = isWin ? 'javaw.exe' : 'java';
  const found = [];

  const roots = [];
  if (process.env.APPDATA) {
    roots.push(path.join(process.env.APPDATA, '.minecraft', 'runtime'));
  }
  if (process.env.HOME) {
    roots.push(path.join(process.env.HOME, 'Library', 'Application Support', 'minecraft', 'runtime'));
    roots.push(path.join(process.env.HOME, '.minecraft', 'runtime'));
  }

  const walk = (dir, depth) => {
    if (depth > 6) return;
    let entries;
    try {
      entries = fs.readdirSync(dir, { withFileTypes: true });
    } catch (e) {
      return;
    }
    for (const entry of entries) {
      const p = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        walk(p, depth + 1);
      } else if (entry.name === exe) {
        found.push(p);
      }
    }
  };
  roots.forEach((r) => walk(r, 0));

  if (!found.length) {
    log('Keine Java-Runtime vom offiziellen Launcher gefunden - nutze System-Java.');
    return isWin ? 'javaw' : 'java';
  }

  const score = (p) => {
    const s = p.toLowerCase();
    if (s.includes('epsilon') || s.includes('delta')) return 3;
    if (s.includes('java-runtime')) return 2;
    if (s.includes('jre')) return 1;
    return 0;
  };
  found.sort((a, b) => score(b) - score(a) || (a < b ? 1 : -1));
  log('Java gefunden: ' + found[0]);
  return found[0];
}

function runtimeDir() {
  return path.join(dataDir(), 'runtime');
}

function findManagedJava() {
  const isWin = process.platform === 'win32';
  const exe = isWin ? 'javaw.exe' : 'java';
  const base = runtimeDir();
  let best = null;
  const walk = (dir, depth) => {
    if (depth > 5 || best) return;
    let entries;
    try {
      entries = fs.readdirSync(dir, { withFileTypes: true });
    } catch (e) {
      return;
    }
    for (const entry of entries) {
      const p = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(p, depth + 1);
      else if (entry.name === exe) { best = p; return; }
    }
  };
  walk(base, 0);
  return best;
}

function extractArchive(archivePath, destDir, isWin) {
  if (isWin) {
    const script = 'Expand-Archive -Path "' + archivePath + '" -DestinationPath "' + destDir + '" -Force';
    const r = spawnSync('powershell.exe', ['-NoProfile', '-NonInteractive', '-Command', script], { timeout: 300000 });
    if (r.status !== 0) {
      throw new Error('Entpacken fehlgeschlagen' + (r.stderr ? ': ' + r.stderr.toString().slice(0, 200) : ''));
    }
    return;
  }
  const r = spawnSync('tar', ['-xzf', archivePath, '-C', destDir], { timeout: 300000 });
  if (r.status !== 0) {
    throw new Error('Entpacken fehlgeschlagen' + (r.stderr ? ': ' + r.stderr.toString().slice(0, 200) : ''));
  }
}

async function ensureJava() {
  const managed = findManagedJava();
  if (managed) {
    log('Java-Laufzeit bereit: ' + managed);
    return managed;
  }

  const isWin = process.platform === 'win32';
  const osPart = isWin ? 'windows' : (process.platform === 'darwin' ? 'mac' : 'linux');
  const archPart = (process.platform === 'darwin' && process.arch === 'arm64') ? 'aarch64' : 'x64';
  const ext = isWin ? 'zip' : 'tar.gz';
  const url = 'https://api.adoptium.net/v3/binary/latest/25/ga/' + osPart + '/' + archPart + '/jre/hotspot/normal/eclipse';

  const dir = runtimeDir();
  await fsp.mkdir(dir, { recursive: true });
  const archivePath = path.join(dir, 'jre25.' + ext);

  log('Kein Java 25 gefunden \u2014 lade die ADMINCLIENT-Laufzeit herunter (einmalig, ca. 50 MB) ...');
  const res = await fetch(url);
  if (!res.ok) throw new Error('Java-Download fehlgeschlagen (HTTP ' + res.status + ').');
  const total = Number(res.headers.get('content-length') || 0);
  const buf = Buffer.from(await res.arrayBuffer());
  if (total) {
    log('Laufzeit geladen: ' + Math.round(buf.length / 1048576) + ' MB');
  }
  await fsp.writeFile(archivePath, buf);

  log('Entpacke Java-Laufzeit ...');
  extractArchive(archivePath, dir, isWin);
  await fsp.rm(archivePath, { force: true });

  const java = findManagedJava();
  if (!java) throw new Error('Java-Laufzeit konnte nicht installiert werden.');
  if (!isWin) {
    try { fs.chmodSync(java, 0o755); } catch (e) {}
  }
  log('Java-Laufzeit installiert: ' + java);
  return java;
}

async function ensureFabricProfile(root, mcVersion) {
  const customId = `fabric-loader-${LOADER_VERSION}-${mcVersion}`;
  const vdir = path.join(root, 'versions', customId);
  const vfile = path.join(vdir, `${customId}.json`);
  if (fs.existsSync(vfile)) {
    return customId;
  }
  await fsp.mkdir(vdir, { recursive: true });
  log('Lade Fabric-Profil (Loader ' + LOADER_VERSION + ') ...');
  const url = `https://meta.fabricmc.net/v2/versions/loader/${mcVersion}/${LOADER_VERSION}/profile/json`;
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error('Fabric-Profil konnte nicht geladen werden (HTTP ' + res.status + ')');
  }
  const json = await res.json();
  await fsp.writeFile(vfile, JSON.stringify(json, null, 2), 'utf8');
  log('Fabric-Profil installiert: ' + customId);
  return customId;
}

async function ensureAdminClientMod(root, mcVersion) {
  const modsDir = path.join(root, 'mods');
  await fsp.mkdir(modsDir, { recursive: true });

  for (const old of await fsp.readdir(modsDir)) {
    if (/^adminclient.*\.jar$/i.test(old)) {
      await fsp.rm(path.join(modsDir, old), { force: true });
      log('Alte Mod-Version entfernt: ' + old);
    }
  }

  const bundled = path.join(__dirname, 'resources', 'mods');
  let files = [];
  try {
    files = fs.readdirSync(bundled).filter((f) => f.startsWith('adminclient') && f.endsWith('.jar'));
  } catch (e) {
    log('Warnung: ADMINCLIENT-Mod fehlt in der Launcher-Installation.');
    return;
  }
  if (!files.length) {
    log('Warnung: keine ADMINCLIENT-Mod gefunden.');
    return;
  }

  const suffix = 'mc' + mcVersion + '.jar';
  const exact = files.find((f) => f.toLowerCase().endsWith(suffix.toLowerCase()));
  const chosen = exact || files[0];
  if (!exact) {
    log('Hinweis: keine Mod fuer ' + mcVersion + ' gebuendelt, nutze ' + files[0]);
  }
  await fsp.copyFile(path.join(bundled, chosen), path.join(modsDir, chosen));
  log('Mod installiert: ' + chosen);
}

async function ensureFabricApi(root, mcVersion) {
  const modsDir = path.join(root, 'mods');
  await fsp.mkdir(modsDir, { recursive: true });

  log('Suche passende Fabric-API fuer ' + mcVersion + ' ...');
  const query = encodeURIComponent(JSON.stringify([mcVersion]));
  const listRes = await fetch(`https://api.modrinth.com/v2/project/P7dR8mSH/version?game_versions=${query}&loaders=${encodeURIComponent(JSON.stringify(['fabric']))}`);
  if (!listRes.ok) {
    throw new Error('Fabric-API-Liste konnte nicht geladen werden (HTTP ' + listRes.status + ')');
  }
  const versions = await listRes.json();
  if (!Array.isArray(versions) || !versions.length) {
    throw new Error('Keine Fabric-API fuer Minecraft ' + mcVersion + ' gefunden.');
  }
  const release = versions.find((v) => v.version_type === 'release') || versions[0];
  const file = release.files.find((f) => f.primary) || release.files[0];
  const dest = path.join(modsDir, file.filename);

  for (const f of await fsp.readdir(modsDir)) {
    if (/^fabric-api/i.test(f) && f !== file.filename) {
      await fsp.rm(path.join(modsDir, f), { force: true });
      log('Alte Fabric-API entfernt: ' + f);
    }
  }

  if (fs.existsSync(dest)) {
    log('Fabric-API bereits vorhanden: ' + file.filename);
    return;
  }

  log('Lade Fabric-API ' + release.version_number + ' ...');
  const dl = await fetch(file.url);
  if (!dl.ok) {
    throw new Error('Fabric-API-Download fehlgeschlagen (HTTP ' + dl.status + ')');
  }
  const buf = Buffer.from(await dl.arrayBuffer());
  await fsp.writeFile(dest, buf);
  log('Fabric-API installiert: ' + file.filename);
}

/* CustomSkinLoader: laedt deinen aktiven Skin auch OHNE Microsoft-Login im Spiel
   (Lizenz: wir buendeln nicht, wir laden passend zur MC-Version von Modrinth). */
const SKIN_MOD_PROJECT = 'customskinloader';

async function fetchModrinthVersions(project, mcVersion) {
  const query = encodeURIComponent(JSON.stringify([mcVersion]));
  const loaders = encodeURIComponent(JSON.stringify(['fabric']));
  const listRes = await fetch(`https://api.modrinth.com/v2/project/${project}/version?game_versions=${query}&loaders=${loaders}`, { headers: { 'User-Agent': MODRINTH_UA } });
  if (!listRes.ok) {
    throw new Error('Modrinth-Liste konnte nicht geladen werden (HTTP ' + listRes.status + ')');
  }
  let versions = await listRes.json();
  if (!Array.isArray(versions)) versions = [];
  if (!versions.length) {
    // Universal-Jars listen nicht jede MC-Version — ohne Filter nochmal probieren
    const allRes = await fetch(`https://api.modrinth.com/v2/project/${project}/version?loaders=${loaders}`, { headers: { 'User-Agent': MODRINTH_UA } });
    if (allRes.ok) {
      const all = await allRes.json();
      if (Array.isArray(all)) versions = all;
    }
  }
  return versions;
}

async function ensureSkinMod(root, mcVersion) {
  const modsDir = path.join(root, 'mods');
  await fsp.mkdir(modsDir, { recursive: true });

  const versions = await fetchModrinthVersions(SKIN_MOD_PROJECT, mcVersion);
  if (!versions.length) {
    log('Keine CustomSkinLoader-Version gefunden (ueberspringe Ingame-Skin).');
    return;
  }
  const release = versions.find((v) => v.version_type === 'release') || versions[0];
  const file = release.files.find((f) => f.primary) || release.files[0];
  const target = file.filename;
  const dest = path.join(modsDir, target);

  for (const f of await fsp.readdir(modsDir)) {
    if (/^customskinloader.*\.jar$/i.test(f) && f !== target) {
      await fsp.rm(path.join(modsDir, f), { force: true });
      log('Alten Skin-Loader entfernt: ' + f);
    }
  }

  if (fs.existsSync(dest)) {
    log('Skin-Loader bereits vorhanden: ' + target);
    return;
  }

  log('Lade CustomSkinLoader ' + release.version_number + ' von Modrinth ...');
  const dl = await fetch(file.url, { headers: { 'User-Agent': MODRINTH_UA } });
  if (!dl.ok) {
    throw new Error('Skin-Loader-Download fehlgeschlagen (HTTP ' + dl.status + ')');
  }
  await fsp.writeFile(dest, Buffer.from(await dl.arrayBuffer()));
  log('Skin-Loader installiert: ' + target);
}

async function ensureLocalSkin(root, playerName) {
  try {
    if (!fs.existsSync(skinPath())) return;
    const safe = String(playerName || 'Spieler').replace(/[^A-Za-z0-9_]/g, '') || 'Spieler';
    const base = path.join(root, 'CustomSkinLoader', 'LocalSkin');
    // Alle vom CustomSkinLoader unterstuetzten Pfad-Varianten beschreiben
    for (const sub of ['', 'skins', 'skin']) {
      const dir = sub ? path.join(base, sub) : base;
      await fsp.mkdir(dir, { recursive: true });
      await fsp.copyFile(skinPath(), path.join(dir, safe + '.png'));
    }
    log('Skin fuer "' + safe + '" ins Spiel uebernommen (CustomSkinLoader/LocalSkin).');
  } catch (e) {
    log('Skin-UEbernahme fehlgeschlagen: ' + ((e && e.message) || e));
  }
}

async function ensureLocalCape(root, playerName) {
  try {
    if (!fs.existsSync(capePath())) return;
    const safe = String(playerName || 'Spieler').replace(/[^A-Za-z0-9_]/g, '') || 'Spieler';
    const base = path.join(root, 'CustomSkinLoader', 'LocalSkin');
    for (const sub of ['capes', 'cape']) {
      const dir = path.join(base, sub);
      await fsp.mkdir(dir, { recursive: true });
      await fsp.copyFile(capePath(), path.join(dir, safe + '.png'));
    }
    log('Cape fuer "' + safe + '" ins Spiel uebernommen (CustomSkinLoader/LocalSkin).');
  } catch (e) {
    log('Cape-UEbernahme fehlgeschlagen: ' + ((e && e.message) || e));
  }
}

/* Simple Voice Chat: Lizenz ist All Rights Reserved -> wir buendeln sie NICHT,
   sondern laden die passende Version beim ersten Start automatisch von Modrinth. */
const SVC_PROJECT = 'simple-voice-chat';

async function ensureVoiceChatMod(root, mcVersion) {
  const modsDir = path.join(root, 'mods');
  await fsp.mkdir(modsDir, { recursive: true });

  const query = encodeURIComponent(JSON.stringify([mcVersion]));
  const loaders = encodeURIComponent(JSON.stringify(['fabric']));
  const listRes = await fetch(`https://api.modrinth.com/v2/project/${SVC_PROJECT}/version?game_versions=${query}&loaders=${loaders}`, { headers: { 'User-Agent': MODRINTH_UA } });
  if (!listRes.ok) {
    throw new Error('Voice-Chat-Liste konnte nicht geladen werden (HTTP ' + listRes.status + ')');
  }
  const versions = await listRes.json();
  if (!Array.isArray(versions) || !versions.length) {
    log('Keine Simple-Voice-Chat-Version fuer Minecraft ' + mcVersion + ' gefunden (ueberspringe Voice Chat).');
    return;
  }
  const release = versions.find((v) => v.version_type === 'release') || versions[0];
  const file = release.files.find((f) => f.primary) || release.files[0];
  const target = file.filename;
  const dest = path.join(modsDir, target);

  // Alte Voice-Chat-Jars mit anderer Version entfernen (z. B. nach MC-Wechsel)
  for (const f of await fsp.readdir(modsDir)) {
    if (/^simple-voice-chat.*\.jar$/i.test(f) && f !== target) {
      await fsp.rm(path.join(modsDir, f), { force: true });
      log('Alte Simple-Voice-Chat-Version entfernt: ' + f);
    }
  }

  if (fs.existsSync(dest)) {
    log('Simple Voice Chat bereits vorhanden: ' + target);
    return;
  }

  log('Lade Simple Voice Chat ' + release.version_number + ' von Modrinth ...');
  const dl = await fetch(file.url, { headers: { 'User-Agent': MODRINTH_UA } });
  if (!dl.ok) {
    throw new Error('Voice-Chat-Download fehlgeschlagen (HTTP ' + dl.status + ')');
  }
  const buf = Buffer.from(await dl.arrayBuffer());
  await fsp.writeFile(dest, buf);
  log('Simple Voice Chat installiert: ' + target);
}

ipcMain.handle('launch', async (_event, name, mcVersion, mode) => {
  const version = SUPPORTED_VERSIONS.includes(mcVersion) ? mcVersion : DEFAULT_VERSION;
  if (launching) {
    return { ok: false, error: 'Minecraft wird bereits gestartet.' };
  }

  let auth;
  let playerName;
  if (mode === 'msa') {
    const s = await readSession();
    if (!s || s.type !== 'msa' || !s.uuid) {
      return { ok: false, error: 'Bitte zuerst mit Microsoft anmelden.' };
    }
    playerName = s.name;
    auth = {
      access_token: s.accessToken,
      clientToken: s.uuid,
      uuid: s.uuid,
      name: s.name,
      user: { id: s.uuid },
      meta: { type: 'msa' }
    };
    log('Angemeldet als ' + s.name + ' (Microsoft-Konto).');
  } else {
    const clean = String(name || '').trim().replace(/[^A-Za-z0-9_]/g, '');
    if (!clean || clean.length < 3) {
      return { ok: false, error: 'Bitte einen Spielernamen mit mindestens 3 Buchstaben eingeben.' };
    }
    playerName = clean;
    auth = Authenticator.getAuth(clean);
  }

  launching = true;
  progress({ percent: 0 });

  try {
    const root = path.join(app.getPath('appData'), '.adminclient', 'minecraft');
    await fsp.mkdir(root, { recursive: true });
    log('Spiel-Ordner: ' + root);

    const customId = await ensureFabricProfile(root, version);
    await ensureAdminClientMod(root, version);
    await ensureFabricApi(root, version);
    try {
      await ensureVoiceChatMod(root, version);
    } catch (e) {
      log('Voice Chat konnte nicht geladen werden (offline?) - Starte ohne: ' + (e && e.message ? e.message : e));
    }
    try {
      await ensureSkinMod(root, version);
    } catch (e) {
      log('Skin-Loader konnte nicht geladen werden (offline?) - Starte ohne: ' + (e && e.message ? e.message : e));
    }
    await ensureLocalSkin(root, playerName);
    await ensureLocalCape(root, playerName);

    const launcher = new Client();
    launcher.on('debug', (m) => log(String(m)));
    launcher.on('data', (m) => log(String(m).trim()));
    launcher.on('error', (m) => {
      const msg = String(m && m.message ? m.message : m);
      log('Fehler: ' + msg);
      const hint = javaHint(msg);
      if (hint) log('Hinweis: ' + hint);
      launching = false;
      send('launcher-exit', -1);
    });
    launcher.on('progress', (p) => {
      if (p && p.total) {
        progress({ percent: Math.round((p.task / p.total) * 100), type: p.type });
      }
    });
    launcher.on('download-status', (s) => {
      if (s && s.total) {
        progress({ percent: Math.round((s.current / s.total) * 100), name: s.name });
      }
    });
    launcher.on('close', (code) => {
      launching = false;
      log('Minecraft beendet (Code ' + code + ').');
      send('launcher-exit', code);
    });

    const javaPath = await ensureJava();
    log('Starte Minecraft ' + version + ' mit ' + customId + ' ...');
    const launchPromise = launcher.launch({
      authorization: auth,
      root,
      version: {
        number: version,
        type: 'release',
        custom: customId
      },
      memory: {
        max: '4G',
        min: '2G'
      },
      javaPath
    });
    if (launchPromise && typeof launchPromise.catch === 'function') {
      launchPromise.catch((err) => {
        launching = false;
        const msg = (err && err.message) || String(err);
        log('Fehler: ' + msg);
        const hint = javaHint(msg);
        if (hint) log('Hinweis: ' + hint);
        send('launcher-exit', -1);
      });
    }

    return { ok: true };
  } catch (err) {
    launching = false;
    log('Fehler: ' + (err && err.message ? err.message : err));
    send('launcher-exit', -1);
    return { ok: false, error: (err && err.message) || String(err) };
  }
});

/* ---------- Mods-Browser (Modrinth + optionales CurseForge) ---------- */
const MODRINTH_UA = 'ADMINCLIENT-Launcher/1.0 (github.com/NevedONe/zwischen-schule-liebe-gaming)';

function readCurseForgeKey() {
  const candidates = [
    path.join(dataDir(), 'curseforge-api-key.txt'),
    path.join(__dirname, 'curseforge-api-key.txt')
  ];
  for (const c of candidates) {
    try {
      const v = fs.readFileSync(c, 'utf8').trim();
      if (v && v.length >= 20) return v;
    } catch (e) { /* nicht vorhanden */ }
  }
  return null;
}

function modsRoot() {
  return path.join(app.getPath('appData'), '.adminclient', 'minecraft');
}

async function listInstalledMods() {
  const dir = path.join(modsRoot(), 'mods');
  let entries = [];
  try {
    entries = await fsp.readdir(dir);
  } catch (e) {
    return [];
  }
  const out = [];
  for (const name of entries) {
    if (!/\.jar$/i.test(name)) continue;
    try {
      const st = await fsp.stat(path.join(dir, name));
      out.push({ file: name, size: st.size, bundled: /^adminclient/i.test(name) });
    } catch (e) { /* ignoriert */ }
  }
  return out;
}

async function downloadToFile(url, dest, headers) {
  const res = await fetch(url, { headers });
  if (!res.ok) throw new Error('Download fehlgeschlagen (HTTP ' + res.status + ').');
  await fsp.writeFile(dest, Buffer.from(await res.arrayBuffer()));
}

async function modrinthSearchMods(query, version) {
  const facets = encodeURIComponent(JSON.stringify([['versions:' + version], ['categories:fabric'], ['project_type:mod']]));
  const index = query ? 'relevance' : 'downloads';
  const url = 'https://api.modrinth.com/v2/search?limit=24&index=' + index + '&query=' + encodeURIComponent(query || '') + '&facets=' + facets;
  const res = await fetch(url, { headers: { 'User-Agent': MODRINTH_UA } });
  if (!res.ok) throw new Error('Modrinth-Suche fehlgeschlagen (HTTP ' + res.status + ').');
  const json = await res.json();
  return (json.hits || []).map((h) => ({
    source: 'modrinth',
    id: h.project_id,
    slug: h.slug,
    name: h.title,
    description: h.description || '',
    icon: h.icon_url || null,
    downloads: h.downloads || 0,
    author: h.author || ''
  }));
}

async function modrinthInstallProject(projectId, version, visited) {
  visited = visited || new Set();
  if (visited.has(projectId)) return;
  visited.add(projectId);

  const q = encodeURIComponent(JSON.stringify([version]));
  const l = encodeURIComponent(JSON.stringify(['fabric']));
  const res = await fetch('https://api.modrinth.com/v2/project/' + projectId + '/version?game_versions=' + q + '&loaders=' + l, { headers: { 'User-Agent': MODRINTH_UA } });
  if (!res.ok) throw new Error('Mod-Versionen konnten nicht geladen werden (HTTP ' + res.status + ').');
  const versions = await res.json();
  if (!Array.isArray(versions) || !versions.length) {
    throw new Error('Keine passende Version fuer Minecraft ' + version + ' gefunden.');
  }
  const release = versions.find((v) => v.version_type === 'release') || versions[0];
  const file = release.files.find((f) => f.primary) || release.files[0];
  const dir = path.join(modsRoot(), 'mods');
  await fsp.mkdir(dir, { recursive: true });
  const dest = path.join(dir, file.filename);

  if (fs.existsSync(dest)) {
    log('Mod bereits installiert: ' + file.filename);
  } else {
    log('Lade Mod: ' + file.filename + ' ...');
    await downloadToFile(file.url, dest, { 'User-Agent': MODRINTH_UA });
    log('Mod installiert: ' + file.filename);
  }

  const required = (release.dependencies || []).filter((d) => d.dependency_type === 'required' && d.project_id);
  for (const dep of required) {
    log('Lade benoetigte Zusatz-Mod ...');
    await modrinthInstallProject(dep.project_id, version, visited);
  }
}

function cfHeaders(key) {
  return { 'x-api-key': key, Accept: 'application/json' };
}

async function curseforgeSearchMods(query, version) {
  const key = readCurseForgeKey();
  if (!key) {
    const err = new Error('CF_NO_KEY');
    err.code = 'CF_NO_KEY';
    throw err;
  }
  const params = new URLSearchParams({
    gameId: '432',
    classId: '6',
    searchFilter: query || '',
    gameVersion: version,
    sortField: '2',
    sortOrder: 'desc',
    pageSize: '24'
  });
  const res = await fetch('https://api.curseforge.com/v1/mods/search?' + params, { headers: cfHeaders(key) });
  if (res.status === 403) {
    const err = new Error('CF_KEY_INVALID');
    err.code = 'CF_KEY_INVALID';
    throw err;
  }
  if (!res.ok) throw new Error('CurseForge-Suche fehlgeschlagen (HTTP ' + res.status + ').');
  const json = await res.json();
  return (json.data || []).map((m) => ({
    source: 'curseforge',
    id: String(m.id),
    slug: m.slug,
    name: m.name,
    description: m.summary || '',
    icon: m.logo ? m.logo.thumbnailUrl : null,
    downloads: m.downloadCount || 0,
    author: m.authors && m.authors[0] ? m.authors[0].name : ''
  }));
}

async function curseforgeInstallMod(modId, version, visited) {
  visited = visited || new Set();
  if (visited.has(modId)) return;
  visited.add(modId);

  const key = readCurseForgeKey();
  if (!key) {
    const err = new Error('CF_NO_KEY');
    err.code = 'CF_NO_KEY';
    throw err;
  }
  const params = new URLSearchParams({ gameVersion: version, modLoaderType: '4' });
  const res = await fetch('https://api.curseforge.com/v1/mods/' + modId + '/files?' + params, { headers: cfHeaders(key) });
  if (!res.ok) throw new Error('CurseForge-Dateien konnten nicht geladen werden (HTTP ' + res.status + ').');
  const json = await res.json();
  const files = (json.data || []).filter((f) => f.releaseType === 1 && f.downloadUrl);
  if (!files.length) throw new Error('Keine passende Fabric-Datei fuer Minecraft ' + version + ' gefunden.');
  const file = files[files.length - 1];
  const dir = path.join(modsRoot(), 'mods');
  await fsp.mkdir(dir, { recursive: true });
  const dest = path.join(dir, file.fileName);

  if (fs.existsSync(dest)) {
    log('Mod bereits installiert: ' + file.fileName);
  } else {
    log('Lade Mod: ' + file.fileName + ' ...');
    await downloadToFile(file.downloadUrl, dest, cfHeaders(key));
    log('Mod installiert: ' + file.fileName);
  }

  const required = (file.dependencies || []).filter((d) => d.relationType === 3).map((d) => d.modId);
  if (required.length) {
    const infoRes = await fetch('https://api.curseforge.com/v1/mods', {
      method: 'POST',
      headers: { ...cfHeaders(key), 'Content-Type': 'application/json' },
      body: JSON.stringify({ modIds: required })
    });
    if (infoRes.ok) {
      const info = await infoRes.json();
      for (const m of info.data || []) {
        log('Lade benoetigte Zusatz-Mod: ' + m.name + ' ...');
        await curseforgeInstallMod(String(m.id), version, visited);
      }
    }
  }
}

ipcMain.handle('mods-sources', () => ({
  curseforge: !!readCurseForgeKey(),
  keyPath: path.join(dataDir(), 'curseforge-api-key.txt')
}));

ipcMain.handle('mods-search', async (_event, source, query, mcVersion) => {
  const version = SUPPORTED_VERSIONS.includes(mcVersion) ? mcVersion : DEFAULT_VERSION;
  try {
    const items = source === 'curseforge'
      ? await curseforgeSearchMods(query, version)
      : await modrinthSearchMods(query, version);
    return { ok: true, items, version };
  } catch (err) {
    return { ok: false, code: err.code, error: (err && err.message) || String(err) };
  }
});

ipcMain.handle('mods-install', async (_event, source, id, mcVersion) => {
  const version = SUPPORTED_VERSIONS.includes(mcVersion) ? mcVersion : DEFAULT_VERSION;
  try {
    log('Installiere Mod (' + source + ') fuer Minecraft ' + version + ' ...');
    if (source === 'curseforge') {
      await curseforgeInstallMod(String(id), version);
    } else {
      await modrinthInstallProject(String(id), version);
    }
    return { ok: true };
  } catch (err) {
    log('Mod-Fehler: ' + ((err && err.message) || err));
    return { ok: false, code: err.code, error: (err && err.message) || String(err) };
  }
});

ipcMain.handle('mods-installed', async () => ({ ok: true, items: await listInstalledMods() }));

ipcMain.handle('mods-remove', async (_event, file) => {
  const name = String(file || '');
  if (!/^[^/\\]+\.jar$/i.test(name) || name.includes('..') || /^adminclient/i.test(name)) {
    return { ok: false, error: 'Diese Mod kann nicht entfernt werden.' };
  }
  try {
    await fsp.rm(path.join(modsRoot(), 'mods', name), { force: true });
    log('Mod entfernt: ' + name);
    return { ok: true };
  } catch (err) {
    return { ok: false, error: (err && err.message) || String(err) };
  }
});

/* ---------- Auto-Update ---------- */
const VERSION_URL = 'https://raw.githubusercontent.com/NevedONe/zwischen-schule-liebe-gaming/main/launcher/version.json';

function isWindows() {
  return process.platform === 'win32';
}

function compareVersions(a, b) {
  const pa = String(a).split('.').map((n) => parseInt(n, 10) || 0);
  const pb = String(b).split('.').map((n) => parseInt(n, 10) || 0);
  for (let i = 0; i < 3; i++) {
    if ((pa[i] || 0) > (pb[i] || 0)) return 1;
    if ((pa[i] || 0) < (pb[i] || 0)) return -1;
  }
  return 0;
}

async function fetchRemoteVersion() {
  const res = await fetch(VERSION_URL + '?t=' + Date.now());
  if (!res.ok) throw new Error('Update-Check fehlgeschlagen (HTTP ' + res.status + ').');
  const json = await res.json();
  if (!json || !json.version || !json.exeUrl) throw new Error('Ungültige Update-Info.');
  return json;
}

ipcMain.handle('app-version', () => app.getVersion());

ipcMain.handle('app-quit', () => {
  app.quit();
  return { ok: true };
});

ipcMain.handle('update-check', async () => {
  try {
    const remote = await fetchRemoteVersion();
    const update = compareVersions(remote.version, app.getVersion()) > 0;
    return { ok: true, update, version: remote.version, exeUrl: remote.exeUrl };
  } catch (err) {
    return { ok: false, error: (err && err.message) || String(err) };
  }
});

ipcMain.handle('update-download', async (_event, exeUrl) => {
  try {
    if (!isWindows()) throw new Error('Auto-Update gibt es aktuell nur unter Windows.');
    if (!/^https:\/\//.test(String(exeUrl || ''))) throw new Error('Ungültige Download-Adresse.');
    const dir = path.join(dataDir(), 'update');
    await fsp.mkdir(dir, { recursive: true });
    const dest = path.join(dir, 'ADMINCLIENT-Launcher-new.exe');
    log('Lade Update herunter: ' + exeUrl);
    const res = await fetch(exeUrl);
    if (!res.ok) throw new Error('Update-Download fehlgeschlagen (HTTP ' + res.status + ').');
    const total = Number(res.headers.get('content-length') || 0);
    const chunks = [];
    let received = 0;
    let lastPct = -1;
    const reader = res.body.getReader();
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      chunks.push(Buffer.from(value));
      received += value.length;
      if (total) {
        const pct = Math.round((received / total) * 100);
        if (pct !== lastPct) {
          lastPct = pct;
          send('update-progress', { percent: pct });
        }
      }
    }
    const buf = Buffer.concat(chunks);
    await fsp.writeFile(dest, buf);
    log('Update geladen: ' + Math.round(buf.length / 1048576) + ' MB');
    return { ok: true, size: buf.length };
  } catch (err) {
    log('Update-Fehler: ' + ((err && err.message) || err));
    return { ok: false, error: (err && err.message) || String(err) };
  }
});

ipcMain.handle('update-apply', async () => {
  try {
    if (!isWindows()) throw new Error('Auto-Update gibt es aktuell nur unter Windows.');
    const newExe = path.join(dataDir(), 'update', 'ADMINCLIENT-Launcher-new.exe');
    if (!fs.existsSync(newExe)) throw new Error('Kein Update vorhanden.');
    const currentExe = process.execPath;
    const cmdPath = path.join(dataDir(), 'update', 'install-update.cmd');
    const cmd = [
      '@echo off',
      'timeout /t 3 /nobreak >nul',
      'copy /y "' + newExe + '" "' + currentExe + '"',
      'del /q "' + newExe + '"',
      'start "" "' + currentExe + '"',
      'del /q "%~f0"'
    ].join('\r\n');
    await fsp.writeFile(cmdPath, cmd, 'utf8');
    log('Update wird installiert \u2014 Launcher startet neu ...');
    const child = spawn('cmd.exe', ['/c', cmdPath], { detached: true, stdio: 'ignore', windowsHide: true });
    child.unref();
    app.quit();
    return { ok: true };
  } catch (err) {
    return { ok: false, error: (err && err.message) || String(err) };
  }
});

function createWindow() {
  win = new BrowserWindow({
    width: 1080,
    height: 660,
    minWidth: 940,
    minHeight: 600,
    backgroundColor: '#080808',
    icon: path.join(__dirname, 'icon.png'),
    autoHideMenuBar: true,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false
    }
  });
  win.setMenuBarVisibility(false);
  win.loadFile(path.join(__dirname, 'renderer', 'index.html'));
}

app.whenReady().then(() => {
  createWindow();
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
