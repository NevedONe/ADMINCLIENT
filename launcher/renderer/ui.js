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
  const msBtn = $('ms-login');
  const msLabel = $('ms-label');
  const msStatus = $('ms-status');
  const underLaunch = $('under-launch');
  const promoStrip = $('promo-strip');
  const promoBadge = $('promo-badge');
  const promoText = $('promo-text');
  const updateBtn = $('update-btn');
  const updateDot = $('update-dot');
  const footVersion = $('foot-version');
  const footUpdate = $('foot-update');
  const updateModal = $('update-modal');
  const updateTitle = $('update-title');
  const updateProgressWrap = $('update-progress-wrap');
  const updateProgressFill = $('update-progress-fill');
  const updateProgressText = $('update-progress-text');
  const updateStatus = $('update-status');
  const updateLaterBtn = $('update-later');
  const updateNowBtn = $('update-now');

  const MOD_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 3 4 7.5v9L12 21l8-4.5v-9L12 3Z"/><path d="M4 7.5 12 12l8-4.5M12 12v9"/></svg>';

  /* ---------- Sprache (DE/EN) ---------- */
  let lang = 'de';
  try { lang = localStorage.getItem('ac_lang') === 'en' ? 'en' : 'de'; } catch (e) {}
  const I18N = {
    railPlay: { de: 'SPIELEN', en: 'PLAY' },
    railMods: { de: 'MODS', en: 'MODS' },
    railSkins: { de: 'SKINS', en: 'SKINS' },
    railCapes: { de: 'CAPES', en: 'CAPES' },
    playBtn: { de: 'SPIELEN', en: 'PLAY' },
    starting: { de: 'STARTET ...', en: 'STARTING ...' },
    charHint: { de: 'ziehen = drehen \u00b7 scrollen = zoomen', en: 'drag = rotate \u00b7 scroll = zoom' },
    namePlaceholder: { de: 'Spielername (f\u00fcr Offline)', en: 'Player name (for offline)' },
    msLabel: { de: 'MIT MICROSOFT ANMELDEN', en: 'SIGN IN WITH MICROSOFT' },
    bannerNew: { de: 'WAS IST NEU', en: "WHAT'S NEW" },
    bannerNewSub: { de: 'v1.3.11 \u2014 6 neue Capes aus dem Internet', en: 'v1.3.11 \u2014 6 new capes from the web' },
    bannerCoins: { de: 'COINS', en: 'COINS' },
    bannerCoinsSub: { de: 'Jeden Tag ein Bonus \u2014 ohne echtes Geld', en: 'Daily bonus \u2014 no real money' },
    bannerMs: { de: 'MICROSOFT-LOGIN', en: 'MICROSOFT LOGIN' },
    bannerMsSub: { de: 'Einmaliges Setup \u2014 Anleitung im Support', en: 'One-time setup \u2014 guide in Support' },
    skinAdd: { de: 'Skin hinzuf\u00fcgen (PNG)', en: 'Add skin (PNG)' },
    skinClear: { de: 'Aktiven Skin zur\u00fccksetzen', en: 'Reset active skin' },
    skinWeb: { de: 'Skin auf minecraft.net \u00e4ndern', en: 'Change skin on minecraft.net' },
    installedMods: { de: 'INSTALLIERTE MODS', en: 'INSTALLED MODS' },
    modsSearchPh: { de: 'Mods suchen \u2014 z. B. Sodium, JEI, MiniMap \u2026', en: 'Search mods \u2014 e.g. Sodium, JEI, MiniMap \u2026' },
    nameTooShort: { de: 'Bitte einen Spielernamen mit mindestens 3 Buchstaben eingeben.', en: 'Please enter a player name with at least 3 characters.' },
    connecting: { de: 'Verbinde mit Minecraft-Diensten ...', en: 'Connecting to Minecraft services ...' },
    gameStarting: { de: 'Minecraft startet \u2014 dieses Fenster kann offen bleiben.', en: 'Minecraft is starting \u2014 you can keep this window open.' },
    statLine: { de: 'starts', en: 'launches' },
    statLast: { de: 'zuletzt', en: 'last' }
  };
  function t(key, fallback) {
    const e = I18N[key];
    return e ? (e[lang] || e.de) : (fallback || key);
  }

  const langBtn = $('lang-btn');
  const langLabel = $('lang-label');
  const statLine = $('stat-line');

  function applyLang() {
    try { document.documentElement.lang = lang; } catch (e) {}
    const setSpan = (sel, txt) => {
      const el = document.querySelector(sel);
      if (el) { el.textContent = txt; }
    };
    setSpan('[data-view="play"] span', t('railPlay'));
    setSpan('[data-view="mods"] span', t('railMods'));
    setSpan('[data-view="skins"] span', t('railSkins'));
    setSpan('[data-view="capes"] span', t('railCapes'));
    playBtn.textContent = launched ? t('starting') : t('playBtn');
    const hint = document.querySelector('.char-hint');
    if (hint) { hint.textContent = t('charHint'); }
    nameInput.placeholder = t('namePlaceholder');
    if (msLabel && !session) { msLabel.textContent = t('msLabel'); }
    const cards = document.querySelectorAll('.banner-card');
    cards.forEach((card) => {
      const title = card.querySelector('.banner-title');
      const sub = card.querySelector('.banner-sub');
      if (!title || !sub) { return; }
      const key = (title.textContent || '').trim();
      if (key === 'WAS IST NEU' || key === "WHAT'S NEW") { title.textContent = t('bannerNew'); sub.textContent = t('bannerNewSub'); }
      if (key === 'COINS') { title.textContent = t('bannerCoins'); sub.textContent = t('bannerCoinsSub'); }
      if (key === 'MICROSOFT-LOGIN' || key === 'MICROSOFT LOGIN') { title.textContent = t('bannerMs'); sub.textContent = t('bannerMsSub'); }
    });
    const add = $('skin-add-btn');
    if (add) { add.childNodes[0].textContent = t('skinAdd') + ' '; }
    const clear = $('skin-clear-btn');
    if (clear) { clear.textContent = t('skinClear'); }
    const web = $('open-skins');
    if (web) { web.childNodes[0].textContent = t('skinWeb') + ' '; }
    const imh = document.querySelector('.mods-installed-head');
    if (imh) { imh.textContent = t('installedMods'); }
    const mSearch = $('mods-search');
    if (mSearch) { mSearch.placeholder = t('modsSearchPh'); }
    if (langLabel) { langLabel.textContent = lang.toUpperCase(); }
    renderStats();
  }

  if (langBtn) {
    langBtn.addEventListener('click', () => {
      lang = lang === 'de' ? 'en' : 'de';
      try { localStorage.setItem('ac_lang', lang); } catch (e) {}
      applyLang();
    });
  }

  /* ---------- Lokale Statistik (nur auf diesem PC) ---------- */
  function loadStats() {
    try { return JSON.parse(localStorage.getItem('ac_stats') || 'null') || { count: 0, last: null }; } catch (e) { return { count: 0, last: null }; }
  }
  function renderStats() {
    if (!statLine) { return; }
    const s = loadStats();
    if (!s.count) { statLine.textContent = ''; return; }
    let last = '';
    if (s.last) {
      const d = new Date(s.last);
      last = d.toLocaleDateString(lang === 'de' ? 'de-DE' : 'en-US');
    }
    statLine.textContent = s.count + ' ' + t('statLine') + (last ? ' \u00b7 ' + t('statLast') + ' ' + last : '');
  }
  function bumpStats(version) {
    const s = loadStats();
    s.count += 1;
    s.last = new Date().toISOString();
    s.byVersion = s.byVersion || {};
    s.byVersion[version] = (s.byVersion[version] || 0) + 1;
    try { localStorage.setItem('ac_stats', JSON.stringify(s)); } catch (e) {}
    renderStats();
  }

  const BASE_URL = 'https://nevedone.github.io/ADMINCLIENT/adminclient/';

  let session = null;
  let launched = false;
  let updateInfo = null;
  let updateBusy = false;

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

  /* ---------- Charakter (3D, drehbar) ---------- */
  const charCanvas = $('mc-canvas3d');
  let skinViewer = null;
  let currentSkinUrl = null;

  function initSkinViewer() {
    if (skinViewer || !charCanvas || typeof skinview3d === 'undefined') return false;
    try {
      skinViewer = new skinview3d.SkinViewer({
        canvas: charCanvas,
        width: 300,
        height: 420,
        renderPaused: false
      });
      skinViewer.background = null;
      skinViewer.zoom = 0.78;
      if (skinViewer.controls) {
        skinViewer.controls.enablePan = false;
        skinViewer.controls.enableZoom = true;
        skinViewer.controls.minDistance = 20;
        skinViewer.controls.maxDistance = 90;
      }
      return true;
    } catch (e) {
      skinViewer = null;
      return false;
    }
  }

  async function renderCharacter(idOrName) {
    let skinUrl = null;
    try { skinUrl = await window.admin.skinGet(); } catch (e) {}
    // Offline OHNE eigenen Skin: Steve zeigen, NICHT den Skin fremder Spieler
    // (mc-heads-by-name liefert sonst den Look von echten Accounts mit gleichem Namen)
    if (!skinUrl) {
      if (session) skinUrl = 'https://mc-heads.net/skin/' + encodeURIComponent(String(idOrName || 'MHF_Steve'));
      else skinUrl = 'https://mc-heads.net/skin/MHF_Steve';
    }
    const key = String(idOrName || '').trim() || 'MHF_Steve';
    currentSkinUrl = skinUrl;

    if (initSkinViewer()) {
      charEl.hidden = true;
      charCanvas.style.display = 'block';
      try { await skinViewer.loadSkin(skinUrl); } catch (e) {
        if (skinUrl !== 'https://mc-heads.net/skin/MHF_Steve') return renderCharacter('MHF_Steve');
      }
      return;
    }

    // Fallback: 2D-Figur, falls WebGL/3D nicht verfuegbar
    if (charEl) charEl.hidden = false;
    if (charCanvas) charCanvas.style.display = 'none';
    if (!charEl) return;
    charEl.style.setProperty('--skin-url', 'url("' + skinUrl + '")');
    const probe = new Image();
    probe.src = skinUrl;
  }

  /* ---------- Skin-Bibliothek (NoRisk-Style: Kacheln links, 3D rechts) ---------- */
  const skinsGrid = $('skins-grid');
  const skinsCanvas = $('skins-canvas3d');
  let skinsViewer = null;

  function initSkinsViewer() {
    if (skinsViewer || !skinsCanvas || typeof skinview3d === 'undefined') return false;
    try {
      skinsViewer = new skinview3d.SkinViewer({
        canvas: skinsCanvas,
        width: 360,
        height: 560,
        renderPaused: false
      });
      skinsViewer.background = null;
      skinsViewer.zoom = 0.85;
      if (skinsViewer.controls) {
        skinsViewer.controls.enablePan = false;
        skinsViewer.controls.enableZoom = true;
        skinsViewer.controls.minDistance = 20;
        skinsViewer.controls.maxDistance = 90;
      }
      return true;
    } catch (e) {
      skinsViewer = null;
      return false;
    }
  }

  async function activeSkinUrl() {
    try {
      const u = await window.admin.skinGet();
      if (u) return u;
    } catch (e) {}
    // Offline OHNE eigenen Skin: Steve statt Skin fremder Spieler zeigen
    return 'https://mc-heads.net/skin/MHF_Steve';
  }

  async function refreshSkinsStage() {
    if (!skinsCanvas) return;
    const url = await activeSkinUrl();
    if (initSkinsViewer()) {
      skinsCanvas.style.display = 'block';
      try { await skinsViewer.loadSkin(url); } catch (e) {}
    }
  }

  function drawSkinPreview(canvas, thumbUrl) {
    const img = new Image();
    img.onload = () => {
      try {
        const c = canvas.getContext('2d');
        c.imageSmoothingEnabled = false;
        c.clearRect(0, 0, canvas.width, canvas.height);
        const s = canvas.width / 16;
        // Front-Ansicht aus dem 64x64-Skin: Kopf, Koerper, Arme, Beine
        c.drawImage(img, 8, 8, 8, 8, 4 * s, 0, 8 * s, 8 * s);
        c.drawImage(img, 20, 20, 8, 12, 4 * s, 8 * s, 8 * s, 12 * s);
        c.drawImage(img, 44, 20, 4, 12, 0, 8 * s, 4 * s, 12 * s);
        c.drawImage(img, 36, 52, 4, 12, 12 * s, 8 * s, 4 * s, 12 * s);
        c.drawImage(img, 4, 20, 4, 12, 4 * s, 20 * s, 4 * s, 12 * s);
        c.drawImage(img, 20, 52, 4, 12, 8 * s, 20 * s, 4 * s, 12 * s);
      } catch (e) {}
    };
    img.src = thumbUrl;
  }

  async function refreshSkinsAll() {
    await renderSkinsLibrary();
    await refreshSkinsStage();
  }

  async function renderSkinsLibrary() {
    if (!skinsGrid) return;
    let skins = [];
    try {
      const res = await window.admin.skinsList();
      skins = (res && res.skins) || [];
    } catch (e) {}
    skinsGrid.innerHTML = '';
    if (!skins.length) {
      const empty = document.createElement('div');
      empty.className = 'skins-empty';
      empty.textContent = 'Noch keine Skins \u2014 f\u00fcge oben eine PNG-Skin-Datei hinzu.';
      skinsGrid.appendChild(empty);
      return;
    }
    for (const sk of skins) {
      const card = document.createElement('div');
      card.className = 'skin-card' + (sk.active ? ' active' : '');
      const cv = document.createElement('canvas');
      cv.width = 64;
      cv.height = 128;
      const label = document.createElement('span');
      label.className = 'skin-card-name';
      label.textContent = sk.name;
      const del = document.createElement('button');
      del.className = 'skin-card-del';
      del.type = 'button';
      del.title = 'Skin l\u00f6schen';
      del.setAttribute('aria-label', 'Skin ' + sk.name + ' l\u00f6schen');
      del.textContent = '\u00d7';
      del.addEventListener('click', async (ev) => {
        ev.stopPropagation();
        try { await window.admin.skinsDelete(sk.name); } catch (e) {}
        await refreshSkinsAll();
        renderCharacter(currentSkinKey());
      });
      card.appendChild(cv);
      card.appendChild(label);
      card.appendChild(del);
      card.addEventListener('click', async () => {
        if (sk.active) return;
        try {
          const r = await window.admin.skinsSelect(sk.name);
          if (r && r.ok) setSkinNote('Skin "' + sk.name + '" ist jetzt aktiv \u2014 auch im Spiel.', 'skin-note ok');
        } catch (e) {}
        await refreshSkinsAll();
        renderCharacter(currentSkinKey());
      });
      skinsGrid.appendChild(card);
      if (sk.thumb) drawSkinPreview(cv, sk.thumb);
    }
  }

  /* ---------- Cape-Bibliothek (eigene Capes, kostenlos, aktivierbar) ---------- */
  const capesGrid = $('capes-grid');
  const capePreview = $('cape-preview');
  const capePreviewLabel = $('cape-preview-label');

  function drawCapePreview(canvas, thumbUrl) {
    const img = new Image();
    img.onload = () => {
      try {
        const c = canvas.getContext('2d');
        c.imageSmoothingEnabled = false;
        c.clearRect(0, 0, canvas.width, canvas.height);
        // Cape-Front aus der 64x32-Textur: (1,1) 10x16 — gross skaliert
        c.drawImage(img, 1, 1, 10, 16, 10, 20, 100, 160);
      } catch (e) {}
    };
    img.src = thumbUrl;
  }

  async function renderCapesLibrary() {
    if (!capesGrid) return;
    let capes = [];
    try {
      const res = await window.admin.capesList();
      capes = (res && res.capes) || [];
    } catch (e) {}
    capesGrid.innerHTML = '';
    if (!capes.length) {
      const empty = document.createElement('div');
      empty.className = 'skins-empty';
      empty.textContent = 'Capes konnten nicht geladen werden \u2014 starte den Launcher neu (oder aktualisiere auf die neueste Version).';
      capesGrid.appendChild(empty);
      if (capePreviewLabel) capePreviewLabel.textContent = 'CAPE-AUSWAHL NICHT VERFUEGBAR';
      return;
    }
    let activeThumb = null;
    for (const cp of capes) {
      const card = document.createElement('div');
      card.className = 'skin-card cape-card' + (cp.active ? ' active' : '');
      const cv = document.createElement('canvas');
      cv.width = 40;
      cv.height = 80;
      const label = document.createElement('span');
      label.className = 'skin-card-name';
      label.textContent = cp.name;
      card.appendChild(cv);
      card.appendChild(label);
      card.addEventListener('click', async () => {
        if (cp.active) return;
        try {
          const r = await window.admin.capesSelect(cp.name);
          if (r && r.ok) setCapeNote('Cape "' + cp.name + '" aktiv \u2014 beim n\u00e4chsten Spielstart am R\u00fccken.');
        } catch (e) {}
        await renderCapesLibrary();
      });
      capesGrid.appendChild(card);
      if (cp.thumb) {
        drawCapePreview(cv, cp.thumb);
        if (cp.active) activeThumb = cp;
      }
    }
    if (capePreview && capePreviewLabel) {
      if (activeThumb) {
        drawCapePreview(capePreview, activeThumb.thumb);
        capePreviewLabel.textContent = 'AKTIV: ' + activeThumb.name.toUpperCase();
      } else {
        const c = capePreview.getContext('2d');
        c.clearRect(0, 0, capePreview.width, capePreview.height);
        capePreviewLabel.textContent = 'KEIN CAPE AKTIV';
      }
    }
  }

  function setCapeNote(text, cls) {
    const note = $('cape-note');
    if (!note) return;
    note.hidden = false;
    note.textContent = text;
    note.className = cls || 'skin-note ok';
  }

  $('cape-clear-btn').addEventListener('click', async () => {
    try {
      await window.admin.capesClear();
      setCapeNote('Cape entfernt \u2014 wieder ohne Cape unterwegs.');
    } catch (err) {
      setCapeNote((err && err.message) || String(err), 'skin-note err');
    }
    await renderCapesLibrary();
  });

  function applySession(s) {
    session = s;
    if (s) {
      charName.textContent = s.name;
      renderCharacter(s.uuid || s.name);
      msLabel.textContent = 'ANGEMELDET \u2014 ' + String(s.name || '').toUpperCase();
      msBtn.classList.add('online');
      msBtn.title = 'Microsoft-Konto abmelden';
    } else {
      charName.textContent = nameInput.value.trim() || 'Spieler';
      renderCharacter(nameInput.value.trim());
      msLabel.textContent = 'MIT MICROSOFT ANMELDEN';
      msBtn.classList.remove('online');
      msBtn.title = 'Mit Microsoft-Konto anmelden';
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
          + ' und f\u00fcge deine Microsoft-App-Client-ID ein (kostenlose Anleitung im Support).';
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
    try { localStorage.setItem('ac_pref_version', versionSelect.value); } catch (e) {}
    updateUnderLaunch();
    runModsSearch();
  });
  try {
    const pref = localStorage.getItem('ac_pref_version');
    if (pref) {
      for (const opt of versionSelect.options) {
        if (opt.value === pref) { versionSelect.value = pref; break; }
      }
    }
  } catch (e) {}
  updateUnderLaunch();

  /* ---------- Starten ---------- */
  playBtn.addEventListener('click', async () => {
    if (launched) return;
    const mode = session ? 'msa' : 'offline';
    if (!session && nameInput.value.trim().length < 3) {
      setStatus(t('nameTooShort'), 'err');
      nameInput.focus();
      return;
    }
    launched = true;
    playBtn.disabled = true;
    playBtn.textContent = t('starting');
    setProgress(0);
    setStatus(t('connecting'));
    try {
      const res = await window.admin.launch(session ? null : nameInput.value.trim(), versionSelect.value, mode);
      if (res && res.ok) {
        setStatus(t('gameStarting'), 'ok');
        bumpStats(versionSelect.value);
      } else {
        setStatus((res && res.error) || 'Unbekannter Fehler.', 'err');
        playBtn.disabled = false;
        playBtn.textContent = t('playBtn');
        resetProgress();
      }
    } catch (err) {
      setStatus((err && err.message) || String(err), 'err');
      playBtn.disabled = false;
      playBtn.textContent = t('playBtn');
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
      if (btn.dataset.view === 'skins') {
        refreshSkinsAll();
      }
      if (btn.dataset.view === 'capes') {
        renderCapesLibrary();
      }
    });
  });

  /* ---------- Seiten-Buttons (Topbar, Skins, Capes, News-Karten) ---------- */
  $('support-btn').addEventListener('click', () => window.admin.openUrl(BASE_URL + 'support.html'));
  $('open-skins').addEventListener('click', () => window.admin.openUrl('https://www.minecraft.net/de-de/profile'));

  function currentSkinKey() {
    return session ? (session.uuid || session.name) : nameInput.value.trim();
  }

  function setSkinNote(text, cls) {
    const note = $('skin-note');
    if (!note) return;
    note.hidden = false;
    note.textContent = text;
    note.className = cls || 'skin-note';
  }

  $('skin-add-btn').addEventListener('click', async () => {
    try {
      const res = await window.admin.skinsAdd();
      if (res && res.ok) {
        try { await window.admin.skinsSelect(res.name); } catch (e) {}
        setSkinNote('Skin "' + res.name + '" hinzugef\u00fcgt und aktiviert \u2014 auch im Spiel sichtbar.', 'skin-note ok');
        setStatus('Skin hinzugef\u00fcgt: ' + res.name, 'ok');
        await refreshSkinsAll();
        renderCharacter(currentSkinKey());
      } else if (res && !res.canceled) {
        setSkinNote((res && res.error) || 'Skin konnte nicht hinzugef\u00fcgt werden.', 'skin-note err');
      }
    } catch (err) {
      setSkinNote((err && err.message) || String(err), 'skin-note err');
    }
  });

  $('skin-clear-btn').addEventListener('click', async () => {
    try {
      await window.admin.skinClear();
      setSkinNote('Aktiver Skin entfernt \u2014 zur\u00fcck zum Standard-Look.');
      await refreshSkinsAll();
      renderCharacter(currentSkinKey());
    } catch (err) {
      setSkinNote((err && err.message) || String(err), 'skin-note err');
    }
  });
  $('open-capes-store').addEventListener('click', () => window.admin.openUrl(BASE_URL + 'store.html'));
  $('app-close').addEventListener('click', () => window.admin.appQuit());

  document.querySelectorAll('.banner-card[data-open]').forEach((card) => {
    card.addEventListener('click', (e) => {
      e.preventDefault();
      window.admin.openUrl(BASE_URL + card.dataset.open);
    });
  });

  /* ---------- Promo-Karte (rotierend) ---------- */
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

  /* ---------- Auto-Update ---------- */
  function setUpdateProgress(p) {
    updateProgressWrap.hidden = false;
    updateProgressWrap.classList.add('show');
    const pct = Math.max(0, Math.min(100, Math.round(p)));
    updateProgressFill.style.width = pct + '%';
    updateProgressText.textContent = pct + '%';
  }

  function showUpdateModal() {
    if (!updateInfo) return;
    updateTitle.textContent = 'Update auf v' + updateInfo.version + ' verf\u00fcgbar';
    updateStatus.hidden = true;
    updateStatus.className = 'modal-status';
    updateStatus.textContent = '';
    updateProgressWrap.hidden = true;
    updateProgressWrap.classList.remove('show');
    updateProgressFill.style.width = '0%';
    updateProgressText.textContent = '0%';
    updateNowBtn.disabled = false;
    updateNowBtn.textContent = 'Jetzt updaten';
    updateModal.hidden = false;
  }

  function hideUpdateModal() {
    updateModal.hidden = true;
  }

  window.admin.onUpdateProgress((p) => {
    if (p && typeof p.percent === 'number') setUpdateProgress(p.percent);
  });

  async function runUpdateCheck(showNothingFound) {
    if (updateBusy) return;
    updateBusy = true;
    try {
      const res = await window.admin.updateCheck();
      if (res && res.ok) {
        if (res.update) {
          updateInfo = { version: res.version, exeUrl: res.exeUrl };
          updateDot.hidden = false;
          footUpdate.hidden = false;
          showUpdateModal();
        } else {
          updateInfo = null;
          updateDot.hidden = true;
          footUpdate.hidden = true;
          if (showNothingFound) setStatus('Du bist auf der neuesten Launcher-Version.', 'ok');
        }
      } else if (showNothingFound) {
        setStatus('Update-Check fehlgeschlagen: ' + ((res && res.error) || 'unbekannt'), 'err');
      }
    } catch (err) {
      if (showNothingFound) setStatus('Update-Check fehlgeschlagen: ' + ((err && err.message) || String(err)), 'err');
    }
    updateBusy = false;
  }

  updateBtn.addEventListener('click', () => runUpdateCheck(true));

  footUpdate.addEventListener('click', () => {
    if (updateInfo) showUpdateModal();
    else runUpdateCheck(true);
  });

  updateLaterBtn.addEventListener('click', hideUpdateModal);

  updateNowBtn.addEventListener('click', async () => {
    if (!updateInfo || updateNowBtn.disabled) return;
    updateNowBtn.disabled = true;
    updateLaterBtn.disabled = true;
    updateNowBtn.textContent = 'L\u00e4dt herunter ...';
    updateStatus.hidden = true;
    updateStatus.className = 'modal-status';
    setUpdateProgress(0);
    try {
      const res = await window.admin.updateDownload(updateInfo.exeUrl);
      if (res && res.ok) {
        updateNowBtn.textContent = 'Installation startet ...';
        updateStatus.hidden = false;
        updateStatus.textContent = 'Update bereit \u2014 der Launcher tauscht sich aus und startet neu.';
        await window.admin.updateApply();
      } else {
        updateStatus.hidden = false;
        updateStatus.className = 'modal-status err';
        updateStatus.textContent = (res && res.error) || 'Download fehlgeschlagen.';
        updateNowBtn.disabled = false;
        updateNowBtn.textContent = 'Erneut versuchen';
      }
    } catch (err) {
      updateStatus.hidden = false;
      updateStatus.className = 'modal-status err';
      updateStatus.textContent = (err && err.message) || String(err);
      updateNowBtn.disabled = false;
      updateNowBtn.textContent = 'Erneut versuchen';
    }
    updateLaterBtn.disabled = false;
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
  applyLang();
  (async () => {
    renderCharacter('MHF_Steve');
    try {
      const v = await window.admin.appVersion();
      if (v) footVersion.textContent = 'v' + v;
    } catch (err) { /* Fallback: statischer Text im HTML */ }
    try {
      const src = await window.admin.modsSources();
      cfKeyAvailable = !!(src && src.curseforge);
      cfKeyPath = src && src.keyPath ? src.keyPath : null;
    } catch (err) { /* Modrinth bleibt Standard */ }
    refreshInstalled();
    runUpdateCheck(false);
    const s = await window.admin.getSession();
    if (s) applySession(s);
  })();
})();

