(function () {
  const playBtn = document.getElementById('play');
  const nameInput = document.getElementById('playername');
  const versionSelect = document.getElementById('mcversion');
  const consoleEl = document.getElementById('console');
  const progressWrap = document.getElementById('progress-wrap');
  const progressFill = document.getElementById('progress-fill');
  const progressText = document.getElementById('progress-text');

  let lineCount = 0;

  function addLine(text, cls) {
    const div = document.createElement('div');
    div.className = 'line' + (cls ? ' ' + cls : '');
    div.textContent = text;
    consoleEl.appendChild(div);
    lineCount++;
    while (lineCount > 250 && consoleEl.firstChild) {
      consoleEl.removeChild(consoleEl.firstChild);
      lineCount--;
    }
    consoleEl.scrollTop = consoleEl.scrollHeight;
  }

  function setProgress(percent) {
    const p = Math.max(0, Math.min(100, Math.round(percent)));
    progressWrap.classList.add('show');
    progressFill.style.width = p + '%';
    progressText.textContent = p + '%';
  }

  function resetProgress() {
    progressWrap.classList.remove('show');
    progressFill.style.width = '0%';
    progressText.textContent = '0%';
  }

  playBtn.addEventListener('click', async () => {
    const name = nameInput.value.trim();
    if (name.length < 3) {
      addLine('[Fehler] Bitte einen Spielernamen mit mindestens 3 Buchstaben eingeben.', 'err');
      nameInput.focus();
      return;
    }
    playBtn.disabled = true;
    playBtn.textContent = 'STARTET ...';
    setProgress(0);
    addLine('[Launcher] Starte Minecraft ' + versionSelect.value + ' als "' + name + '" ...');

    try {
      const res = await window.admin.launch(name, versionSelect.value);
      if (res && res.ok) {
        addLine('[Launcher] Minecraft wird gestartet - dieses Fenster kann offen bleiben.', 'ok');
      } else {
        addLine('[Fehler] ' + ((res && res.error) || 'Unbekannter Fehler.'), 'err');
        playBtn.disabled = false;
        playBtn.textContent = 'SPIELEN';
        resetProgress();
      }
    } catch (err) {
      addLine('[Fehler] ' + (err && err.message ? err.message : err), 'err');
      playBtn.disabled = false;
      playBtn.textContent = 'SPIELEN';
      resetProgress();
    }
  });

  nameInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') playBtn.click();
  });

  window.admin.onLog((line) => {
    if (/error|fehler|exception|failed/i.test(line)) {
      addLine(line, 'err');
    } else if (/installiert|bereit|fertig|gestartet/i.test(line)) {
      addLine(line, 'ok');
    } else {
      addLine(line);
    }
  });

  window.admin.onProgress((p) => {
    if (p && typeof p.percent === 'number') setProgress(p.percent);
  });

  window.admin.onExit((code) => {
    playBtn.disabled = false;
    playBtn.textContent = 'SPIELEN';
    resetProgress();
    if (code === 0) {
      addLine('[Launcher] Minecraft wurde geschlossen. Bis zum nächsten Mal!', 'ok');
    } else if (code !== -1) {
      addLine('[Launcher] Minecraft beendet (Code ' + code + ').', 'err');
    }
  });
})();
