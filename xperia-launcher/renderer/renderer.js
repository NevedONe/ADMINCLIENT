const play = document.querySelector('#play');
const nameInput = document.querySelector('#player-name');
const versionInput = document.querySelector('#mc-version');
const status = document.querySelector('#status');
const progressBar = document.querySelector('#progress-bar');
const progressLabel = document.querySelector('#progress-label');
const log = document.querySelector('#log');
let skinCanvas = document.querySelector('#skin-preview');
const skinName = document.querySelector('#skin-name');
const skinMode = document.querySelector('#skin-mode');
const skinStatus = document.querySelector('#skin-status');
const skinUpload = document.querySelector('#skin-upload');
const skinAccount = document.querySelector('#skin-account');
const resetSkin = document.querySelector('#reset-skin');
const toast = document.querySelector('#toast');
const websiteUrl = 'https://nevedone.github.io/ADMINCLIENT/';
let skinTexture;
let skinViewer = null;
let toastTimer;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('visible'), 3200);
}

function handleSkinError(error) {
  showToast((error && error.message) || String(error));
}

function appendLog(message) {
  log.textContent += `${message}\n`;
  log.scrollTop = log.scrollHeight;
}

function createDefaultSkin() {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 64;
  const context = canvas.getContext('2d');
  const skin = '#d7a27d';
  const hair = '#26334d';
  const shirt = '#2e5274';
  const pants = '#17243a';
  const accent = '#42f58b';
  const eye = '#101a2c';
  const paint = (x, y, width, height, color) => {
    context.fillStyle = color;
    context.fillRect(x, y, width, height);
  };
  paint(0, 0, 32, 16, skin);
  paint(0, 0, 32, 4, hair);
  paint(8, 0, 8, 8, hair);
  paint(8, 8, 8, 8, skin);
  paint(8, 8, 8, 2, hair);
  paint(10, 11, 1, 1, eye);
  paint(14, 11, 1, 1, eye);
  paint(11, 14, 4, 1, '#a66f62');
  paint(16, 16, 24, 20, shirt);
  paint(20, 20, 8, 12, shirt);
  paint(20, 20, 8, 2, accent);
  paint(23, 22, 2, 7, '#9b9bff');
  paint(20, 29, 8, 2, accent);
  paint(0, 16, 16, 16, pants);
  paint(4, 20, 4, 12, pants);
  paint(4, 28, 4, 4, accent);
  paint(40, 16, 24, 16, shirt);
  paint(44, 20, 4, 12, shirt);
  paint(44, 28, 4, 4, skin);
  paint(16, 48, 16, 16, pants);
  paint(20, 52, 4, 12, pants);
  paint(20, 60, 4, 4, accent);
  paint(32, 48, 24, 16, shirt);
  paint(36, 52, 4, 12, shirt);
  paint(36, 60, 4, 4, skin);
  return canvas;
}

function drawSkinFallback() {
  const context = skinCanvas.getContext('2d');
  if (!context || !skinTexture) return;
  context.clearRect(0, 0, skinCanvas.width, skinCanvas.height);
  context.imageSmoothingEnabled = false;
  const scaleX = skinTexture.width / 64;
  const scaleY = skinTexture.height / 64;
  const hasLeftParts = skinTexture.height >= 64;
  const leftArmX = hasLeftParts ? 36 : 44;
  const leftArmY = hasLeftParts ? 52 : 20;
  const leftLegX = hasLeftParts ? 20 : 4;
  const leftLegY = hasLeftParts ? 52 : 20;
  const part = (x, y, width, height, dx, dy, dw, dh) => {
    context.drawImage(skinTexture, x * scaleX, y * scaleY, width * scaleX, height * scaleY, dx, dy, dw, dh);
  };
  part(4, 20, 4, 12, 74, 188, 36, 108);
  part(leftLegX, leftLegY, 4, 12, 110, 188, 36, 108);
  part(44, 20, 4, 12, 38, 80, 36, 108);
  part(leftArmX, leftArmY, 4, 12, 146, 80, 36, 108);
  part(20, 20, 8, 12, 74, 80, 72, 108);
  part(8, 8, 8, 8, 74, 8, 72, 72);
  if (hasLeftParts) {
    part(40, 8, 8, 8, 74, 8, 72, 72);
    part(20, 36, 8, 12, 74, 80, 72, 108);
  }
  context.fillStyle = 'rgba(4, 8, 20, 0.12)';
  context.fillRect(38, 80, 36, 108);
  context.fillRect(110, 188, 36, 108);
}

function loadImage(source) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error('The skin image could not be loaded.'));
    image.src = source;
  });
}

function replaceSkinCanvas() {
  const replacement = skinCanvas.cloneNode(false);
  skinCanvas.replaceWith(replacement);
  skinCanvas = replacement;
}

