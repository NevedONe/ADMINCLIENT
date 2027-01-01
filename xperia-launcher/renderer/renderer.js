const play = document.querySelector('#play');
const nameInput = document.querySelector('#player-name');
const versionInput = document.querySelector('#mc-version');
const status = document.querySelector('#status');
const progressBar = document.querySelector('#progress-bar');
const log = document.querySelector('#log');

function appendLog(message) {
  log.textContent += `${message}\n`;
  log.scrollTop = log.scrollHeight;
}

play.addEventListener('click', async () => {
  play.disabled = true;
  status.textContent = 'Starting ...';
  const result = await window.launcher.launch(nameInput.value, versionInput.value);
  if (!result.ok) {
    status.textContent = result.error;
    play.disabled = false;
  }
});

window.launcher.onLog((message) => appendLog(message));
window.launcher.onProgress((value) => {
  if (typeof value.percent === 'number') progressBar.style.width = `${value.percent}%`;
  if (value.name) status.textContent = value.name;
});
window.launcher.onExit((code) => {
  status.textContent = code === 0 ? 'Minecraft closed.' : 'Minecraft stopped with an error.';
  play.disabled = false;
});
