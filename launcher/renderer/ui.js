(function () {
  const playBtn = document.getElementById('play');
  const nameInput = document.getElementById('playername');
  const versionSelect = document.getElementById('mcversion');
  const statusLine = document.getElementById('status-line');
  const progressWrap = document.getElementById('progress-wrap');
  const progressFill = document.getElementById('progress-fill');
  const progressText = document.getElementById('progress-text');
  const charEl = document.getElementById('mc-char');
  const charName = document.getElementById('char-name');
  const msBtn = document.getElementById('ms-login');
  const msHint = document.getElementById('ms-hint');
  const msStatus = document.getElementById('ms-status');

  const MS_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="10" r="2.2"/><path d="M5.2 18c.6-2.4 2-3.6 3.8-3.6s3.2 1.2 3.8 3.6"/><path d="M15.5 9.5h4M15.5 13h4"/></svg>';
  const OK_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 12.5 10 18 20 6"/></svg>';

  let session = null;
  let launched = false;

  function setStatus(text, cls) {
    statusLine.textContent = text || '';
    statusLine.className = 'status-line' + (cls ? ' ' + cls : '');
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

  let waveTimer = null;
  function wave() {
    if (!charEl) return;
    charEl.classList.remove('waving');
    void charEl.offsetWidth;
    charEl.classList.add('waving');
    clearTimeout(waveTimer);
    waveTimer = setTimeout(() => charEl.classList.remove('waving'), 2300);
  }

  function renderCharacter(idOrName) {
    const key = String(idOrName || '').trim() || 'MHF_Steve';
    if (!charEl) return;
    const img = new Image();
    img.onload = () => {
      charEl.style.setProperty('--skin-url', 'url("' + img.src + '")');
      wave();
    };
    img.onerror = () => { if (key !== 'MHF_Steve') renderCharacter('MHF_Steve'); };
    img.src = 'https://mc-heads.net/skin/' + encodeURIComponent(key);
  }

  setInterval(() => { if (charEl && !charEl.classList.contains('waving')) wave(); }, 15000);

  function applySession(s) {
    session = s;
    if (s) {
      charName.textContent = s.name;
      renderCharacter(s.uuid || s.name);
      msHint.textContent = 'Angemeldet als ' + s.name + ' \u2014 Microsoft-Konto aktiv.';
      msBtn.innerHTML = OK_ICON + ' ANGEMELDET \u2014 ABMELDEN';
    } else {
      charName.textContent = nameInput.value.trim() || 'Spieler';
      renderCharacter(nameInput.value.trim());
      msHint.textContent = 'Mit deinem echten Minecraft-Account \u2014 Skin, Name und Server-Access wie im Original.';
      msBtn.innerHTML = MS_ICON + ' Mit Microsoft anmelden';
    }
  }

  msBtn.addEventListener('click', async () => {
    if (session) {
      await window.admin.msLogout();
      applySession(null);
      setStatus('Abgemeldet.', 'ok');
      return;
    }
    msBtn.disabled = true;
    msStatus.hidden = false;
    msStatus.className = 'ms-status';
    msStatus.textContent = 'Verbinde mit Microsoft ...';
    try {
      const res = await window.admin.msLogin();
      if (res && res.ok) {
        msStatus.className = 'ms-status ok';
        msStatus.textContent = 'Angemeldet als ' + res.profile.name + '!';
        applySession(res.profile);
        setStatus('Microsoft-Konto verbunden. Bereit zum Spielen!', 'ok');
      } else if (res && res.setup) {
        msStatus.className = 'ms-status';
        msStatus.textContent = 'Einmaliges Setup n\u00f6tig: Erstelle die Datei ' + res.idPath
          + ' und f\u00fcge deine Microsoft-App-Client-ID ein (kostenlose Anleitung im Website-Support).';
        setStatus('Microsoft-Login: Setup n\u00f6tig.', 'err');
      } else {
        msStatus.className = 'ms-status';
        msStatus.textContent = (res && res.error) || 'Anmeldung fehlgeschlagen.';
        setStatus('Microsoft-Login fehlgeschlagen.', 'err');
      }
    } catch (err) {
      msStatus.className = 'ms-status';
      msStatus.textContent = (err && err.message) || String(err);
      setStatus('Microsoft-Login fehlgeschlagen.', 'err');
    }
    msBtn.disabled = false;
  });

  let nameDebounce = null;
  nameInput.addEventListener('input', () => {
    if (session) return;
    charName.textContent = nameInput.value.trim() || 'Spieler';
    clearTimeout(nameDebounce);
    nameDebounce = setTimeout(() => renderCharacter(nameInput.value.trim()), 700);
  });

  playBtn.addEventListener('click', async () => {
    if (launched) return;
    const mode = session ? 'msa' : 'offline';
    if (!session && nameInput.value.trim().length < 3) {
      setStatus('Bitte einen Spielernamen mit mindestens 3 Buchstaben eingeben.', 'err');
      nameInput.focus();
      return;
    }
    launched = true;
    playBtn.disabled = true;
    playBtn.textContent = 'STARTET ...';
    setProgress(0);
    setStatus('Verbinde mit Minecraft-Diensten ...');
    try {
      const res = await window.admin.launch(session ? null : nameInput.value.trim(), versionSelect.value, mode);
      if (res && res.ok) {
        setStatus('Minecraft startet \u2014 dieses Fenster kann offen bleiben.', 'ok');
      } else {
        setStatus((res && res.error) || 'Unbekannter Fehler.', 'err');
        playBtn.disabled = false;
        playBtn.textContent = 'SPIELEN';
        resetProgress();
      }
    } catch (err) {
      setStatus((err && err.message) || String(err), 'err');
      playBtn.disabled = false;
      playBtn.textContent = 'SPIELEN';
      resetProgress();
    }
    launched = false;
  });

  nameInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') playBtn.click();
  });

  window.admin.onLog((line) => {
    const text = String(line).replace(/^\[[^\]]+\]\s*/, '');
    if (/angemeldet|installiert|bereit|fertig|gestartet/i.test(line)) {
      setStatus(text, 'ok');
    } else if (/error|fehler|exception|failed/i.test(line)) {
      setStatus(text, 'err');
    } else if (/^(Verbinde|Lade|Tausche|Pr\u00fcfe|Starte)/.test(text)) {
      setStatus(text);
    }
  });

  window.admin.onProgress((p) => {
    if (p && typeof p.percent === 'number') {
      setProgress(p.percent);
      if (!statusLine.className.includes('err')) {
        setStatus('Lade Minecraft-Dateien ... ' + Math.round(p.percent) + '%');
      }
    }
  });

  window.admin.onExit((code) => {
    playBtn.disabled = false;
    playBtn.textContent = 'SPIELEN';
    resetProgress();
    if (code === 0) setStatus('Minecraft wurde geschlossen. Bis zum n\u00e4chsten Mal!', 'ok');
    else if (code !== -1) setStatus('Minecraft beendet (Code ' + code + ').', 'err');
  });

  /* ---------- Promo-Strip (echte Inhalte, rotierend) ---------- */  const BASE_URL = 'https://nevedone.github.io/zwischen-schule-liebe-gaming/adminclient/';
  const PROMOS = [
    { badge: 'STORE', text: '<b>55 Cosmetics</b> in 6 Kollektionen \u2014 Capes, Wings, Auren & mehr', url: BASE_URL + 'store.html' },
    { badge: 'COINS', text: '<b>Tagesbonus:</b> jeden Tag Coins verdienen \u2014 von 100 bis 500', url: BASE_URL + 'profile.html' },
    { badge: 'IM SPIEL', text: '<b>Rechts-Shift</b> \u2014 FPS, Koordinaten & Fullbright direkt im Spiel', url: BASE_URL + 'download.html' }
  ];
  const promoStrip = document.getElementById('promo-strip');
  const promoBadge = document.getElementById('promo-badge');
  const promoText = document.getElementById('promo-text');
  let promoIdx = 0;

  function showPromo(i) {
    promoText.style.opacity = '0';
    setTimeout(() => {
      promoBadge.textContent = PROMOS[i].badge;
      promoText.innerHTML = PROMOS[i].text;
      promoText.style.opacity = '1';
    }, 250);
  }
  showPromo(0);
  setInterval(() => { promoIdx = (promoIdx + 1) % PROMOS.length; showPromo(promoIdx); }, 6000);

  promoStrip.addEventListener('click', (e) => {
    e.preventDefault();
    window.admin.openUrl(PROMOS[promoIdx].url);
  });

  (async () => {
    renderCharacter('MHF_Steve');
    const s = await window.admin.getSession();
    if (s) applySession(s);
  })();
})();
