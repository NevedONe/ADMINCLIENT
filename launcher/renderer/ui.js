(function () {
  const $ = (id) => document.getElementById(id);
  const playBtn = $('play');
  const nameInput = $('playername');
  const versionSelect = $('mcversion');
  const statusLine = $('status-line');
  const progressWrap = $('progress-wrap');
  const progressFill = $('progress-fill');
  const progressText = $('progress-text');
  const charEl = $('mc-char');
  const charName = $('char-name');
  const charSub = $('char-sub');
  const msBtn = $('ms-login');
  const msLabel = $('ms-label');
  const msHint = $('ms-hint');
  const msStatus = $('ms-status');
  const accountChip = $('account-chip');
  const accountName = $('account-name');
  const underLaunch = $('under-launch');
  const promoStrip = $('promo-strip');
  const promoBadge = $('promo-badge');
  const promoText = $('promo-text');

  const MS_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="10" r="2.2"/><path d="M5.2 18c.6-2.4 2-3.6 3.8-3.6s3.2 1.2 3.8 3.6"/><path d="M15.5 9.5h4M15.5 13h4"/></svg>';
  const OK_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 12.5 10 18 20 6"/></svg>';
  const MOD_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 3 4 7.5v9L12 21l8-4.5v-9L12 3Z"/><path d="M4 7.5 12 12l8-4.5M12 12v9"/></svg>';

  let session = null;
  let launched = false;

  function esc(s) {
    return String(s || '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  function fmtCount(n) {
    if (n >= 1000000) return (n / 1000000).toFixed(1).replace('.0', '') + 'M';
    if (n >= 1000) return (n / 1000).toFixed(n >= 100000 ? 0 : 1).replace('.0', '') + 'K';
    return String(n);
  }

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

  /* ---------- Charakter ---------- */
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
      charSub.textContent = 'Microsoft-Konto verbunden';
      renderCharacter(s.uuid || s.name);
      msLabel.textContent = 'Angemeldet \u2014 abmelden';
      msHint.hidden = false;
      msHint.textContent = 'Du spielst mit deinem echten Minecraft-Account (' + s.name + ').';
      accountChip.classList.add('online');
      accountName.textContent = s.name;
    } else {
      charName.textContent = nameInput.value.trim() || 'Spieler';
      charSub.textContent = 'Offline-Profil \u00b7 Name eingeben oder Microsoft nutzen';
      renderCharacter(nameInput.value.trim());
      msLabel.textContent = 'Mit Microsoft anmelden';
      msHint.hidden = true;
      accountChip.classList.remove('online');
      accountName.textContent = 'Offline';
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

  /* ---------- Version ---------- */
  function updateUnderLaunch() {
    underLaunch.textContent = 'MINECRAFT ' + versionSelect.value.toUpperCase() + ' \u00b7 FABRIC 0.20.1';
  }
  versionSelect.addEventListener('change', () => {
    updateUnderLaunch();
    runModsSearch();
  });
  updateUnderLaunch();

  /* ---------- Starten ---------- */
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

  /* ---------- Tabs ---------- */
  document.querySelectorAll('.rail-btn[data-view]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.rail-btn[data-view]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      document.querySelectorAll('.view').forEach((v) => v.classList.remove('active'));
      const view = $('view-' + btn.dataset.view);
      if (view) view.classList.add('active');
      if (btn.dataset.view === 'mods') {
        runModsSearch();
        refreshInstalled();
      }
    });
  });

  /* ---------- News-Karten ---------- */
  const BASE_URL = 'https://nevedone.github.io/zwischen-schule-liebe-gaming/adminclient/';
  document.querySelectorAll('.news-card[data-open]').forEach((card) => {
    card.addEventListener('click', (e) => {
      e.preventDefault();
      window.admin.openUrl(BASE_URL + card.dataset.open);
    });
  });
  $('rail-support').addEventListener('click', () => window.admin.openUrl(BASE_URL + 'support.html'));

  /* ---------- Promo-Karte (echte Inhalte, rotierend) ---------- */
  const PROMOS = [
    { badge: 'MODS', text: '<b>Mods direkt im Launcher</b> \u2014 im MODS-Tab suchen und mit einem Klick installieren', url: null },
    { badge: 'COINS', text: '<b>Tagesbonus:</b> jeden Tag Coins verdienen \u2014 von 100 bis 500', url: BASE_URL + 'profile.html' },
    { badge: 'IM SPIEL', text: '<b>Rechts-Shift</b> \u2014 FPS, Koordinaten & Fullbright direkt im Spiel', url: BASE_URL + 'download.html' }
  ];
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
    const url = PROMOS[promoIdx].url;
    if (url) window.admin.openUrl(url);
    else document.querySelector('.rail-btn[data-view="mods"]').click();
  });

  /* ---------- Mods-Browser ---------- */
  const modsSearchInput = $('mods-search');
  const modsSourceSelect = $('mods-source');
  const modsNote = $('mods-note');
  const modsResults = $('mods-results');
  const modsInstalledList = $('mods-installed-list');
  let modsDebounce = null;
  let modsBusy = false;
  let cfKeyAvailable = false;
  let cfKeyPath = null;

  function modItemHTML(item) {
    const icon = item.icon
      ? '<img src="' + esc(item.icon) + '" alt="" onerror="this.remove()">'
      : MOD_ICON;
    return `<div class="mod-item" data-id="${esc(item.id)}" data-source="${esc(item.source)}">
      <span class="mod-ico">${icon}</span>
      <div class="mod-info"><b>${esc(item.name)}</b><span>${esc(item.description)}</span></div>
      <span class="mod-meta">${fmtCount(item.downloads || 0)} DLs</span>
      <button class="mod-btn" data-action="install" type="button">Installieren</button>
    </div>`;
  }

  function installedItemHTML(m) {
    if (m.bundled) {
      return `<div class="mod-item bundled">
        <span class="mod-ico">${MOD_ICON}</span>
        <div class="mod-info"><b>${esc(m.file)}</b><span>ADMINCLIENT-Mod \u2014 wird vom Launcher immer aktuell gehalten</span></div>
        <button class="mod-btn done" type="button" disabled>Aktiv</button>
      </div>`;
    }
    return `<div class="mod-item" data-file="${esc(m.file)}">
      <span class="mod-ico">${MOD_ICON}</span>
      <div class="mod-info"><b>${esc(m.file)}</b><span>Installiert \u00b7 ${(m.size / 1048576).toFixed(1)} MB</span></div>
      <button class="mod-btn ghost" data-action="remove" type="button">Entfernen</button>
    </div>`;
  }

  function cfKeyNote() {
    modsNote.className = 'mods-note err';
    modsNote.innerHTML = 'CurseForge braucht einmalig einen API-Key: Lege deine Key-Datei unter <b>' + esc(cfKeyPath || '%appdata%\\.adminclient\\curseforge-api-key.txt') + '</b> ab (Anleitung im Support). Bis dahin funktioniert Modrinth sofort.';
  }

  async function runModsSearch() {
    if (modsBusy) return;
    const query = modsSearchInput.value.trim();
    const source = modsSourceSelect.value;
    modsBusy = true;
    modsNote.hidden = false;
    modsResults.innerHTML = '<div class="mods-empty">Suche ...</div>';
    if (source === 'curseforge' && !cfKeyAvailable) {
      cfKeyNote();
      modsBusy = false;
      modsResults.innerHTML = '<div class="mods-empty">Wechsle auf \u201eModrinth\u201c oder hinterlege einen CurseForge-API-Key.</div>';
      return;
    }
    modsNote.className = 'mods-note';
    modsNote.textContent = 'Suche ' + (query ? '\u201e' + query + '\u201c' : 'beliebte Mods') + ' f\u00fcr Minecraft ' + versionSelect.value + ' ...';
    try {
      const res = await window.admin.modsSearch(source, query, versionSelect.value);
      if (res && res.ok) {
        modsNote.textContent = (res.items.length ? res.items.length : 'Keine') + ' Mods f\u00fcr Minecraft ' + res.version + ' gefunden \u2014 Quelle: ' + (source === 'curseforge' ? 'CurseForge' : 'Modrinth') + '.';
        modsResults.innerHTML = res.items.length
          ? res.items.map(modItemHTML).join('')
          : '<div class="mods-empty">Nichts gefunden. Anderen Suchbegriff probieren.</div>';
      } else {
        if (res && res.code === 'CF_NO_KEY') cfKeyNote();
        else {
          modsNote.className = 'mods-note err';
          if (res && res.code === 'CF_KEY_INVALID') modsNote.textContent = 'Der CurseForge-API-Key wurde abgelehnt. Pr\u00fcfe die Datei curseforge-api-key.txt.';
          else modsNote.textContent = (res && res.error) || 'Suche fehlgeschlagen.';
        }
        modsResults.innerHTML = '<div class="mods-empty">Suche fehlgeschlagen.</div>';
      }
    } catch (err) {
      modsNote.className = 'mods-note err';
      modsNote.textContent = (err && err.message) || String(err);
      modsResults.innerHTML = '<div class="mods-empty">Suche fehlgeschlagen.</div>';
    }
    modsBusy = false;
  }

  async function refreshInstalled() {
    try {
      const res = await window.admin.modsInstalled();
      const items = (res && res.items) || [];
      modsInstalledList.innerHTML = items.length
        ? items.map(installedItemHTML).join('')
        : '<div class="mods-empty">Noch keine Extra-Mods installiert.</div>';
    } catch (err) {
      modsInstalledList.innerHTML = '<div class="mods-empty">Installierte Mods konnten nicht geladen werden.</div>';
    }
  }

  modsSearchInput.addEventListener('input', () => {
    clearTimeout(modsDebounce);
    modsDebounce = setTimeout(runModsSearch, 450);
  });
  modsSourceSelect.addEventListener('change', runModsSearch);

  modsResults.addEventListener('click', async (e) => {
    const btn = e.target.closest('[data-action="install"]');
    if (!btn) return;
    const row = btn.closest('.mod-item');
    btn.disabled = true;
    btn.textContent = 'L\u00e4dt ...';
    try {
      const res = await window.admin.modsInstall(row.dataset.source, row.dataset.id, versionSelect.value);
      if (res && res.ok) {
        btn.textContent = 'Installiert \u2713';
        btn.classList.add('done');
        setStatus('Mod installiert \u2014 beim n\u00e4chsten Spielstart aktiv.', 'ok');
        refreshInstalled();
      } else {
        btn.disabled = false;
        btn.textContent = 'Installieren';
        setStatus('Mod-Fehler: ' + ((res && res.error) || 'unbekannt'), 'err');
      }
    } catch (err) {
      btn.disabled = false;
      btn.textContent = 'Installieren';
      setStatus('Mod-Fehler: ' + ((err && err.message) || String(err)), 'err');
    }
  });

  modsInstalledList.addEventListener('click', async (e) => {
    const btn = e.target.closest('[data-action="remove"]');
    if (!btn) return;
    const row = btn.closest('.mod-item');
    btn.disabled = true;
    const res = await window.admin.modsRemove(row.dataset.file);
    if (res && res.ok) setStatus('Mod entfernt.', 'ok');
    else setStatus('Konnte die Mod nicht entfernen.', 'err');
    refreshInstalled();
  });

  /* ---------- Boot ---------- */
  (async () => {
    renderCharacter('MHF_Steve');
    try {
      const src = await window.admin.modsSources();
      cfKeyAvailable = !!(src && src.curseforge);
      cfKeyPath = src && src.keyPath ? src.keyPath : null;
    } catch (err) { /* Modrinth bleibt Standard */ }
    refreshInstalled();
    const s = await window.admin.getSession();
    if (s) applySession(s);
  })();
})();
