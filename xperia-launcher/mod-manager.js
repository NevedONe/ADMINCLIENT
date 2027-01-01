const path = require('path');
const fs = require('fs');
const fsp = fs.promises;

function createModManager({ dataDir, log = () => {} }) {
  const sourceDir = path.join(__dirname, 'resources', 'mods');
  const installedFile = path.join(dataDir, 'xperia-mod-files.json');

  async function readInstalled() {
    try {
      const value = JSON.parse(await fsp.readFile(installedFile, 'utf8'));
      return Array.isArray(value) ? value.filter((item) => typeof item === 'string') : [];
    } catch {
      return [];
    }
  }

  async function writeInstalled(files) {
    await fsp.mkdir(dataDir, { recursive: true });
    await fsp.writeFile(installedFile, JSON.stringify(files, null, 2), 'utf8');
  }

  async function ensureMods(root, mcVersion) {
    if (!['26.2', '26.3'].includes(mcVersion)) throw new Error(`Mods are not available for Minecraft ${mcVersion}.`);
    const modsDir = path.join(root, 'mods');
    await fsp.mkdir(modsDir, { recursive: true });
    const names = [`xperia-client-${mcVersion}.jar`, `fabric-api-${mcVersion}.jar`];
    const desired = names.map((name) => path.join(modsDir, name));
    const previous = await readInstalled();
    for (const file of previous) {
      if (!desired.includes(file) && path.dirname(file) === modsDir && file.endsWith('.jar')) {
        await fsp.rm(file, { force: true });
      }
    }
    for (const name of names) {
      const source = path.join(sourceDir, name);
      if (!fs.existsSync(source)) throw new Error(`Bundled mod is missing: ${name}`);
      const buffer = await fsp.readFile(source);
      await fsp.writeFile(path.join(modsDir, name), buffer);
    }
    await writeInstalled(desired);
    log(`Xperia mod menu installed for Minecraft ${mcVersion}.`);
    return { ok: true, files: desired };
  }

  return { ensureMods };
}

module.exports = { createModManager };
