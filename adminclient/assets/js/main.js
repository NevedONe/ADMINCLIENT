/* ============================================================
   ADMINCLIENT — Core interactions
   ============================================================ */

(function () {
  "use strict";

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

  /* ---------- Persistent demo store ---------- */
  const DB = {
    get user() { try { return JSON.parse(localStorage.getItem("ac_user")); } catch { return null; } },
    set user(v) { v ? localStorage.setItem("ac_user", JSON.stringify(v)) : localStorage.removeItem("ac_user"); },
    get coins() { return parseInt(localStorage.getItem("ac_coins") || "12500", 10); },
    set coins(v) { localStorage.setItem("ac_coins", String(v)); },
    get owned() { try { return JSON.parse(localStorage.getItem("ac_owned")) || ["cape-admin-order", "aura-crimson", "part-crimsonsparks", "title-admin"]; } catch { return []; } },
    set owned(v) { localStorage.setItem("ac_owned", JSON.stringify(v)); },
    get equipped() { try { return JSON.parse(localStorage.getItem("ac_equipped")) || { capes: "cape-admin-order", auras: "aura-crimson", titles: "title-admin" }; } catch { return {}; } },
    set equipped(v) { localStorage.setItem("ac_equipped", JSON.stringify(v)); },
    get daily() { try { return JSON.parse(localStorage.getItem("ac_daily")); } catch { return null; } },
    set daily(v) { v ? localStorage.setItem("ac_daily", JSON.stringify(v)) : localStorage.removeItem("ac_daily"); }
  };

  /* ---------- Daily coins bonus (no real money) ---------- */
  function acDayKey(offsetDays = 0) {
    const d = new Date();
    d.setDate(d.getDate() + offsetDays);
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }
  function dailyRewardFor(streak) {
    return Math.min(100 + (streak - 1) * 50, 500);
  }
  function acDailyInfo() {
    const d = DB.daily;
    if (d && d.last === acDayKey(0)) {
      return { claimable: false, streak: d.streak, next: dailyRewardFor(d.streak + 1) };
    }
    const streak = d && d.last === acDayKey(-1) ? d.streak + 1 : 1;
    return { claimable: true, streak, next: dailyRewardFor(streak) };
  }
  function acDisplayStreak() {
    const d = DB.daily;
    if (!d) return 0;
    return (d.last === acDayKey(0) || d.last === acDayKey(-1)) ? d.streak : 0;
  }
  function acClaimDaily() {
    const info = acDailyInfo();
    if (!info.claimable) return null;
    DB.daily = { last: acDayKey(0), streak: info.streak };
    DB.coins += info.next;
    return info;
  }

  /* ---------- Icons ---------- */
  const ICONS = {
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="M4 12.5 L10 18 L20 6"/></svg>',
    coin: acCoinIcon(20),
    info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 8h.01M12 11v5"/></svg>',
    spark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2 L14 9 L21 12 L14 15 L12 22 L10 15 L3 12 L10 9 Z"/></svg>'
  };

  function toast(msg, icon = "check") {
    let wrap = $(".toast-wrap");
    if (!wrap) { wrap = document.createElement("div"); wrap.className = "toast-wrap"; document.body.appendChild(wrap); }
    const el = document.createElement("div");
    el.className = "toast";
    el.innerHTML = ICONS[icon] + "<span>" + msg + "</span>";
    wrap.appendChild(el);
    setTimeout(() => { el.classList.add("hide"); setTimeout(() => el.remove(), 420); }, 3200);
  }

  /* ---------- Header / Footer ---------- */
  function navLinks() {
    const page = (location.pathname.split("/").pop() || "index.html").replace(".html", "");
    const links = [
      ["index", "Home"], ["store", "Store"], ["features", "Features"],
      ["updates", "Updates"], ["download", "Download"], ["faq", "FAQ"], ["support", "Support"]
    ];
    return links.map(([id, label]) =>
      `<a href="${id}.html" class="${page === id ? "active" : ""}">${label}</a>`).join("");
  }

  function renderChrome() {
    const header = $("#site-header");
    if (header) {
      const user = DB.user;
      header.innerHTML = `
        <div class="header-inner">
          <a href="index.html" class="brand" aria-label="ADMINCLIENT home">
            <img class="brand-mark" src="assets/img/logo-mark.svg" alt="ADMINCLIENT Logo" width="38" height="38">
            <span class="brand-name">ADMIN<b>CLIENT</b></span>
          </a>
          <button class="nav-toggle" aria-label="Menü öffnen"><span></span></button>
          <nav class="main-nav" aria-label="Hauptnavigation">${navLinks()}</nav>
          <div class="header-actions">
            <span class="coin-pill" title="Dein Coin-Guthaben">${ICONS.coin}${DB.coins.toLocaleString("en-US")}</span>
            <a class="avatar-btn" href="profile.html" aria-label="Profil">
              <img src="assets/img/logo-mark.svg" alt="">
            </a>
            <a class="btn btn-primary btn-sm" href="download.html">Download</a>
          </div>
        </div>`;
      const toggle = $(".nav-toggle", header);
      const nav = $(".main-nav", header);
      toggle.addEventListener("click", () => {
        const open = nav.classList.toggle("open");
        toggle.setAttribute("aria-expanded", open);
      });
      const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 12);
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();
    }

    const footer = $("#site-footer");
    if (footer) {
      footer.innerHTML = `
        <div class="container">
          <div class="footer-grid">
            <div class="footer-brand">
              <a href="index.html" class="brand">
                <img class="brand-mark" src="assets/img/logo-mark.svg" alt="" width="34" height="34">
                <span class="brand-name">ADMIN<b>CLIENT</b></span>
              </a>
              <p>More than a Client. A whole new experience. Der Premium-Minecraft-Client für Spieler, die mehr wollen.</p>
              <p class="footer-slogan">Play Different.</p>
            </div>
            <div class="footer-col">
              <h4>Product</h4>
              <a href="features.html">Client Features</a>
              <a href="store.html">Cosmetics Store</a>
              <a href="download.html">Download</a>
              <a href="updates.html">Changelog</a>
            </div>
            <div class="footer-col">
              <h4>Account</h4>
              <a href="profile.html">Mein Profil</a>
              <a href="profile.html">Inventar</a>
              <a href="profile.html">Coins verdienen</a>
            </div>
            <div class="footer-col">
              <h4>Support</h4>
              <a href="faq.html">FAQ</a>
              <a href="support.html">Support-Center</a>
              <a href="support.html">Status</a>
            </div>
          </div>
          <div class="footer-bottom">
            <span>© ${new Date().getFullYear()} ADMINCLIENT. Alle Rechte vorbehalten.</span>
            <div class="legal">
              <a href="faq.html">Nutzungsbedingungen</a>
              <a href="faq.html">Datenschutz</a>
              <a href="support.html">Kontakt</a>
            </div>
          </div>
        </div>`;
    }
  }

  /* ---------- Scroll reveal ---------- */
  function initReveal() {
    const els = $$(".reveal");
    if (!els.length) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); } });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    els.forEach((el) => io.observe(el));
  }

  /* ---------- Hero particles ---------- */
  function initParticles() {
    const canvas = $("#particle-canvas");
    if (!canvas || !canvas.getContext) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let w, h, particles = [];
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function resize() {
      w = canvas.width = canvas.offsetWidth * devicePixelRatio;
      h = canvas.height = canvas.offsetHeight * devicePixelRatio;
    }
    function spawn(n) {
      particles = Array.from({ length: n }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: (Math.random() * 1.8 + 0.6) * devicePixelRatio,
        vy: -(Math.random() * 0.25 + 0.08) * devicePixelRatio,
        vx: (Math.random() - 0.5) * 0.14 * devicePixelRatio,
        a: Math.random() * 0.5 + 0.15,
        tw: Math.random() * Math.PI * 2
      }));
    }
    function frame() {
      ctx.clearRect(0, 0, w, h);
      for (const p of particles) {
        p.x += p.vx; p.y += p.vy; p.tw += 0.02;
        if (p.y < -10) { p.y = h + 10; p.x = Math.random() * w; }
        if (p.x < -10) p.x = w + 10;
        if (p.x > w + 10) p.x = -10;
        const alpha = p.a * (0.6 + 0.4 * Math.sin(p.tw));
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(229, 9, 36, ${alpha})`;
        ctx.shadowColor = "rgba(229,9,36,.8)";
        ctx.shadowBlur = p.r * 4;
        ctx.fill();
      }
      requestAnimationFrame(frame);
    }
    resize();
    spawn(window.innerWidth < 700 ? 34 : 70);
    window.addEventListener("resize", () => { resize(); });
    if (!reduce) frame(); else { ctx.clearRect(0, 0, w, h); }
  }

  /* ---------- Hero mod mockup toggles ---------- */
  function initHeroMockup() {
    $$(".hero-mods .switch").forEach((sw) => {
      sw.addEventListener("click", () => {
        sw.classList.toggle("on");
        sw.closest(".mod-tile")?.classList.toggle("enabled");
      });
    });
  }

  /* ---------- Client preview tabs ---------- */
  function initClientPreview() {
    const stage = $(".client-stage");
    if (!stage) return;
    $$(".client-tab", stage).forEach((tab) => {
      tab.addEventListener("click", () => {
        $$(".client-tab", stage).forEach((t) => t.classList.remove("active"));
        $$(".client-view", stage).forEach((v) => v.classList.remove("active"));
        tab.classList.add("active");
        const view = $(".client-view[data-view='" + tab.dataset.view + "']", stage);
        if (view) view.classList.add("active");
      });
    });
    $$(".client-panel .switch", stage).forEach((sw) => {
      sw.addEventListener("click", () => {
        sw.classList.toggle("on");
        sw.closest(".mod-row")?.classList.toggle("enabled");
        const view = sw.closest(".client-view");
        const head = view?.querySelector("h4");
        if (head && head.textContent.includes("aktiv")) {
          const rows = [...view.querySelectorAll(".mod-row")];
          const on = rows.filter((r) => r.querySelector(".switch.on")).length;
          head.textContent = `Mods — ${on} von ${rows.length} aktiv`;
        }
      });
    });
    const bars = $$(".client-view.active .bar i, .client-panel .bar i", stage);
    setTimeout(() => bars.forEach((b) => { b.style.width = b.dataset.w || "70%"; }), 300);

    if (window.matchMedia("(pointer: fine)").matches) {
      const wrap = stage.parentElement;
      wrap.addEventListener("mousemove", (e) => {
        const r = wrap.getBoundingClientRect();
        const rx = ((e.clientY - r.top) / r.height - 0.5) * -4;
        const ry = ((e.clientX - r.left) / r.width - 0.5) * 5;
        stage.style.transform = `perspective(1200px) rotateX(${rx}deg) rotateY(${ry}deg)`;
      });
      wrap.addEventListener("mouseleave", () => { stage.style.transform = "perspective(1200px)"; });
    }
  }

  /* ---------- Launcher version tabs ---------- */
  function initLauncherTabs() {
    $$(".version-tabs").forEach((tabs) => {
      $$("button", tabs).forEach((btn) => {
        btn.addEventListener("click", () => {
          $$("button", tabs).forEach((b) => b.classList.remove("active"));
          btn.classList.add("active");
          const scope = tabs.closest(".launcher-panel") || document;
          $$(".version-grid", scope).forEach((g) => {
            g.classList.toggle("active", g.dataset.tab === btn.dataset.tab);
          });
        });
      });
    });
  }

  /* ---------- Store ---------- */
  const fmt = (n) => n.toLocaleString("en-US");
  let tryOnId = null;

  function productCard(item, extra = "") {
    const owned = DB.owned.includes(item.id);
    return `
      <article class="product-card reveal" data-id="${item.id}">
        <div class="product-preview" data-action="try" data-id="${item.id}" role="button" tabindex="0" aria-label="${item.name} anprobieren">
          ${acRarityTag(item)}
          <span class="coll-tag">${AC_COLLECTIONS[item.coll].name}</span>
          ${acCosmeticSVG(item)}
        </div>
        <div class="product-info">
          <h3>${item.name}</h3>
          <span class="cat">${acCategoryName(item.cat)}</span>
          <div class="product-foot">
            <span class="price">${acCoinIcon()}${fmt(item.price)}</span>
            ${owned
              ? `<button class="btn btn-ghost btn-sm" data-action="equip" data-id="${item.id}">Equip</button>`
              : `<button class="btn btn-ghost btn-sm" data-action="try" data-id="${item.id}">Anprobe</button><button class="btn btn-primary btn-sm" data-action="buy" data-id="${item.id}">Kaufen</button>`}
          </div>
        </div>${extra}
      </article>`;
  }

  function initStore() {
    const grid = $("#store-grid");
    if (!grid) return;

    const state = { cats: new Set(), rarities: new Set(), colls: new Set(), q: "", sort: "featured" };

    function apply() {
      let items = AC_COSMETICS.filter((it) =>
        (!state.cats.size || state.cats.has(it.cat)) &&
        (!state.rarities.size || state.rarities.has(it.rarity)) &&
        (!state.colls.size || state.colls.has(it.coll)) &&
        (!state.q || (it.name + " " + acCategoryName(it.cat) + " " + AC_COLLECTIONS[it.coll].name).toLowerCase().includes(state.q))
      );
      if (state.sort === "price-asc") items.sort((a, b) => a.price - b.price);
      if (state.sort === "price-desc") items.sort((a, b) => b.price - a.price);
      if (state.sort === "name") items.sort((a, b) => a.name.localeCompare(b.name));

      $("#store-count").innerHTML = `<b>${items.length}</b> Cosmetics`;
      grid.innerHTML = items.length
        ? items.map((it) => productCard(it)).join("")
        : `<div class="glass" style="grid-column:1/-1;padding:50px;text-align:center;color:var(--muted)">Kein Cosmetic gefunden. Passe deine Filter an.</div>`;
      initReveal();
    }

    $$("#store-filters .filter-option input").forEach((inp) => {
      inp.addEventListener("change", () => {
        const set = { cat: state.cats, rarity: state.rarities, coll: state.colls }[inp.dataset.type];
        inp.checked ? set.add(inp.value) : set.delete(inp.value);
        apply();
      });
    });
    $("#store-search-input")?.addEventListener("input", (e) => { state.q = e.target.value.trim().toLowerCase(); apply(); });
    $("#store-sort")?.addEventListener("change", (e) => { state.sort = e.target.value; apply(); });
    $("#clear-filters")?.addEventListener("click", () => {
      $$("#store-filters .filter-option input").forEach((i) => { i.checked = false; });
      state.cats.clear(); state.rarities.clear(); state.colls.clear(); state.q = "";
      if ($("#store-search-input")) $("#store-search-input").value = "";
      apply();
    });

    $("#clear-tryon")?.addEventListener("click", () => {
      tryOnId = null;
      renderCharacterPreview();
    });

    grid.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-action]");
      if (!btn) return;
      const item = AC_COSMETICS.find((i) => i.id === btn.dataset.id);
      if (!item) return;
      if (btn.dataset.action === "buy") {
        if (DB.coins < item.price) { toast("Nicht genug Coins für " + item.name, "info"); return; }
        DB.coins -= item.price;
        DB.owned = [...DB.owned, item.id];
        updateCoins();
        toast(item.name + " gekauft! −" + fmt(item.price) + " Coins", "coin");
        apply(); renderCharacterPreview();
      } else if (btn.dataset.action === "equip") {
        const eq = DB.equipped;
        eq[item.cat] = eq[item.cat] === item.id ? undefined : item.id;
        DB.equipped = eq;
        if (eq[item.cat] === item.id && tryOnId === item.id) tryOnId = null;
        toast(item.name + (eq[item.cat] ? " ausgerüstet" : " abgelegt"), "spark");
        renderCharacterPreview();
      } else if (btn.dataset.action === "try") {
        tryOnId = tryOnId === item.id ? null : item.id;
        renderCharacterPreview();
      }
    });

    apply();
  }

  function updateCoins() {
    $$(".coin-pill").forEach((p) => { p.innerHTML = ICONS.coin + DB.coins.toLocaleString("en-US"); });
    const dash = $("#dash-coins");
    if (dash) dash.textContent = fmt(DB.coins);
  }

  /* ---------- Daily bonus card (dashboard) ---------- */
  function renderDailyBonus() {
    const card = $("#daily-bonus-card");
    if (!card) return;
    const info = acDailyInfo();
    const streakStat = $("#dash-streak");
    if (streakStat) streakStat.textContent = acDisplayStreak();

    const ladder = [1, 2, 3, 4].map((n) => fmt(dailyRewardFor(n))).join(" \u00b7 ") + " \u2026 " + fmt(500);
    card.innerHTML = `
      <h4 style="font-size:12px;letter-spacing:.24em;text-transform:uppercase;color:var(--muted-2);margin-bottom:16px">Tagesbonus</h4>
      <div style="display:flex;align-items:baseline;gap:12px">
        <b style="font-size:36px;font-family:var(--font-display);color:var(--red-bright)">+${fmt(info.next)}</b>
        <span style="color:var(--muted)">Coins ${info.claimable ? "jetzt holen" : "morgen"}</span>
      </div>
      <p style="color:var(--muted);font-size:14px;margin:12px 0 18px">Jeden Tag in Folge gibt es mehr: ${ladder} Coins pro Tag. Ein Tag Pause setzt den Streak zur\u00fcck auf Tag 1.</p>
      <button class="btn ${info.claimable ? "btn-primary" : "btn-ghost"} btn-sm btn-block" id="daily-claim" ${info.claimable ? "" : "disabled"}>${info.claimable ? "Bonus abholen (Tag " + info.streak + ")" : "Heute geholt \u2014 komm morgen wieder"}</button>
      <p style="color:var(--muted-2);font-size:12px;margin-top:14px">Kein echtes Geld \u2014 Coins verdienst du nur mit deiner Streak. Demo: Sie liegen lokal in deinem Browser. Im Launcher wird der Bonus sp\u00e4ter automatisch beim Joinen vergeben.</p>`;

    $("#daily-claim")?.addEventListener("click", () => {
      const res = acClaimDaily();
      if (!res) return;
      updateCoins();
      toast("+" + fmt(res.next) + " Coins \u2014 Tagesbonus Tag " + res.streak + "!", "coin");
      renderDailyBonus();
    });
  }

  /* ---------- Character preview (store) ---------- */
  window.__acSkinError = function (img) {
    if (!img.dataset.tried) {
      img.dataset.tried = "1";
      img.src = img.dataset.fb;
      return;
    }
    const stage = img.closest(".skin-stage");
    if (stage && window.acCharacterSVG) {
      const items = window.__acSkinItems || { behind: null, front: [] };
      stage.outerHTML = window.acCharacterSVG(items.behind, items.front);
    }
  };

  function renderCharacterPreview() {
    const stage = $("#character-preview");
    if (!stage) return;
    const eq = DB.equipped;
    const behindCats = ["capes", "animated-capes", "wings", "auras"];
    let behind = null, front = [];
    behindCats.forEach((c) => { if (eq[c]) behind = AC_COSMETICS.find((i) => i.id === eq[c]) || behind; });
    ["hats", "particles", "nametags", "titles", "effects", "auras"].forEach((c) => {
      if (eq[c]) { const it = AC_COSMETICS.find((i) => i.id === eq[c]); if (it) front.push(it); }
    });

    const user = DB.user;
    const tryIt = tryOnId ? AC_COSMETICS.find((i) => i.id === tryOnId) : null;
    if (tryIt) {
      if (behindCats.includes(tryIt.cat)) behind = tryIt;
      else if (!front.some((i) => i.id === tryIt.id)) front.push(tryIt);
    }
    if (user && user.type === "minecraft") {
      window.__acSkinItems = { behind, front };
      stage.innerHTML = acSkinStageHTML(user.name, behind, front);
    } else {
      stage.innerHTML = acCharacterSVG(behind, front);
    }

    const label = $("#character-preview-label");
    if (label) {
      if (tryIt) {
        label.innerHTML = `<b>Anprobe:</b> ${tryIt.name} — gefällt dir? Kaufen & Equip, um sie dauerhaft anzuziehen.`;
      } else {
        const parts = Object.values(eq).filter(Boolean).map((id) => (AC_COSMETICS.find((i) => i.id === id) || {}).name).filter(Boolean);
        label.textContent = parts.length ? parts.join(" · ") : "Keine Cosmetics ausgerüstet – probiere etwas an!";
      }
    }
    const clearBtn = $("#clear-tryon");
    if (clearBtn) clearBtn.style.display = tryIt ? "" : "none";
  }

  /* ---------- Teaser grids (index) ---------- */
  function initTeasers() {
    const teaser = $("#teaser-products");
    if (teaser) {
      const picks = ["hats-golden-crown", "wings-phoenix", "acape-pulse", "title-admin", "fx-voidrift", "aura-goldenhalo", "cape-voidweaver"];
      teaser.innerHTML = picks.map((id) => productCard(AC_COSMETICS.find((i) => i.id === id))).join("");
      teaser.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-action]");
        if (btn) location.href = "store.html";
      });
      initReveal();
    }
    const collGrid = $("#collection-grid");
    if (collGrid) {
      const counts = {};
      AC_COSMETICS.forEach((i) => { counts[i.coll] = (counts[i.coll] || 0) + 1; });
      collGrid.innerHTML = Object.entries(AC_COLLECTIONS).map(([id, c]) => {
        const picks = AC_COSMETICS.filter((i) => i.coll === id).slice(0, 3);
        return `
        <a class="collection-card reveal" href="store.html?collection=${id}" style="--coll-bg:${c.bg};--coll-glow:${c.glow}">
          <span class="coll-count">${counts[id] || 0} ITEMS</span>
          <div class="coll-preview">${picks.map((p) => acCosmeticSVG(p)).join("")}</div>
          <div><h3>${c.name}</h3><p>Exklusive Cosmetics der ${c.name.split(" ")[0]}-Kollektion.</p></div>
        </a>`;
      }).join("");
      initReveal();
    }
  }

  /* ---------- Auth (demo) ---------- */
  function initAuth() {
    const form = $("#auth-form");
    if (!form) return;
    const err = $("#auth-error");

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const mode = $("#auth-mode").value;
      const name = $("#auth-username").value.trim();

      const created = new Date().toLocaleDateString("de-DE", { day: "2-digit", month: "long", year: "numeric" });

      if (mode === "minecraft") {
        if (!/^[A-Za-z0-9_]{3,16}$/.test(name)) return showError("Kein gültiger Minecraft-Name (3–16 Zeichen: Buchstaben, Zahlen, Unterstrich).");
        DB.user = {
          name, type: "minecraft", email: "",
          uid: "MC-" + Math.random().toString(36).slice(2, 8).toUpperCase(),
          created
        };
        toast("Skin geladen! Willkommen, " + name + "!", "spark");
        renderDashboard();
        return;
      }

      const email = $("#auth-email").value.trim();
      const pass = $("#auth-password").value;

      if (name.length < 3) return showError("Benutzername muss mindestens 3 Zeichen lang sein.");
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return showError("Bitte gib eine gültige E-Mail-Adresse ein.");
      if (pass.length < 6) return showError("Passwort muss mindestens 6 Zeichen lang sein.");

      DB.user = {
        name, email,
        uid: "AC-" + Math.random().toString(36).slice(2, 8).toUpperCase(),
        created
      };
      toast(mode === "register" ? "Account erstellt. Willkommen bei ADMINCLIENT, " + name + "!" : "Willkommen zurück, " + name + "!");
      renderDashboard();
    });

    $$(".auth-tab").forEach((t) => t.addEventListener("click", () => {
      $$(".auth-tab").forEach((x) => x.classList.remove("active"));
      t.classList.add("active");
      $("#auth-mode").value = t.dataset.mode;
      const mc = t.dataset.mode === "minecraft";
      const fields = $("#auth-standard-fields");
      if (fields) fields.style.display = mc ? "none" : "";
      const hint = $("#auth-mc-hint");
      if (hint) hint.style.display = mc ? "" : "none";
      $("#auth-submit").textContent = mc ? "Mit Minecraft anmelden" : t.dataset.mode === "register" ? "Account erstellen" : "Einloggen";
      err.classList.remove("show");
    }));

    function showError(msg) { err.textContent = msg; err.classList.add("show"); }
  }

  function initLogout() {
    $("#logout-btn")?.addEventListener("click", () => {
      DB.user = null;
      toast("Ausgeloggt. Bis bald!", "info");
      renderDashboard();
    });
  }

  /* ---------- Dashboard ---------- */
  function renderDashboard() {
    const auth = $("#auth-section");
    const dash = $("#dashboard-section");
    if (!auth || !dash) return;
    const user = DB.user;

    if (!user) { auth.style.display = ""; dash.style.display = "none"; return; }
    auth.style.display = "none"; dash.style.display = "";

    $("#dash-username").textContent = user.name;
    $("#dash-uid").textContent = "UID: " + user.uid + " · Mitglied seit " + user.created;
    const av = $("#dash-avatar");
    if (user.type === "minecraft") {
      av.innerHTML = `<img src="https://mc-heads.net/avatar/${encodeURIComponent(user.name)}" alt="" style="width:74%;height:74%;image-rendering:pixelated" onerror="this.remove()">`;
    } else {
      av.textContent = user.name.charAt(0).toUpperCase();
    }
    $("#dash-email").textContent = user.email || "Minecraft-Account (Demo-Anmeldung)";
    updateCoins();
    renderDailyBonus();

    const owned = DB.owned.map((id) => AC_COSMETICS.find((i) => i.id === id)).filter(Boolean);
    $("#dash-owned-count").textContent = owned.length;
    $("#dash-rarity").textContent = owned.some((i) => i.rarity === "mythic") ? "Mythic" : owned.some((i) => i.rarity === "legendary") ? "Legendary" : "Epic";

    const eq = DB.equipped;
    const slotOrder = ["hats", "capes", "wings", "auras", "particles", "nametags", "titles"];
    $("#dash-equipped").innerHTML = slotOrder.map((cat) => {
      const it = eq[cat] ? AC_COSMETICS.find((i) => i.id === eq[cat]) : null;
      return it
        ? `<div class="equipped-slot">${acCosmeticSVG(it, { uid: "eq" + it.id })}<b>${it.name}</b><span>${acCategoryName(it.cat)}</span></div>`
        : `<div class="equipped-slot empty">${acCategoryName(cat)}<br>leer</div>`;
    }).join("");

    const inv = $("#dash-inventory");
    inv.innerHTML = owned.length
      ? owned.map((it) => productCard(it)).join("")
      : `<div class="glass" style="grid-column:1/-1;padding:40px;text-align:center;color:var(--muted)">Dein Inventar ist leer. Besuche den <a href="store.html" style="color:var(--red-bright)">Cosmetics Store</a>.</div>`;

    inv.onclick = (e) => {
      const btn = e.target.closest("[data-action]");
      if (!btn) return;
      const it = AC_COSMETICS.find((i) => i.id === btn.dataset.id);
      if (!it) return;
      const eqc = DB.equipped;
      eqc[it.cat] = eqc[it.cat] === it.id ? undefined : it.id;
      DB.equipped = eqc;
      toast(it.name + (eqc[it.cat] ? " ausgerüstet" : " abgelegt"), "spark");
      renderDashboard();
    };
    initReveal();
  }

  /* ---------- FAQ ---------- */
  function initFaq() {
    $$(".faq-item").forEach((item) => {
      const q = $(".faq-q", item), a = $(".faq-a", item);
      q.addEventListener("click", () => {
        const open = item.classList.toggle("open");
        q.setAttribute("aria-expanded", open);
        a.style.maxHeight = open ? a.scrollHeight + "px" : "0";
        $$(".faq-item").forEach((other) => {
          if (other !== item && other.classList.contains("open")) {
            other.classList.remove("open");
            $(".faq-a", other).style.maxHeight = "0";
            $(".faq-q", other).setAttribute("aria-expanded", "false");
          }
        });
      });
    });
  }

  /* ---------- Support / forms ---------- */
  function initForms() {
    $$("form[data-demo]").forEach((form) => {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const req = $$("[required]", form).every((f) => f.value.trim());
        if (!req) { toast("Bitte fülle alle Pflichtfelder aus.", "info"); return; }
        form.reset();
        toast("Nachricht gesendet. Unser Team antwortet in der Regel innerhalb von 24 Stunden.", "check");
      });
    });
    $$("[data-toast]").forEach((btn) => {
      btn.addEventListener("click", () => toast(btn.dataset.toast, btn.dataset.icon || "check"));
    });
  }

  /* ---------- Store deep link (?collection=) ---------- */
  function initDeepLink() {
    const q = new URLSearchParams(location.search);
    const coll = q.get("collection");
    const cat = q.get("category");
    if (!coll && !cat) return;
    requestAnimationFrame(() => {
      if (coll) { const i = $(`input[data-type="coll"][value="${coll}"]`); if (i) { i.checked = true; i.dispatchEvent(new Event("change")); } }
      if (cat) { const i = $(`input[data-type="cat"][value="${cat}"]`); if (i) { i.checked = true; i.dispatchEvent(new Event("change")); } }
    });
  }

  /* ---------- Boot ---------- */
  let booted = false;
  const boot = () => {
    if (booted) return;
    booted = true;
    renderChrome();
    initReveal();
    initParticles();
    initHeroMockup();
    initClientPreview();
    initLauncherTabs();
    initStore();
    initTeasers();
    renderCharacterPreview();
    initAuth();
    initLogout();
    renderDashboard();
    renderDailyBonus();
    initFaq();
    initForms();
    initDeepLink();
    updateCoins();
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
