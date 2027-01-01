(function () {
  "use strict";

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const page = location.pathname.split("/").pop() || "index.html";

  function brand() {
    return `<a href="index.html" class="brand" aria-label="Xperia Client home"><img src="assets/img/site-logo.svg" alt=""><span class="brand-copy"><span class="brand-name">Xperia <b>Client</b></span><span class="brand-sub">Minecraft Client</span></span></a>`;
  }

  function renderChrome() {
    const header = $("#site-header");
    if (header) {
      const links = [
        ["index.html", "Home", page === "index.html"],
        ["index.html#features", "Features", false],
        ["showcase.html", "Showcase", page === "showcase.html"],
        ["pricing.html", "Pricing", page === "pricing.html"],
        ["index.html#download", "Download", false],
        ["https://github.com/NevedONe/ADMINCLIENT/issues", "Support", false]
      ];
      header.innerHTML = `<div class="header-inner">${brand()}<button class="nav-toggle" aria-label="Menü öffnen" aria-expanded="false"><span></span></button><nav class="main-nav" aria-label="Hauptnavigation">${links.map(([href, label, active]) => `<a href="${href}" class="${active ? "active" : ""}" ${href.startsWith("http") ? 'target="_blank" rel="noopener"' : ""}>${label}</a>`).join("")}</nav><div class="header-actions"><a class="btn btn-ghost btn-sm" href="login.html">Login</a><a class="btn btn-primary btn-sm" href="index.html#download">Get Client</a></div></div>`;
      const toggle = $(".nav-toggle", header);
      toggle.addEventListener("click", () => {
        const open = header.classList.toggle("menu-open");
        toggle.setAttribute("aria-expanded", String(open));
        toggle.setAttribute("aria-label", open ? "Menü schließen" : "Menü öffnen");
      });
      $$(".main-nav a", header).forEach((link) => link.addEventListener("click", () => header.classList.remove("menu-open")));
    }

    const footer = $("#site-footer");
    if (footer) {
      footer.innerHTML = `<div class="container"><div class="footer-grid"><div class="footer-brand">${brand()}<p>Your Minecraft, elevated. Log in to sync your config, access premium modules and continue where you left off.</p><p class="footer-slogan">Play Different.</p></div><div class="footer-col"><h4>Product</h4><a href="index.html#features">Features</a><a href="showcase.html">Showcase</a><a href="pricing.html">Pricing</a><a href="index.html#download">Download</a></div><div class="footer-col"><h4>Account</h4><a href="login.html">Login</a><a href="login.html">Register</a></div><div class="footer-col"><h4>Support</h4><a href="https://github.com/NevedONe/ADMINCLIENT/issues" target="_blank" rel="noopener">GitHub Issues</a><a href="https://github.com/NevedONe/ADMINCLIENT" target="_blank" rel="noopener">Source Code</a></div></div><div class="footer-bottom"><span>© ${new Date().getFullYear()} Xperia Client. Not affiliated with Mojang or Microsoft.</span><div class="footer-legal"><a href="#" data-demo="Privacy Policy is not available yet.">Privacy Policy</a><a href="#" data-demo="Terms of Service are not available yet.">Terms of Service</a><a href="https://github.com/NevedONe/ADMINCLIENT/issues" target="_blank" rel="noopener">Contact</a></div></div></div>`;
    }

    const onScroll = () => header?.classList.toggle("scrolled", window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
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
      toast(element.dataset.demo);
    }));
  }

  function initDownload() {
    const main = $("#download-main");
    if (!main) return;
    const label = $("#download-label");
    const meta = $("#download-meta");
    const osCards = $$(".os-card[data-href]");
    osCards.forEach((card) => card.addEventListener("click", () => {
      osCards.forEach((item) => item.classList.remove("active"));
      card.classList.add("active");
      label.textContent = `Download for ${card.dataset.os}`;
      main.href = card.dataset.href;
      main.setAttribute("download", card.dataset.download);
      meta.textContent = `${card.dataset.file} · ${card.dataset.meta}`;
    }));
    $("#minecraft-select")?.addEventListener("change", (event) => {
      meta.textContent = `XperiaClient-Setup · Minecraft ${event.target.value} · ${label.textContent.replace("Download for ", "")}`;
    });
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
        const matchesSearch = !query || card.dataset.title.toLowerCase().includes(query) || card.dataset.category.includes(query);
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
    $("#load-more")?.addEventListener("click", () => toast("More screenshots are coming soon."));
  }

  function initAuth() {
    const form = $("#auth-form");
    if (!form) return;
    const tabs = $$(".auth-tabs button");
    const emailField = $("#email-field");
    const submit = $("#auth-submit");
    let mode = "login";

    function setMode(next) {
      mode = next;
      tabs.forEach((tab) => {
        const active = tab.dataset.mode === mode;
        tab.classList.toggle("active", active);
        tab.setAttribute("aria-selected", String(active));
      });
      emailField.hidden = mode !== "register";
      emailField.querySelector("input").required = mode === "register";
      submit.textContent = mode === "register" ? "Create Account" : "Login";
    }

    tabs.forEach((tab) => tab.addEventListener("click", () => setMode(tab.dataset.mode)));
    $("#switch-register")?.addEventListener("click", () => setMode(mode === "login" ? "register" : "login"));
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      toast(mode === "register" ? "Registration is a demo — no account was created." : "Login is a demo — no credentials were sent.");
    });
  }

  function boot() {
    renderChrome();
    initDemoButtons();
    initDownload();
    initGallery();
    initAuth();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
