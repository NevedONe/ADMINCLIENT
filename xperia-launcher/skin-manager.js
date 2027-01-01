const path = require('path');
const fs = require('fs');
const fsp = fs.promises;
const crypto = require('crypto');

const MAX_SKIN_BYTES = 1024 * 1024;
const PNG_SIGNATURE = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
const MODRINTH_USER_AGENT = 'Xperia-Client-Launcher/1.0 (github.com/NevedONe/ADMINCLIENT)';

function cleanUsername(value) {
  return String(value || '').trim().replace(/[^A-Za-z0-9_]/g, '');
}

function pngInfo(buffer) {
  if (!Buffer.isBuffer(buffer) || buffer.length < 24 || !buffer.subarray(0, 8).equals(PNG_SIGNATURE)) return null;
  if (buffer.toString('ascii', 12, 16) !== 'IHDR') return null;
  const width = buffer.readUInt32BE(16);
  const height = buffer.readUInt32BE(20);
  if (width < 64 || height < 32 || width > 2048 || height > 2048 || width % 64 !== 0) return null;
  if (width !== height && width !== height * 2) return null;
  return { width, height };
}

function asDataUrl(buffer) {
  return `data:image/png;base64,${buffer.toString('base64')}`;
}

function createSkinManager({ dataDir, dialog, log = () => {}, fetchImpl = fetch }) {
  const skinFile = path.join(dataDir, 'skin.png');
  const metadataFile = path.join(dataDir, 'skin.json');
  const appliedFile = path.join(dataDir, 'applied-skins.json');
  const localSkinsRoot = path.join(dataDir, 'minecraft', 'CustomSkinLoader', 'LocalSkin', 'skins');

  async function readMetadata() {
    try {
      return JSON.parse(await fsp.readFile(metadataFile, 'utf8'));
    } catch {
      return {};
    }
  }

  async function readApplied() {
    try {
      const value = JSON.parse(await fsp.readFile(appliedFile, 'utf8'));
      return Array.isArray(value) ? value.filter((item) => typeof item === 'string') : [];
    } catch {
      return [];
    }
  }

  async function writeApplied(files) {
    await fsp.mkdir(dataDir, { recursive: true });
    await fsp.writeFile(appliedFile, JSON.stringify([...new Set(files)], null, 2), 'utf8');
  }

  async function clearApplied() {
    const files = await readApplied();
    for (const file of files) {
      const relative = path.relative(localSkinsRoot, file);
      if (relative && !relative.startsWith('..') && !path.isAbsolute(relative) && relative.endsWith('.png')) {
        await fsp.rm(file, { force: true });
      }
    }
    await writeApplied([]);
  }

  async function saveSkin(buffer, metadata = {}) {
    const info = pngInfo(buffer);
    if (!info) throw new Error('Please choose a valid Minecraft PNG skin.');
    if (buffer.length > MAX_SKIN_BYTES) throw new Error('The skin must be smaller than 1 MB.');
    await fsp.mkdir(dataDir, { recursive: true });
    await fsp.writeFile(skinFile, buffer);
    const savedMetadata = { ...metadata, ...info };
    await fsp.writeFile(metadataFile, JSON.stringify(savedMetadata, null, 2), 'utf8');
    return {
      ok: true,
      dataUrl: asDataUrl(buffer),
      model: metadata.model || 'auto-detect',
      source: metadata.source || 'upload',
      name: metadata.name || ''
    };
  }

  async function getSkin() {
    try {
      const buffer = await fsp.readFile(skinFile);
      const metadata = await readMetadata();
      return {
        ok: true,
        dataUrl: asDataUrl(buffer),
        model: metadata.model || 'auto-detect',
        source: metadata.source || 'upload',
        name: metadata.name || ''
      };
    } catch {
      return { ok: true, dataUrl: null };
    }
  }

  async function pickSkin() {
    if (!dialog) throw new Error('Skin selection is unavailable.');
    const result = await dialog.showOpenDialog({
      title: 'Select a Minecraft skin',
      filters: [{ name: 'Minecraft skin', extensions: ['png'] }],
      properties: ['openFile']
    });
    if (result.canceled || !result.filePaths[0]) return { ok: false, canceled: true };
    const file = result.filePaths[0];
    const stat = await fsp.stat(file);
    if (stat.size > MAX_SKIN_BYTES) throw new Error('The skin must be smaller than 1 MB.');
    const buffer = await fsp.readFile(file);
    return saveSkin(buffer, { source: 'upload', name: path.basename(file, '.png') });
  }

  async function clearSkin() {
    await clearApplied();
    await fsp.rm(skinFile, { force: true });
    await fsp.rm(metadataFile, { force: true });
    return { ok: true };
  }

  async function fetchAccountSkin(name) {
    const clean = cleanUsername(name);
    if (clean.length < 3 || clean.length > 16) throw new Error('Enter a valid Minecraft username first.');
    const profileResponse = await fetchImpl(`https://api.mojang.com/users/profiles/minecraft/${encodeURIComponent(clean)}`, {
      headers: { 'User-Agent': MODRINTH_USER_AGENT }
    });
    if (profileResponse.status === 204 || profileResponse.status === 404) {
      throw new Error('No Minecraft account was found for that username.');
    }
    if (!profileResponse.ok) throw new Error(`Minecraft profile request failed (HTTP ${profileResponse.status}).`);
    const profile = await profileResponse.json();
    if (!profile.id || !profile.name) throw new Error('The Minecraft profile is invalid.');
    const sessionResponse = await fetchImpl(`https://sessionserver.mojang.com/session/minecraft/profile/${encodeURIComponent(profile.id)}`);
    if (!sessionResponse.ok) throw new Error(`Minecraft skin request failed (HTTP ${sessionResponse.status}).`);
    const session = await sessionResponse.json();
    const textureProperty = (session.properties || []).find((property) => property.name === 'textures');
    if (!textureProperty || !textureProperty.value) throw new Error('This account has no public skin texture.');
    const textures = JSON.parse(Buffer.from(textureProperty.value, 'base64').toString('utf8'));
    const skin = textures && textures.textures && textures.textures.SKIN;
    if (!skin || !skin.url) throw new Error('This account has no public skin texture.');
    const skinUrl = new URL(skin.url);
    if (skinUrl.protocol === 'http:' && skinUrl.hostname === 'textures.minecraft.net') skinUrl.protocol = 'https:';
    if (skinUrl.protocol !== 'https:' || skinUrl.hostname !== 'textures.minecraft.net') throw new Error('The account skin URL is invalid.');
    const skinResponse = await fetchImpl(skinUrl.toString());
    if (!skinResponse.ok) throw new Error(`Skin download failed (HTTP ${skinResponse.status}).`);
    const buffer = Buffer.from(await skinResponse.arrayBuffer());
    const model = skin.textureModel === 'SLIM' ? 'slim' : 'default';
    const result = await saveSkin(buffer, { source: 'minecraft', name: profile.name, model });
    return { ...result, name: profile.name, model };
  }

  async function ensureLoader(root, mcVersion) {
    const modsDir = path.join(root, 'mods');
    await fsp.mkdir(modsDir, { recursive: true });
    const gameVersions = encodeURIComponent(JSON.stringify([mcVersion]));
    const loaders = encodeURIComponent(JSON.stringify(['fabric']));
    const listResponse = await fetchImpl(`https://api.modrinth.com/v2/project/customskinloader/version?game_versions=${gameVersions}&loaders=${loaders}`, {
      headers: { 'User-Agent': MODRINTH_USER_AGENT }
    });
    if (!listResponse.ok) throw new Error(`Skin loader list failed (HTTP ${listResponse.status}).`);
    const versions = await listResponse.json();
    if (!Array.isArray(versions) || !versions.length) throw new Error(`No skin loader is available for Minecraft ${mcVersion}.`);
    const release = versions.find((version) => version.version_type === 'release') || versions[0];
    const file = release.files && (release.files.find((item) => item.primary) || release.files[0]);
    if (!file || !file.url || !file.filename) throw new Error('The skin loader download is invalid.');
    const filename = path.basename(file.filename);
    const destination = path.join(modsDir, filename);
    if (!fs.existsSync(destination)) {
      const download = await fetchImpl(file.url, { headers: { 'User-Agent': MODRINTH_USER_AGENT } });
      if (!download.ok) throw new Error(`Skin loader download failed (HTTP ${download.status}).`);
      const buffer = Buffer.from(await download.arrayBuffer());
      const expected = file.hashes && (file.hashes.sha512 || file.hashes.sha1);
      if (!expected) throw new Error('The skin loader checksum is missing.');
      const algorithm = file.hashes.sha512 ? 'sha512' : 'sha1';
      const actual = crypto.createHash(algorithm).update(buffer).digest('hex');
      if (actual !== expected) throw new Error('The skin loader checksum does not match.');
      await fsp.writeFile(destination, buffer);
      log(`CustomSkinLoader ${release.version_number} installed.`);
    }
    for (const entry of await fsp.readdir(modsDir)) {
      if (/^customskinloader.*\.jar$/i.test(entry) && entry !== filename) {
        await fsp.rm(path.join(modsDir, entry), { force: true });
      }
    }
  }

  async function applySkin(root, playerName, mcVersion) {
    if (!fs.existsSync(skinFile)) return { ok: false, reason: 'no-skin' };
    const clean = cleanUsername(playerName);
    if (clean.length < 3 || clean.length > 16) throw new Error('A valid player name is required for the skin.');
    await ensureLoader(root, mcVersion);
    const directory = path.join(root, 'CustomSkinLoader', 'LocalSkin', 'skins');
    await fsp.mkdir(directory, { recursive: true });
    await clearApplied();
    const destination = path.join(directory, `${clean}.png`);
    await fsp.copyFile(skinFile, destination);
    await writeApplied([destination]);
    log(`Active skin applied for ${clean}.`);
    return { ok: true, file: destination };
  }

  return {
    getSkin,
    pickSkin,
    clearSkin,
    fetchAccountSkin,
    applySkin,
    clearApplied,
    hasActiveSkin: () => fs.existsSync(skinFile)
  };
}

module.exports = { createSkinManager, cleanUsername, pngInfo };
