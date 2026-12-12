const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');
const fs = require('fs');
const fsp = require('fs').promises;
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

function log(line) {
  send('launcher-log', String(line));
}

function progress(payload) {
  send('launcher-progress', payload);
}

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
      if (!fs.existsSync(dest)) {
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

ipcMain.handle('launch', async (_event, name, mcVersion) => {
  const clean = String(name || '').trim().replace(/[^A-Za-z0-9_]/g, '');
  const version = SUPPORTED_VERSIONS.includes(mcVersion) ? mcVersion : DEFAULT_VERSION;
  if (!clean || clean.length < 3) {
    return { ok: false, error: 'Bitte einen Spielernamen mit mindestens 3 Buchstaben eingeben.' };
  }
  if (launching) {
    return { ok: false, error: 'Minecraft wird bereits gestartet.' };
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

    const javaPath = findJava();
    log('Starte Minecraft ' + version + ' mit ' + customId + ' ...');
    launcher.launch({
      authorization: Authenticator.getAuth(clean),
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
