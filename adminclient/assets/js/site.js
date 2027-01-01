(function () {
  "use strict";

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const page = location.pathname.split("/").pop() || "index.html";
  const storedLanguage = localStorage.getItem("xperia-lang");
  const currentLanguage = storedLanguage === "de" || storedLanguage === "en" ? storedLanguage : navigator.language.toLowerCase().startsWith("de") ? "de" : "en";
  const originalTitle = document.title;
  const originalDescription = $("meta[name='description']")?.content || "";

  const translations = {
    "Home": "Start",
    "Features": "Funktionen",
    "Showcase": "Galerie",
    "Pricing": "Preise",
    "Download": "Download",
    "Download Launcher": "Launcher herunterladen",
    "Support": "Support",
    "Get help with Xperia Client.": "Hilfe zu Xperia Client erhalten.",
    "How can we": "Wie können wir",
    "help?": "helfen?",
    "Write a ticket, and our support will reply by email.": "Schreib ein Ticket, und unser Support antwortet per E-Mail.",
    "Support ticket": "Support-Ticket",
    "Tickets are stored on the support server.": "Tickets werden auf dem Support-Server gespeichert.",
    "Name": "Name",
    "Your name": "Dein Name",
    "Message": "Nachricht",
    "Describe your issue...": "Beschreibe dein Problem...",
    "Send ticket": "Ticket senden",
    "Sending ticket…": "Ticket wird gesendet…",
    "Ticket was created. We will reply by email.": "Ticket wurde erstellt. Wir melden uns per E-Mail.",
    "Ticket could not be sent. Please try again later.": "Ticket konnte nicht gesendet werden. Bitte versuche es später erneut.",
    "Login": "Anmelden",
    "Open menu": "Menü öffnen",
    "Close menu": "Menü schließen",
    "Language": "Sprache",
    "Trailer": "Trailer",
    "Watch trailer": "Trailer ansehen",
    "Close trailer": "Trailer schließen",
    "Pause": "Pause",
    "Play": "Abspielen",
    "Main navigation": "Hauptnavigation",
    "Xperia Client home": "Xperia Client Startseite",
    "Product": "Produkt",
    "Account": "Konto",
    "Source Code": "Quellcode",
    "GitHub Issues": "GitHub Issues",
    "Privacy Policy": "Datenschutz",
    "Terms of Service": "Nutzungsbedingungen",
    "Contact": "Kontakt",
    "Register": "Registrieren",
    "Your Minecraft, elevated. Log in to sync your config, access premium modules and continue where you left off.": "Dein Minecraft, aufgewertet. Melde dich an, um deine Konfiguration zu synchronisieren, Premium-Module zu nutzen und dort weiterzumachen, wo du aufgehört hast.",
    "Play Different.": "Anders spielen.",
    "Not affiliated with Mojang or Microsoft.": "Nicht mit Mojang oder Microsoft verbunden.",
    "Privacy Policy is not available yet.": "Die Datenschutzerklärung ist noch nicht verfügbar.",
    "Terms of Service are not available yet.": "Die Nutzungsbedingungen sind noch nicht verfügbar.",
    "Xperia Client – Features": "Xperia Client – Funktionen",
    "Discover Xperia Client features for Minecraft 26.2 and 26.3: performance, custom HUDs and waypoints.": "Entdecke Xperia-Client-Funktionen für Minecraft 26.2 und 26.3: Performance, individuelle HUDs und Waypoints.",
    "Meet": "Entdecke",
    "A clearer Minecraft experience with performance tools, custom HUDs and waypoints.": "Ein klareres Minecraft-Erlebnis mit Performance-Tools, individuellen HUDs und Waypoints.",
    "Explore features": "Funktionen entdecken",
    "Everything about the client.": "Alles über den Client.",
    "Performance, HUD and waypoints in one place.": "Performance, HUD und Waypoints an einem Ort.",
    "v1.2.7 now available": "v1.2.7 jetzt verfügbar",
    "Latest": "Neueste",
    "Windows": "Windows",
    "2x FPS Boost": "2x FPS-Boost",
    "Optimized rendering engine": "Optimierte Rendering-Engine",
    "Safe & Open": "Sicher & offen",
    "Scanned daily · No ads": "Täglich geprüft · Keine Werbung",
    "Works with Vanilla": "Funktioniert mit Vanilla",
    "26.2 – 26.3 supported": "26.2 – 26.3 unterstützt",
    "Planned": "Geplant",
    "26.2 and 26.3": "26.2 und 26.3",
    "Showcase – Xperia Client": "Galerie – Xperia Client",
    "Explore real in-game screenshots captured with Xperia Client.": "Entdecke echte In-Game-Screenshots mit Xperia Client.",
    "Showcase gallery": "Showcase-Galerie",
    "See": "Sieh",
    "in Action": "in Aktion",
    "Explore real in-game screenshots captured with Xperia Client. From lush forests to busy villages — every frame, enhanced.": "Entdecke echte In-Game-Screenshots mit Xperia Client. Von üppigen Wäldern bis zu belebten Dörfern – jedes Bild verbessert.",
    "Downloads": "Downloads",
    "Rating": "Bewertung",
    "Minecraft": "Minecraft",
    "Rate Xperia Client": "Xperia Client bewerten",
    "Submit rating": "Bewertung senden",
    "Thanks for your rating!": "Danke für deine Bewertung!",
    "Select a rating": "Bitte wähle eine Bewertung.",
    "Stats are unavailable right now.": "Statistiken sind derzeit nicht verfügbar.",
    "Ratings": "Bewertungen",
    "Rating could not be sent. Please try again later.": "Bewertung konnte nicht gesendet werden. Bitte versuche es später erneut.",
    "FPS Boost": "FPS-Boost",
    "All": "Alle",
    "Forest": "Wald",
    "Village": "Dorf",
    "Night": "Nacht",
    "Builds": "Builds",
    "UI": "UI",
    "Emerald Forest": "Smaragdwald",
    "Sunset Village": "Sonnenuntergangs-Dorf",
    "Twilight Grove": "Dämmerungshain",
    "Village Overview": "Dorfübersicht",
    "Midnight Village": "Mitternachtsdorf",
    "Clean Interface": "Cleanes Interface",
    "No screenshots found.": "Keine Screenshots gefunden.",
    "Load More Screenshots": "Weitere Screenshots laden",
    "More screenshots are coming soon.": "Weitere Screenshots folgen bald.",
    "Filter screenshots": "Screenshots filtern",
    "Search screenshots...": "Screenshots suchen...",
    "Search screenshots": "Screenshots suchen",
    "Emerald Forest screenshot": "Screenshot Smaragdwald",
    "Sunset Village screenshot": "Screenshot Sonnenuntergangs-Dorf",
    "Twilight Grove screenshot": "Screenshot Dämmerungshain",
    "Village Overview screenshot": "Screenshot Dorfübersicht",
    "Midnight Village screenshot": "Screenshot Mitternachtsdorf",
    "Clean Interface screenshot": "Screenshot Cleanes Interface",
    "Pricing – Xperia Client": "Preise – Xperia Client",
    "Choose the Xperia Client plan that fits your game. Start free or upgrade to Premium.": "Wähle den Xperia-Client-Tarif, der zu deinem Spiel passt. Starte kostenlos oder upgrade zu Premium.",
    "Pricing plans": "Preistarife",
    "Choose Your": "Wähle dein",
    "Power Level": "Power-Level",
    "Unlock the full potential of your game. Start free, upgrade anytime, and play your way — no limits.": "Nutze das volle Potenzial deines Spiels. Starte kostenlos, upgrade jederzeit und spiele nach deinem Stil – ohne Limits.",
    "Lifetime": "Dauerhaft",
    "Monthly": "Monatlich",
    "Best value": "Bestes Angebot",
    "Free": "Kostenlos",
    "Perfect for getting started": "Perfekt für den Einstieg",
    "forever": "für immer",
    "Core Client & UI": "Core-Client & UI",
    "Performance Boost": "Performance-Boost",
    "Essential Modules (10+)": "Essenzielle Module (10+)",
    "Customizable HUD": "Anpassbares HUD",
    "Auto-Updater": "Auto-Updater",
    "1 Device": "1 Gerät",
    "Premium Modules": "Premium-Module",
    "Early Access Builds": "Early-Access-Builds",
    "No credit card required": "Keine Kreditkarte erforderlich",
    "Most Popular": "Am beliebtesten",
    "Premium": "Premium",
    "Everything you need to dominate": "Alles, was du zum Dominieren brauchst",
    "one-time": "einmalig",
    "Everything in Free": "Alles aus Kostenlos",
    "All Premium Modules (150+)": "Alle Premium-Module (150+)",
    "Advanced Combat & Aim Assist": "Erweiterter Kampf & Aim Assist",
    "FPS Boost + Optimization": "FPS-Boost + Optimierung",
    "Exclusive Client Themes": "Exklusive Client-Themes",
    "Custom Client Themes": "Eigene Client-Themes",
    "Priority Support": "Priorisierter Support",
    "Early Access & Beta Builds": "Early Access & Beta-Builds",
    "Up to 3 Devices": "Bis zu 3 Geräte",
    "Profile Cloud Sync": "Profil-Cloud-Sync",
    "Upgrade to Premium": "Auf Premium upgraden",
    "Secure checkout coming soon": "Sicherer Checkout folgt bald",
    "Instant Delivery": "Sofortige Lieferung",
    "Get access in minutes": "Zugang in wenigen Minuten",
    "30-Day Guarantee": "30-Tage-Garantie",
    "Regular Updates": "Regelmäßige Updates",
    "Always improving": "Immer besser",
    "Compare Plans": "Tarife vergleichen",
    "Essential Modules": "Essenzielle Module",
    "All Modules (150+)": "Alle Module (150+)",
    "Advanced Combat Features": "Erweiterte Kampffunktionen",
    "Exclusive Cosmetics & Capes": "Exklusive Cosmetics & Capes",
    "Cloud Profile Sync": "Cloud-Profil-Sync",
    "Number of Devices": "Anzahl der Geräte",
    "Monthly billing is not available yet.": "Monatliche Abrechnung ist noch nicht verfügbar.",
    "Premium checkout is not connected yet.": "Der Premium-Checkout ist noch nicht angeschlossen.",
    "Login – Xperia Client": "Anmelden – Xperia Client",
    "Continue with Microsoft or Discord.": "Mit Microsoft oder Discord fortfahren.",
    "New here? Sign in with a provider to create your account.": "Neu hier? Melde dich mit einem Anbieter an, um dein Konto zu erstellen.",
    "Secure OAuth login with encrypted session cookies.": "Sicherer OAuth-Login mit verschlüsselten Session-Cookies.",
    "Login is not configured yet.": "Login ist noch nicht konfiguriert.",
    "Login failed. Please try again.": "Login fehlgeschlagen. Bitte versuche es erneut.",
    "Logout": "Abmelden",
    "Log in to your Xperia Client account.": "Melde dich bei deinem Xperia-Client-Konto an.",
    "Minecraft Client": "Minecraft-Client",
    "Welcome back to": "Willkommen zurück bei",
    "Your Minecraft, elevated. Log in to sync your config, access premium modules, manage licenses and continue where you left off.": "Dein Minecraft, aufgewertet. Melde dich an, um deine Konfiguration zu synchronisieren, Premium-Module zu nutzen, Lizenzen zu verwalten und dort weiterzumachen, wo du aufgehört hast.",
    "Cloud Config Sync": "Cloud-Konfig-Sync",
    "Your settings, everywhere you play.": "Deine Einstellungen, überall wo du spielst.",
    "Secure & Private": "Sicher & privat",
    "Encrypted account and session protection.": "Verschlüsselter Konto- und Sitzungschutz.",
    "Seamless Performance": "Nahtlose Leistung",
    "Optimized for every playstyle and FPS.": "Optimiert für jeden Spielstil und FPS.",
    "Supported": "Unterstützt",
    "macOS / Linux planned": "macOS / Linux geplant",
    "Latest release": "Neueste Version",
    "Log in to your account": "Melde dich bei deinem Konto an",
    "Enter your credentials to access Xperia Client.": "Gib deine Zugangsdaten ein, um auf Xperia Client zuzugreifen.",
    "Username": "Benutzername",
    "Email": "E-Mail",
    "Password": "Passwort",
    "Remember me": "Angemeldet bleiben",
    "Forgot password?": "Passwort vergessen?",
    "or continue with": "oder fahre fort mit",
    "Don't have an account?": "Noch kein Konto?",
    "Create one": "Jetzt erstellen",
    "Protected by industry-standard encryption. Demo only — no credentials are sent or stored.": "Geschützt durch branchenübliche Verschlüsselung. Nur Demo – es werden keine Zugangsdaten gesendet oder gespeichert.",
    "Login or register": "Anmelden oder registrieren",
    "Enter your username": "Benutzername eingeben",
    "Enter your email": "E-Mail eingeben",
    "Enter your password": "Passwort eingeben",
    "Create Account": "Konto erstellen",
    "Registration is a demo — no account was created.": "Registrierung ist nur eine Demo – es wurde kein Konto erstellt.",
    "Login is a demo — no credentials were sent.": "Anmeldung ist nur eine Demo – es wurden keine Zugangsdaten gesendet.",
    "Password reset is not connected yet.": "Passwort-Reset ist noch nicht angeschlossen.",
    "Microsoft login is not connected yet.": "Microsoft-Anmeldung ist noch nicht angeschlossen.",
    "Discord login is not connected yet.": "Discord-Anmeldung ist noch nicht angeschlossen."
  };

  function t(text) {
    return currentLanguage === "de" ? translations[text] || text : text;
  }

  function brand() {
    return `<a href="index.html" class="brand" aria-label="${t("Xperia Client home")}"><img src="assets/img/site-logo.svg" alt=""><span class="brand-copy"><span class="brand-name">Xperia <b>Client</b></span><span class="brand-sub">${t("Minecraft Client")}</span></span></a>`;
  }

  function languageSwitch() {
    return `<div class="language-switch" role="group" aria-label="${t("Language")}"><button data-lang="de" class="${currentLanguage === "de" ? "active" : ""}" aria-pressed="${currentLanguage === "de"}">DE</button><button data-lang="en" class="${currentLanguage === "en" ? "active" : ""}" aria-pressed="${currentLanguage === "en"}">EN</button></div>`;
  }

  function trailerButton() {
    return `<button class="btn btn-ghost btn-sm trailer-open" type="button" aria-haspopup="dialog" aria-controls="trailer-modal">${t("Trailer")}</button>`;
  }

  function renderChrome() {
    const header = $("#site-header");
    if (header) {
      const links = [
        ["index.html", t("Home"), page === "index.html"],
        ["index.html#features", t("Features"), false],
        ["showcase.html", t("Showcase"), page === "showcase.html"],
        ["pricing.html", t("Pricing"), page === "pricing.html"],
        ["index.html#launcher-download", t("Download"), false],
        ["support.html", t("Support"), page === "support.html"]
      ];
      header.innerHTML = `<div class="header-inner">${brand()}<button class="nav-toggle" aria-label="${t("Open menu")}" aria-expanded="false"><span></span></button><nav class="main-nav" aria-label="${t("Main navigation")}">${links.map(([href, label, active]) => `<a href="${href}" class="${active ? "active" : ""}" ${href.startsWith("http") ? 'target="_blank" rel="noopener"' : ""}>${label}</a>`).join("")}</nav><div class="header-actions">${trailerButton()}${languageSwitch()}<a class="btn btn-ghost btn-sm login-link" href="login.html">${t("Login")}</a></div></div>`;
      const toggle = $(".nav-toggle", header);
      toggle.addEventListener("click", () => {
        const open = header.classList.toggle("menu-open");
        toggle.setAttribute("aria-expanded", String(open));
        toggle.setAttribute("aria-label", open ? t("Close menu") : t("Open menu"));
      });
      $$(".main-nav a", header).forEach((link) => link.addEventListener("click", () => header.classList.remove("menu-open")));
      $$(".language-switch button", header).forEach((button) => button.addEventListener("click", () => {
        if (button.dataset.lang === currentLanguage) return;
        localStorage.setItem("xperia-lang", button.dataset.lang);
        location.reload();
      }));
    }

    const footer = $("#site-footer");
    if (footer) {
      footer.innerHTML = `<div class="container"><div class="footer-grid"><div class="footer-brand">${brand()}<p>${t("Your Minecraft, elevated. Log in to sync your config, access premium modules and continue where you left off.")}</p><p class="footer-slogan">${t("Play Different.")}</p></div><div class="footer-col"><h4>${t("Product")}</h4><a href="index.html#features">${t("Features")}</a><a href="showcase.html">${t("Showcase")}</a><a href="pricing.html">${t("Pricing")}</a><a href="index.html#launcher-download">${t("Download")}</a></div><div class="footer-col"><h4>${t("Account")}</h4><a href="login.html">${t("Login")}</a><a href="login.html">${t("Register")}</a></div><div class="footer-col"><h4>${t("Support")}</h4><a href="support.html">${t("Support")}</a><a href="https://github.com/NevedONe/ADMINCLIENT" target="_blank" rel="noopener">${t("Source Code")}</a></div></div><div class="footer-bottom"><span>© ${new Date().getFullYear()} Xperia Client. ${t("Not affiliated with Mojang or Microsoft.")}</span><div class="footer-legal"><a href="#" data-demo="${t("Privacy Policy is not available yet.")}">${t("Privacy Policy")}</a><a href="#" data-demo="${t("Terms of Service are not available yet.")}">${t("Terms of Service")}</a><a href="support.html">${t("Contact")}</a></div></div></div>`;
    }

    const onScroll = () => header?.classList.toggle("scrolled", window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  function applyTranslations() {
    document.documentElement.lang = currentLanguage;
    document.title = t(originalTitle);
    const description = $("meta[name='description']");
    if (description) description.content = t(originalDescription);
    if (currentLanguage !== "de") return;
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        return node.parentElement?.closest("script, style, noscript") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT;
      }
    });
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach((node) => {
      const value = node.nodeValue;
      const match = value.match(/^(\s*)([\s\S]*?)(\s*)$/);
      const core = match[2];
      const translated = t(core);
      if (translated !== core) node.nodeValue = match[1] + translated + match[3];
    });
    $$("[placeholder], [aria-label], [title], [alt], [data-demo]").forEach((element) => {
      ["placeholder", "aria-label", "title", "alt", "data-demo"].forEach((attribute) => {
        const value = element.getAttribute(attribute);
        if (value) element.setAttribute(attribute, t(value));
      });
    });
  }

  function toast(message) {
    let wrap = $(".toast-wrap");
    if (!wrap) {
      wrap = document.createElement("div");
      wrap.className = "toast-wrap";
      document.body.appendChild(wrap);
    }
    const item = document.createElement("div");
    item.className = "toast";
    item.textContent = message;
    wrap.appendChild(item);
    setTimeout(() => item.remove(), 3200);
  }

  function initDemoButtons() {
    $$("[data-demo]").forEach((element) => element.addEventListener("click", (event) => {
      if (element.tagName === "A") event.preventDefault();
      toast(t(element.dataset.demo));
    }));
  }

  function initGallery() {
    const grid = $("#gallery-grid");
    if (!grid) return;
    const cards = $$(".shot-card", grid);
    const chips = $$(".chip");
    const search = $("#gallery-search");
    const empty = $("#gallery-empty");
    let filter = "all";

    function apply() {
      const query = search.value.trim().toLowerCase();
      let visible = 0;
      cards.forEach((card) => {
        const matchesFilter = filter === "all" || card.dataset.category === filter;
        const title = card.querySelector("h3")?.textContent || card.dataset.title;
        const tag = card.querySelector(".shot-tag")?.textContent || card.dataset.category;
        const matchesSearch = !query || title.toLowerCase().includes(query) || tag.toLowerCase().includes(query) || card.dataset.category.includes(query);
        const show = matchesFilter && matchesSearch;
        card.hidden = !show;
        if (show) visible += 1;
      });
      empty.hidden = visible !== 0;
    }

    chips.forEach((chip) => chip.addEventListener("click", () => {
      chips.forEach((item) => item.classList.remove("active"));
      chip.classList.add("active");
      filter = chip.dataset.filter;
      apply();
    }));
    search.addEventListener("input", apply);
    $("#load-more")?.addEventListener("click", () => toast(t("More screenshots are coming soon.")));
  }

  function initAuth() {
    const status = $("#auth-status");
    if (!status) return;
    const error = new URLSearchParams(location.search).get("error");
    if (error === "not-configured") {
      status.className = "form-status error";
      status.textContent = t("Login is not configured yet.");
    } else if (error === "oauth") {
      status.className = "form-status error";
      status.textContent = t("Login failed. Please try again.");
    }

    fetch("/api/auth/config").then((response) => response.json()).then((config) => {
      $$("[data-provider]").forEach((button) => {
        if (!config[button.dataset.provider]) {
          button.disabled = true;
          button.title = t("Login is not configured yet.");
        }
      });
    }).catch(() => {});

    $$("[data-provider]").forEach((button) => button.addEventListener("click", async () => {
      const provider = button.dataset.provider;
      try {
        const response = await fetch("/api/auth/config");
        if (!response.ok) throw new Error("Config failed");
        const config = await response.json();
        if (!config[provider]) {
          status.className = "form-status error";
          status.textContent = t("Login is not configured yet.");
          return;
        }
        location.href = `/api/auth/${provider}/start`;
      } catch {
        status.className = "form-status error";
        status.textContent = t("Login failed. Please try again.");
      }
    }));
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));
  }

  function initSession() {
    const loginLink = $(".login-link");
    if (!loginLink) return;
    fetch("/api/auth/me").then(async (response) => {
      if (!response.ok) return;
      const { user } = await response.json();
      loginLink.outerHTML = `<span class="user-pill">${escapeHtml(user.name)}</span><button class="btn btn-ghost btn-sm" id="logout-button" type="button">${t("Logout")}</button>`;
      $("#logout-button")?.addEventListener("click", async () => {
        await fetch("/api/auth/logout", { method: "POST" });
        location.reload();
      });
    }).catch(() => {});
  }

  function initLauncherDownload() {
    const link = $("#launcher-download");
    if (!link) return;
    link.addEventListener("click", () => {
      fetch("/api/downloads", { method: "POST" }).catch(() => {});
    });
  }

  function initStats() {
    const downloads = $("#stat-downloads");
    const rating = $("#stat-rating");
    const card = $("#rating-card");
    if (!downloads || !rating || !card) return;
    const stars = $$("#rating-stars button");
    const submit = $("#rating-submit");
    const status = $("#rating-status");
    let selected = 0;

    function paint(value) {
      stars.forEach((star, index) => star.classList.toggle("active", index < value));
    }

    function updateStats(stats) {
      downloads.textContent = Number(stats.downloads || 0).toLocaleString();
      rating.textContent = stats.ratingCount ? `${Number(stats.ratingAverage).toFixed(1)}/5` : "–";
      status.className = "rating-status";
      status.textContent = stats.ratingCount ? `${stats.ratingCount} ${t("Ratings")}` : "";
    }

    async function loadStats() {
      try {
        const response = await fetch("/api/stats");
        if (!response.ok) throw new Error("Stats failed");
        updateStats(await response.json());
      } catch {
        downloads.textContent = "–";
        rating.textContent = "–";
        status.className = "rating-status error";
        status.textContent = t("Stats are unavailable right now.");
      }
    }

    stars.forEach((star) => {
      star.addEventListener("mouseenter", () => paint(Number(star.dataset.rating)));
      star.addEventListener("mouseleave", () => paint(selected));
      star.addEventListener("click", () => {
        selected = Number(star.dataset.rating);
        paint(selected);
        status.className = "rating-status";
        status.textContent = "";
      });
    });

    submit.addEventListener("click", async () => {
      if (!selected) {
        status.className = "rating-status error";
        status.textContent = t("Select a rating");
        return;
      }
      submit.disabled = true;
      try {
        const response = await fetch("/api/ratings", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ rating: selected })
        });
        const data = await response.json().catch(() => ({}));
        if (!response.ok) throw new Error(data.error || "Rating failed");
        updateStats(data.stats);
        status.className = "rating-status success";
        status.textContent = t("Thanks for your rating!");
        selected = 0;
        paint(0);
      } catch {
        status.className = "rating-status error";
        status.textContent = t("Rating could not be sent. Please try again later.");
      } finally {
        submit.disabled = false;
      }
    });

    loadStats();
  }

  function initSupport() {
    const form = $("#support-form");
    if (!form) return;
    const status = $("#support-status");
    const submit = $("#support-submit");
    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      submit.disabled = true;
      status.className = "form-status";
      status.textContent = t("Sending ticket…");
      try {
        const response = await fetch("/api/tickets", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: $("#support-name").value,
            email: $("#support-email").value,
            message: $("#support-message").value
          })
        });
        const data = await response.json().catch(() => ({}));
        if (!response.ok) throw new Error(data.error || "Request failed");
        status.className = "form-status success";
        status.textContent = t("Ticket was created. We will reply by email.");
        form.reset();
      } catch {
        status.className = "form-status error";
        status.textContent = t("Ticket could not be sent. Please try again later.");
      } finally {
        submit.disabled = false;
      }
    });
  }

  function initTrailer() {
    const slides = [
      { image: "forest.jpg", title: { en: "Performance you can feel.", de: "Performance, die man spürt." }, text: { en: "FPS display, optimized rendering and more control.", de: "FPS-Anzeige, optimiertes Rendering und mehr Kontrolle." } },
      { image: "sunset.jpg", title: { en: "Your world, your waypoints.", de: "Deine Welt, deine Waypoints." }, text: { en: "Save important places and find them instantly.", de: "Speichere wichtige Orte und finde sie sofort wieder." } },
      { image: "twilight.jpg", title: { en: "A clearer HUD.", de: "Ein klareres HUD." }, text: { en: "Customize every element to your playstyle.", de: "Passe jedes Element an deinen Spielstil an." } },
      { image: "village.jpg", title: { en: "Built for every adventure.", de: "Für jedes Abenteuer gemacht." }, text: { en: "From villages to night builds, Xperia Client keeps you in control.", de: "Von Dörfern bis zu Nacht-Builds behält Xperia Client die Kontrolle." } },
      { image: "night.jpg", title: { en: "Night vision, your style.", de: "Nachtmodus, dein Style." }, text: { en: "Adjust brightness and visuals without leaving the game.", de: "Passe Helligkeit und Optik an, ohne das Spiel zu verlassen." } },
      { image: "title-card.jpg", title: { en: "Xperia Client", de: "Xperia Client" }, text: { en: "Your game. Your style.", de: "Dein Spiel. Dein Style." } }
    ];
    let modal = $("#trailer-modal");
    if (!modal) {
      modal = document.createElement("div");
      modal.id = "trailer-modal";
      modal.className = "trailer-modal";
      modal.hidden = true;
      modal.innerHTML = `<div class="trailer-backdrop" data-trailer-close></div><div class="trailer-dialog" role="dialog" aria-modal="true" aria-label="${t("Trailer")}"><button class="trailer-close" type="button" data-trailer-close aria-label="${t("Close trailer")}">×</button><div class="trailer-stage"><img id="trailer-image" src="assets/img/trailer/${slides[0].image}" alt=""><div class="trailer-shade"></div><div class="trailer-copy"><span class="trailer-kicker">Xperia Client</span><h3 id="trailer-title"></h3><p id="trailer-text"></p></div><div class="trailer-progress" role="group" aria-label="${t("Trailer")}">${slides.map((_, index) => `<button type="button" data-slide="${index}" aria-label="${index + 1}"></button>`).join("")}</div><button class="trailer-toggle" type="button" aria-label="${t("Pause")}">Ⅱ</button><span class="trailer-counter" id="trailer-counter"></span></div></div>`;
      document.body.appendChild(modal);
    }
    const image = $("#trailer-image", modal);
    const title = $("#trailer-title", modal);
    const text = $("#trailer-text", modal);
    const counter = $("#trailer-counter", modal);
    const toggle = $(".trailer-toggle", modal);
    const dots = $$("[data-slide]", modal);
    let index = 0;
    let timer = null;
    let playing = true;

    function renderSlide() {
      const slide = slides[index];
      image.src = `assets/img/trailer/${slide.image}`;
      image.classList.remove("trailer-zoom");
      void image.offsetWidth;
      image.classList.add("trailer-zoom");
      title.textContent = slide.title[currentLanguage];
      text.textContent = slide.text[currentLanguage];
      counter.textContent = `${index + 1} / ${slides.length}`;
      dots.forEach((dot, dotIndex) => dot.classList.toggle("active", dotIndex === index));
      toggle.textContent = playing ? "Ⅱ" : "▶";
      toggle.setAttribute("aria-label", t(playing ? "Pause" : "Play"));
    }

    function stopTimer() {
      if (timer) clearInterval(timer);
      timer = null;
    }

    function startTimer() {
      stopTimer();
      if (playing) timer = setInterval(() => showSlide(index + 1), 4000);
    }

    function showSlide(next) {
      index = (next + slides.length) % slides.length;
      renderSlide();
    }

    function open() {
      modal.hidden = false;
      document.body.classList.add("trailer-active");
      index = 0;
      playing = true;
      renderSlide();
      startTimer();
      $(".trailer-close", modal)?.focus();
    }

    function close() {
      modal.hidden = true;
      document.body.classList.remove("trailer-active");
      stopTimer();
    }

    function togglePlay() {
      playing = !playing;
      renderSlide();
      startTimer();
    }

    $$(".trailer-open").forEach((button) => button.addEventListener("click", open));
    $$("[data-trailer-close]", modal).forEach((element) => element.addEventListener("click", close));
    dots.forEach((dot) => dot.addEventListener("click", () => {
      showSlide(Number(dot.dataset.slide));
      startTimer();
    }));
    toggle.addEventListener("click", togglePlay);
    document.addEventListener("keydown", (event) => {
      if (modal.hidden) return;
      if (event.key === "Escape") close();
      if (event.key === "ArrowRight") {
        showSlide(index + 1);
        startTimer();
      }
      if (event.key === "ArrowLeft") {
        showSlide(index - 1);
        startTimer();
      }
      if (event.key === " ") {
        event.preventDefault();
        togglePlay();
      }
    });
  }

  function boot() {
    renderChrome();
    applyTranslations();
    initDemoButtons();
    initGallery();
    initAuth();
    initSession();
    initStats();
    initLauncherDownload();
    initSupport();
    initTrailer();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
