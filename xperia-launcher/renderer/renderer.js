const play = document.querySelector('#play');
const nameInput = document.querySelector('#player-name');
const versionInput = document.querySelector('#mc-version');
const status = document.querySelector('#status');
const progressBar = document.querySelector('#progress-bar');
const progressLabel = document.querySelector('#progress-label');
const log = document.querySelector('#log');
const skinCanvas = document.querySelector('#skin-preview');
const skinName = document.querySelector('#skin-name');
const skinUpload = document.querySelector('#skin-upload');
const resetSkin = document.querySelector('#reset-skin');
const toast = document.querySelector('#toast');
const skinStorageKey = 'xperia-skin-v1';
const websiteUrl = 'https://nevedone.github.io/ADMINCLIENT/';
let skinTexture;
let toastTimer;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('visible'), 3200);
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
  const accent = '#8de7ff';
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

function drawSkin() {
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

function saveSkin(dataUrl) {
  try {
    localStorage.setItem(skinStorageKey, dataUrl);
    showToast('Skin preview updated and saved on this device.');
  } catch {
    showToast('Skin preview updated for this session.');
  }
}

function loadSkin(file) {
  if (!file) return;
  if (file.type !== 'image/png' && !file.name.toLowerCase().endsWith('.png')) {
    showToast('Please choose a PNG skin.');
    return;
  }
  if (file.size > 1024 * 1024) {
    showToast('Please choose a PNG smaller than 1 MB.');
    return;
  }
  const reader = new FileReader();
  reader.onerror = () => showToast('The skin could not be read.');
  reader.onload = () => {
    const image = new Image();
    image.onerror = () => showToast('The skin could not be loaded.');
    image.onload = () => {
      if (image.width < 64 || image.height < 32) {
        showToast('Please choose a classic Minecraft skin.');
        return;
      }
      skinTexture = image;
      drawSkin();
      saveSkin(reader.result);
    };
    image.src = reader.result;
  };
  reader.readAsDataURL(file);
}

function loadSavedSkin() {
  let saved;
  try {
    saved = localStorage.getItem(skinStorageKey);
  } catch {
    return;
  }
  if (!saved) return;
  const image = new Image();
  image.onload = () => {
    skinTexture = image;
    drawSkin();
  };
  image.src = saved;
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

skinUpload.addEventListener('change', () => {
  loadSkin(skinUpload.files[0]);
  skinUpload.value = '';
});

resetSkin.addEventListener('click', () => {
  skinTexture = createDefaultSkin();
  try {
    localStorage.removeItem(skinStorageKey);
  } catch {}
  drawSkin();
  showToast('Default skin preview restored.');
});

document.querySelectorAll('[data-scroll]').forEach((button) => {
  button.addEventListener('click', () => scrollToSection(button.dataset.scroll));
});

document.querySelectorAll('[data-open-website]').forEach((button) => {
  button.addEventListener('click', () => openWebsite().catch(() => showToast('The website could not be opened.')));
});

skinTexture = createDefaultSkin();
drawSkin();
loadSavedSkin();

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