function initializeSkinViewer() {
  if (!window.skinview3d) return false;
  try {
    skinViewer = new window.skinview3d.SkinViewer({
      canvas: skinCanvas,
      skin: skinTexture,
      width: 220,
      height: 310,
      zoom: 0.82,
      autoRotate: true
    });
    if (skinViewer.controls) skinViewer.controls.enablePan = false;
    if (window.skinview3d.WalkingAnimation) {
      skinViewer.animation = new window.skinview3d.WalkingAnimation();
      skinViewer.animation.speed = 0.6;
    }
    return true;
  } catch {
    skinViewer = null;
    replaceSkinCanvas();
    return false;
  }
}

async function setSkin(source, model = 'auto-detect') {
  if (skinViewer) {
    await skinViewer.loadSkin(source, { model });
    return;
  }
  skinTexture = typeof source === 'string' ? await loadImage(source) : source;
  drawSkinFallback();
}

function updateSkinStatus(result) {
  const active = Boolean(result && result.dataUrl);
  skinMode.textContent = active ? 'Custom' : 'Default';
  skinStatus.textContent = active
    ? `Active skin: ${result.name || 'Custom PNG'} · used on next launch.`
    : 'No custom skin · default Minecraft skin is used.';
}

async function loadSavedSkin() {
  if (!window.launcher?.skinGet) return;
  const result = await window.launcher.skinGet();
  if (!result.ok) throw new Error(result.error || 'The saved skin could not be loaded.');
  if (result.dataUrl) await setSkin(result.dataUrl, result.model);
  updateSkinStatus(result);
}

async function pickSkin() {
  if (!window.launcher?.skinPick) throw new Error('Skin upload is unavailable.');
  const result = await window.launcher.skinPick();
  if (result.canceled) return;
  if (!result.ok) throw new Error(result.error || 'The skin could not be selected.');
  await setSkin(result.dataUrl, result.model);
  updateSkinStatus(result);
  showToast('Skin saved. It will be used the next time you play.');
}

async function fetchAccountSkin() {
  if (!window.launcher?.skinFetch) throw new Error('Minecraft account skin loading is unavailable.');
  const result = await window.launcher.skinFetch(nameInput.value);
  if (!result.ok) throw new Error(result.error || 'The account skin could not be loaded.');
  if (result.name) {
    nameInput.value = result.name;
    skinName.textContent = result.name;
  }
  await setSkin(result.dataUrl, result.model);
  updateSkinStatus(result);
  showToast('Minecraft account skin loaded. It will be used in game.');
}

async function resetSkinPreview() {
  if (window.launcher?.skinClear) {
    const result = await window.launcher.skinClear();
    if (!result.ok) throw new Error(result.error || 'The custom skin could not be reset.');
  }
  const defaultSkin = createDefaultSkin();
  skinTexture = defaultSkin;
  if (skinViewer) await skinViewer.loadSkin(defaultSkin);
  else drawSkinFallback();
  updateSkinStatus({ dataUrl: null });
  showToast('Custom skin removed. Default Minecraft skin will be used.');
}

function scrollToSection(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  document.querySelectorAll('.nav-item').forEach((item) => {
    item.classList.toggle('active', item.dataset.scroll === id);
  });
}

async function openWebsite() {
  if (window.launcher?.openWebsite) {
    await window.launcher.openWebsite();
    return;
  }
  window.open(websiteUrl, '_blank', 'noopener');
}

play.addEventListener('click', async () => {
  play.disabled = true;
  status.textContent = 'Starting ...';
  progressLabel.textContent = 'Preparing Minecraft';
  try {
    const result = await window.launcher.launch(nameInput.value, versionInput.value);
    if (!result.ok) {
      status.textContent = result.error;
      progressLabel.textContent = 'Could not start';
      play.disabled = false;
    }
  } catch (error) {
    status.textContent = error.message || String(error);
    progressLabel.textContent = 'Could not start';
    play.disabled = false;
  }
});

nameInput.addEventListener('input', () => {
  skinName.textContent = nameInput.value.trim() || 'Player';
});

skinUpload.addEventListener('click', () => pickSkin().catch(handleSkinError));
skinAccount.addEventListener('click', () => fetchAccountSkin().catch(handleSkinError));
resetSkin.addEventListener('click', () => resetSkinPreview().catch(handleSkinError));

document.querySelectorAll('[data-scroll]').forEach((button) => {
  button.addEventListener('click', () => scrollToSection(button.dataset.scroll));
});

document.querySelectorAll('[data-open-website]').forEach((button) => {
  button.addEventListener('click', () => openWebsite().catch(() => showToast('The website could not be opened.')));
});

skinTexture = createDefaultSkin();
if (!initializeSkinViewer()) drawSkinFallback();
loadSavedSkin().catch(handleSkinError);

if (window.launcher) {
  window.launcher.onLog((message) => appendLog(message));
  window.launcher.onProgress((value) => {
    if (typeof value.percent === 'number') progressBar.style.width = `${value.percent}%`;
    if (value.name) {
      status.textContent = value.name;
      progressLabel.textContent = `${value.percent || 0}%`;
    }
  });
  window.launcher.onExit((code) => {
    status.textContent = code === 0 ? 'Minecraft closed.' : 'Minecraft stopped with an error.';
    progressLabel.textContent = code === 0 ? 'Ready when you are' : 'Check the launcher log';
    play.disabled = false;
  });
}
