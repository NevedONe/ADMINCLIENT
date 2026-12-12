const { app, BrowserWindow, ipcMain, shell } = require('electron');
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

async function ensureAdminClientMod(root) {
  const modsDir = path.join(root, 'mods');
  await fsp.mkdir(modsDir, { recursive: true });
  const bundled = path.join(__dirname, 'resources', 'mods');
  let files = [];
  try {
    files = fs.readdirSync(bundled);
  } catch (e) {
    log('Warnung: ADMINCLIENT-Mod fehlt in der Launcher-Installation.');
    return;
  }
  for (const f of files) {
    if (f.startsWith('adminclient') && f.endsWith('.jar')) {
      const dest = path.join(modsDir, f);
      try {
        const [srcStat, destStat] = await Promise.all([fsp.stat(path.join(bundled, f)), fsp.stat(dest)]);
        if (srcStat.size !== destStat.size) {
          await fsp.copyFile(path.join(bundled, f), dest);
          log('Mod aktualisiert: ' + f);
        }
      } catch (e) {
        await fsp.copyFile(path.join(bundled, f), dest);
        log('Mod installiert: ' + f);
      }
      return;
    }
  }
  log('Warnung: keine ADMINCLIENT-Mod gefunden.');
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
    await ensureAdminClientMod(root);
    await ensureFabricApi(root, version);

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

function createWindow() {
  win = new BrowserWindow({
    width: 960,
    height: 620,
    minWidth: 860,
    minHeight: 560,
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