/* ---------- Weihnachts-Schneefall ---------- */
(function () {
  const canvas = document.getElementById('snow-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext ? canvas.getContext('2d') : null;
  if (!ctx) return;
  let flakes = [];
  let W = 0;
  let H = 0;
  function resize() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  function spawn() {
    return {
      x: Math.random() * W,
      y: Math.random() * H,
      r: 1 + Math.random() * 2.6,
      speed: 0.4 + Math.random() * 1.2,
      drift: Math.random() * 0.6 - 0.3,
      phase: Math.random() * Math.PI * 2,
      opacity: 0.35 + Math.random() * 0.5
    };
  }
  resize();
  const count = Math.min(90, Math.max(40, Math.floor(window.innerWidth / 16)));
  for (let i = 0; i < count; i++) flakes.push(spawn());
  window.addEventListener('resize', resize);
  let frame = 0;
  (function tick() {
    frame++;
    ctx.clearRect(0, 0, W, H);
    for (const f of flakes) {
      f.y += f.speed;
      f.x += f.drift + Math.sin((frame / 60) + f.phase) * 0.3;
      if (f.y > H + 4) { f.y = -4; f.x = Math.random() * W; }
      if (f.x > W + 4) f.x = -4;
      if (f.x < -4) f.x = W + 4;
      ctx.globalAlpha = f.opacity;
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    requestAnimationFrame(tick);
  })();
})();
