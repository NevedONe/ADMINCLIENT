const { app, BrowserWindow, ipcMain, shell, dialog } = require('electron');
const { createSkinManager } = require('./skin-manager');
const { createModManager } = require('./mod-manager');
const path = require('path');
const fs = require('fs');
const fsp = fs.promises;
const { spawnSync } = require('child_process');
const { Client, Authenticator } = require('minecraft-launcher-core');

const MC_VERSION = '26.2';
const LOADER_VERSION = '0.20.1';
let mainWindow = null;
let launching = false;

function dataDir() {
  return path.join(app.getPath('appData'), '.xperiaclass');
}

let skinManager;
let modManager;

function getModManager() {
  if (!modManager) modManager = createModManager({ dataDir: dataDir(), log });
  return modManager;
}

function getSkinManager() {
  if (!skinManager) skinManager = createSkinManager({ dataDir: dataDir(), dialog, log });
  return skinManager;
}

async function skinRequest(callback) {
  try {
    return await callback();
  } catch (error) {
    return { ok: false, error: (error && error.message) || String(error) };
  }
}

function log(message) {
  if (mainWindow && !mainWindow.isDestroyed()) mainWindow.webContents.send('launcher-log', String(message));
}

function progress(value) {
  if (mainWindow && !mainWindow.isDestroyed()) mainWindow.webContents.send('launcher-progress', value);
}

function send(channel, value) {
  if (mainWindow && !mainWindow.isDestroyed()) mainWindow.webContents.send(channel, value);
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
    } catch {
      return;
    }
    for (const entry of entries) {
      const current = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(current, depth + 1);
      else if (entry.name === exe) {
        best = current;
        return;
      }
    }
  };
  walk(base, 0);
  return best;
}

function extractArchive(archivePath, destination, isWin) {
  if (isWin) {
    const script = `Expand-Archive -Path "${archivePath}" -DestinationPath "${destination}" -Force`;
    const result = spawnSync('powershell.exe', ['-NoProfile', '-NonInteractive', '-Command', script], { timeout: 300000 });
    if (result.status !== 0) throw new Error('Extract failed');
    return;
  }
  const result = spawnSync('tar', ['-xzf', archivePath, '-C', destination], { timeout: 300000 });
  if (result.status !== 0) throw new Error('Extract failed');
}

async function ensureJava() {
  const managed = findManagedJava();
  if (managed) return managed;
  const isWin = process.platform === 'win32';
  const osPart = isWin ? 'windows' : process.platform === 'darwin' ? 'mac' : 'linux';
  const archPart = process.platform === 'darwin' && process.arch === 'arm64' ? 'aarch64' : 'x64';
  const extension = isWin ? 'zip' : 'tar.gz';
  const url = `https://api.adoptium.net/v3/binary/latest/25/ga/${osPart}/${archPart}/jre/hotspot/normal/eclipse`;
  const directory = runtimeDir();
  await fsp.mkdir(directory, { recursive: true });
  const archive = path.join(directory, `jre25.${extension}`);
  log('Java runtime wird geladen ...');
  const response = await fetch(url);
  if (!response.ok) throw new Error(`Java download failed (HTTP ${response.status})`);
  await fsp.writeFile(archive, Buffer.from(await response.arrayBuffer()));
  log('Java runtime wird entpackt ...');
  extractArchive(archive, directory, isWin);
  await fsp.rm(archive, { force: true });
  const java = findManagedJava();
  if (!java) throw new Error('Java runtime could not be installed.');
  return java;
}

async function ensureFabricProfile(root, mcVersion) {
  const customId = `fabric-loader-${LOADER_VERSION}-${mcVersion}`;
  const directory = path.join(root, 'versions', customId);
  const file = path.join(directory, `${customId}.json`);
  if (fs.existsSync(file)) return customId;
  await fsp.mkdir(directory, { recursive: true });
  log(`Fabric profile wird geladen (${mcVersion}) ...`);
  const response = await fetch(`https://meta.fabricmc.net/v2/versions/loader/${mcVersion}/${LOADER_VERSION}/profile/json`);
  if (!response.ok) throw new Error(`Fabric profile failed (HTTP ${response.status})`);
  await fsp.writeFile(file, JSON.stringify(await response.json(), null, 2), 'utf8');
  return customId;
}

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1180,
    height: 800,
    minWidth: 960,
    minHeight: 680,
    backgroundColor: '#080b16',
    title: 'Xperia Client Launcher',
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false
    }
  });
  mainWindow.loadFile(path.join(__dirname, 'renderer', 'index.html'));
  mainWindow.on('closed', () => {
    mainWindow = null;
  });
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

ipcMain.handle('skin-get', async () => skinRequest(() => getSkinManager().getSkin()));
ipcMain.handle('skin-pick', async () => skinRequest(() => getSkinManager().pickSkin()));
ipcMain.handle('skin-clear', async () => skinRequest(() => getSkinManager().clearSkin()));
ipcMain.handle('skin-fetch', async (_event, name) => skinRequest(() => getSkinManager().fetchAccountSkin(name)));

ipcMain.handle('open-website', async () => {
  await shell.openExternal('https://nevedone.github.io/ADMINCLIENT/');
  return { ok: true };
});

ipcMain.handle('launch', async (_event, name, mcVersion) => {
  if (launching) return { ok: false, error: 'Minecraft is already starting.' };
  const clean = String(name || '').trim().replace(/[^A-Za-z0-9_]/g, '');
  if (clean.length < 3 || clean.length > 16) return { ok: false, error: 'Player name must be 3–16 characters.' };
  const version = ['26.2', '26.3'].includes(mcVersion) ? mcVersion : MC_VERSION;
  launching = true;
  progress({ percent: 0, name: 'Starting' });
  try {
    const root = path.join(dataDir(), 'minecraft');
    await fsp.mkdir(root, { recursive: true });
    await getModManager().ensureMods(root, version);
    const customId = await ensureFabricProfile(root, version);
    const javaPath = await ensureJava();
    if (getSkinManager().hasActiveSkin()) await getSkinManager().applySkin(root, clean, version);
    const launcher = new Client();
    launcher.on('debug', (message) => log(String(message)));
    launcher.on('data', (message) => log(String(message).trim()));
    launcher.on('error', (error) => {
      launching = false;
      log(`Error: ${error && error.message ? error.message : error}`);
      send('launcher-exit', -1);
    });
    launcher.on('progress', (value) => {
      if (value && value.total) progress({ percent: Math.round((value.task / value.total) * 100), name: value.type });
    });
    launcher.on('download-status', (value) => {
      if (value && value.total) progress({ percent: Math.round((value.current / value.total) * 100), name: value.name });
    });
    launcher.on('close', (code) => {
      launching = false;
      log(`Minecraft closed (${code}).`);
      send('launcher-exit', code);
    });
    log(`Starting Minecraft ${version} ...`);
    const launchPromise = launcher.launch({
      authorization: Authenticator.getAuth(clean),
      root,
      version: { number: version, type: 'release', custom: customId },
      memory: { max: '4G', min: '2G' },
      javaPath
    });
    if (launchPromise && typeof launchPromise.catch === 'function') {
      launchPromise.catch((error) => {
        launching = false;
        log(`Error: ${error && error.message ? error.message : error}`);
        send('launcher-exit', -1);
      });
    }
    return { ok: true };
  } catch (error) {
    launching = false;
    log(`Error: ${error && error.message ? error.message : error}`);
    send('launcher-exit', -1);
    return { ok: false, error: (error && error.message) || String(error) };
  }
});
