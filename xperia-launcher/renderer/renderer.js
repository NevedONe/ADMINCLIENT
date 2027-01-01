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
const steveSkinUrl = window.XPERIA_STEVE_SKIN || 'assets/steve.png';
let skinTexture;
let skinViewer = null;
let activeSkin = null;
let skinRequest = 0;
let nameTimer;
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
  context.fillStyle = 'rgba(4, 20, 8, 0.12)';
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
    : 'Steve is shown until you enter a username.';
}

async function showSteve() {
  if (activeSkin) {
    await setSkin(activeSkin.dataUrl, activeSkin.model);
    updateSkinStatus(activeSkin);
    skinName.textContent = activeSkin.name || nameInput.value.trim() || 'Steve';
    return;
  }
  await setSkin(steveSkinUrl, 'default');
  updateSkinStatus(null);
  skinName.textContent = 'Steve';
}

async function loadSavedSkin() {
  const request = ++skinRequest;
  if (!window.launcher?.skinGet) {
    await showSteve();
    return;
  }
  const result = await window.launcher.skinGet();
  if (request !== skinRequest) return;
  if (!result.ok) throw new Error(result.error || 'The saved skin could not be loaded.');
  activeSkin = result.dataUrl ? result : null;
  if (activeSkin) {
    await setSkin(activeSkin.dataUrl, activeSkin.model);
    updateSkinStatus(activeSkin);
    skinName.textContent = activeSkin.name || nameInput.value.trim() || 'Steve';
  } else {
    await showSteve();
  }
}

async function loadAccountSkin(name, automatic = false) {
  if (!window.launcher?.skinFetch) throw new Error('Minecraft account skin loading is unavailable.');
  const request = ++skinRequest;
  try {
    const result = await window.launcher.skinFetch(name);
    if (request !== skinRequest) return;
    if (!result.ok) throw new Error(result.error || 'The account skin could not be loaded.');
    activeSkin = result;
    if (result.name) {
      nameInput.value = result.name;
      skinName.textContent = result.name;
    }
    await setSkin(result.dataUrl, result.model);
    updateSkinStatus(result);
    if (!automatic) showToast('Minecraft account skin loaded. It will be used in game.');
  } catch (error) {
    if (request !== skinRequest) return;
    if (!automatic) throw error;
    await showSteve();
  }
}

async function pickSkin() {
  if (!window.launcher?.skinPick) throw new Error('Skin upload is unavailable.');
  skinRequest += 1;
  clearTimeout(nameTimer);
  const result = await window.launcher.skinPick();
  if (result.canceled) return;
  if (!result.ok) throw new Error(result.error || 'The skin could not be selected.');
  activeSkin = result;
  await setSkin(result.dataUrl, result.model);
  updateSkinStatus(result);
  showToast('Skin saved. It will be used the next time you play.');
}

async function resetSkinPreview() {
  skinRequest += 1;
  clearTimeout(nameTimer);
  if (window.launcher?.skinClear) {
    const result = await window.launcher.skinClear();
    if (!result.ok) throw new Error(result.error || 'The custom skin could not be reset.');
  }
  activeSkin = null;
  await showSteve();
  showToast('Custom skin removed. Steve will be shown until you enter a username.');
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
  const name = nameInput.value.trim();
  skinName.textContent = name || 'Steve';
  clearTimeout(nameTimer);
  const request = ++skinRequest;
  if (name.length < 3) {
    showSteve().catch(handleSkinError);
    return;
  }
  nameTimer = setTimeout(() => {
    if (request === skinRequest) loadAccountSkin(name, true);
  }, 650);
});

skinUpload.addEventListener('click', () => pickSkin().catch(handleSkinError));
skinAccount.addEventListener('click', () => loadAccountSkin(nameInput.value).catch(handleSkinError));
resetSkin.addEventListener('click', () => resetSkinPreview().catch(handleSkinError));

document.querySelectorAll('[data-scroll]').forEach((button) => {
  button.addEventListener('click', () => scrollToSection(button.dataset.scroll));
});

document.querySelectorAll('[data-open-website]').forEach((button) => {
  button.addEventListener('click', () => openWebsite().catch(() => showToast('The website could not be opened.')));
});

initializeSkinViewer();
loadSavedSkin().catch(async (error) => {
  handleSkinError(error);
  await showSteve();
});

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
