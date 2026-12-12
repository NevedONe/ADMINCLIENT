/* ============================================================
   ADMINCLIENT — Cosmetics data + procedural SVG artwork
   ============================================================ */

const AC_COLLECTIONS = {
  "admin-red": { name: "ADMIN RED",   bg: "linear-gradient(140deg,#220409,#0b0b0d)", glow: "rgba(229,9,36,.4)",  c1: "#ff3347", c2: "#e50924", c3: "#790014" },
  "void":      { name: "VOID COLLECTION", bg: "linear-gradient(140deg,#150525,#0a0a0c)", glow: "rgba(163,75,255,.4)", c1: "#c07dff", c2: "#a34bff", c3: "#4a1d8a" },
  "shadow":    { name: "SHADOW COLLECTION", bg: "linear-gradient(140deg,#131318,#0a0a0b)", glow: "rgba(120,120,140,.3)", c1: "#8f8f9d", c2: "#55555f", c3: "#232329" },
  "royal":     { name: "ROYAL COLLECTION", bg: "linear-gradient(140deg,#1d1403,#0b0a08)", glow: "rgba(255,176,32,.35)", c1: "#ffdd87", c2: "#ffb020", c3: "#8a5a00" },
  "blood":     { name: "BLOOD COLLECTION", bg: "linear-gradient(140deg,#1c0407,#0b0a0a)", glow: "rgba(196,15,36,.4)", c1: "#ff2d3f", c2: "#c40f24", c3: "#5c000d" },
  "inferno":   { name: "INFERNO COLLECTION", bg: "linear-gradient(140deg,#1f0a02,#0b0908)", glow: "rgba(255,90,31,.4)", c1: "#ffb020", c2: "#ff5a1f", c3: "#7a1f00" }
};

const AC_RARITIES = {
  common:    { name: "Common",    color: "#9aa0a6", glow: "rgba(154,160,166,.5)" },
  uncommon:  { name: "Uncommon",  color: "#4caf6d", glow: "rgba(76,175,109,.5)" },
  rare:      { name: "Rare",      color: "#e50924", glow: "rgba(229,9,36,.55)" },
  epic:      { name: "Epic",      color: "#ff5a3c", glow: "rgba(255,90,60,.55)" },
  legendary: { name: "Legendary", color: "#ffb020", glow: "rgba(255,176,32,.6)" },
  mythic:    { name: "Mythic",    color: "#ff2d78", glow: "rgba(255,45,120,.6)" }
};

const AC_CATEGORIES = [
  { id: "capes",          name: "Capes" },
  { id: "animated-capes", name: "Animated Capes" },
  { id: "wings",          name: "Wings" },
  { id: "auras",          name: "Auras" },
  { id: "particles",      name: "Particles" },
  { id: "emotes",         name: "Emotes" },
  { id: "nametags",       name: "Nametags" },
  { id: "effects",        name: "Effects" },
  { id: "titles",         name: "Titles" }
];

const AC_COSMETICS = [
  { id: "cape-admin-order",   name: "Admin Order Cape",  cat: "capes",          coll: "admin-red", rarity: "epic",      price: 2400 },
  { id: "cape-crimson",       name: "Crimson Banner",    cat: "capes",          coll: "blood",     rarity: "rare",      price: 1200 },
  { id: "cape-royal",         name: "Royal Mantle",      cat: "capes",          coll: "royal",     rarity: "legendary", price: 3200 },
  { id: "cape-shadow",        name: "Shadow Drape",      cat: "capes",          coll: "shadow",    rarity: "uncommon",  price: 800 },
  { id: "cape-voidweaver",    name: "Voidweaver Cape",   cat: "capes",          coll: "void",      rarity: "mythic",    price: 4200 },
  { id: "cape-ember",         name: "Ember Cloak",       cat: "capes",          coll: "inferno",   rarity: "epic",      price: 2000 },
  { id: "acape-pulse",        name: "Pulse Cape",        cat: "animated-capes", coll: "admin-red", rarity: "legendary", price: 3600 },
  { id: "acape-voiddrift",    name: "Void Drift Cape",   cat: "animated-capes", coll: "void",      rarity: "mythic",    price: 4800 },
  { id: "acape-infernoflow",  name: "Inferno Flow Cape", cat: "animated-capes", coll: "inferno",   rarity: "legendary", price: 3800 },
  { id: "wings-bloodwing",    name: "Bloodwing",         cat: "wings",          coll: "blood",     rarity: "epic",      price: 2800 },
  { id: "wings-voidseraph",   name: "Seraph of the Void",cat: "wings",          coll: "void",      rarity: "mythic",    price: 5200 },
  { id: "wings-royal",        name: "Royal Wings",       cat: "wings",          coll: "royal",     rarity: "legendary", price: 4000 },
  { id: "wings-ashen",        name: "Ashen Wings",       cat: "wings",          coll: "shadow",    rarity: "rare",      price: 1500 },
  { id: "wings-phoenix",      name: "Phoenix Wings",     cat: "wings",          coll: "inferno",   rarity: "legendary", price: 4400 },
  { id: "aura-crimson",       name: "Crimson Aura",      cat: "auras",          coll: "admin-red", rarity: "rare",      price: 1400 },
  { id: "aura-void",          name: "Void Aura",         cat: "auras",          coll: "void",      rarity: "epic",      price: 2200 },
  { id: "aura-goldenhalo",    name: "Golden Halo",       cat: "auras",          coll: "royal",     rarity: "legendary", price: 3400 },
  { id: "aura-phantom",       name: "Phantom Aura",      cat: "auras",          coll: "shadow",    rarity: "uncommon",  price: 900 },
  { id: "aura-hellfire",      name: "Hellfire Aura",     cat: "auras",          coll: "inferno",   rarity: "epic",      price: 2400 },
  { id: "part-embertrail",    name: "Ember Trail",       cat: "particles",      coll: "inferno",   rarity: "rare",      price: 1100 },
  { id: "part-voidspecks",    name: "Void Specks",       cat: "particles",      coll: "void",      rarity: "uncommon",  price: 850 },
  { id: "part-crimsonsparks", name: "Crimson Sparks",    cat: "particles",      coll: "admin-red", rarity: "rare",      price: 1300 },
  { id: "part-royaldust",     name: "Royal Dust",        cat: "particles",      coll: "royal",     rarity: "epic",      price: 1900 },
  { id: "emote-victory",      name: "Victory Stance",    cat: "emotes",         coll: "admin-red", rarity: "uncommon",  price: 700 },
  { id: "emote-shadowbow",    name: "Shadow Bow",        cat: "emotes",         coll: "shadow",    rarity: "rare",      price: 1200 },
  { id: "emote-royalwave",    name: "Royal Wave",        cat: "emotes",         coll: "royal",     rarity: "uncommon",  price: 750 },
  { id: "emote-infernoroar",  name: "Inferno Roar",      cat: "emotes",         coll: "inferno",   rarity: "epic",      price: 2100 },
  { id: "tag-admin",          name: "Admin Tag",         cat: "nametags",       coll: "admin-red", rarity: "epic",      price: 1800 },
  { id: "tag-void",           name: "Void Tag",          cat: "nametags",       coll: "void",      rarity: "rare",      price: 1400 },
  { id: "tag-royal",          name: "Royal Tag",         cat: "nametags",       coll: "royal",     rarity: "uncommon",  price: 900 },
  { id: "tag-blood",          name: "Blood Tag",         cat: "nametags",       coll: "blood",     rarity: "rare",      price: 1300 },
  { id: "fx-crimsonslash",    name: "Crimson Slash",     cat: "effects",        coll: "blood",     rarity: "epic",      price: 2300 },
  { id: "fx-voidrift",        name: "Void Rift",         cat: "effects",        coll: "void",      rarity: "mythic",    price: 4600 },
  { id: "fx-emberburst",      name: "Ember Burst",       cat: "effects",        coll: "inferno",   rarity: "rare",      price: 1500 },
  { id: "fx-royalflair",      name: "Royal Flair",       cat: "effects",        coll: "royal",     rarity: "epic",      price: 2500 },
  { id: "title-admin",        name: "The Administrator", cat: "titles",         coll: "admin-red", rarity: "legendary", price: 3000 },
  { id: "title-voidborn",     name: "Voidborn",          cat: "titles",         coll: "void",      rarity: "mythic",    price: 5000 },
  { id: "title-shadowwalker", name: "Shadow Walker",     cat: "titles",         coll: "shadow",    rarity: "epic",      price: 2200 },
  { id: "title-bloodchamp",   name: "Blood Champion",    cat: "titles",         coll: "blood",     rarity: "legendary", price: 3800 }
];

/* ---------- Procedural cosmetic artwork ---------- */

function acCosmeticSVG(item, opts = {}) {
  const coll = AC_COLLECTIONS[item.coll] || AC_COLLECTIONS["admin-red"];
  const uid = (opts.uid || item.id).replace(/[^a-z0-9]/gi, "");
  const W = 120, H = 80;
  const defs = `
    <defs>
      <linearGradient id="g${uid}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="${coll.c1}"/>
        <stop offset=".55" stop-color="${coll.c2}"/>
        <stop offset="1" stop-color="${coll.c3}"/>
      </linearGradient>
      <linearGradient id="gs${uid}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#ffffff" stop-opacity=".5"/>
        <stop offset=".5" stop-color="#ffffff" stop-opacity="0"/>
      </linearGradient>
      <radialGradient id="gg${uid}" cx=".5" cy=".5" r=".5">
        <stop offset="0" stop-color="${coll.c1}" stop-opacity=".9"/>
        <stop offset="1" stop-color="${coll.c2}" stop-opacity="0"/>
      </radialGradient>
    </defs>`;

  let art = "";
  switch (item.cat) {
    case "capes":
    case "animated-capes": {
      const wave = item.cat === "animated-capes";
      art = `
        <g>
          ${wave ? `<animateTransform attributeName="transform" type="skewX" values="0;3;0;-3;0" dur="3.2s" repeatCount="indefinite"/>` : ""}
          <path d="M30 12 L90 12 L88 62 L74 54 L60 66 L46 54 L32 62 Z" fill="url(#g${uid})" stroke="${coll.c1}" stroke-opacity=".6"/>
          <path d="M30 12 L90 12 L89 26 L31 26 Z" fill="url(#gs${uid})"/>
          <path d="M60 26 L66.5 44 L53.5 44 Z" fill="#0a0a0b" opacity=".85"/>
          <path d="M54.5 37.5 L65.5 37.5 L63.5 32.5 L56.5 32.5 Z" fill="${coll.c1}"/>
          <circle cx="60" cy="53" r="3" fill="${coll.c1}">
            <animate attributeName="opacity" values="1;.3;1" dur="2s" repeatCount="indefinite"/>
          </circle>
        </g>`;
      break;
    }
    case "wings":
      art = `
        <g>
          <animateTransform attributeName="transform" type="scale" values="1;1.05;1" dur="2.6s" repeatCount="indefinite" additive="sum"/>
          <path d="M58 40 C40 16 16 12 8 20 C18 22 22 30 18 38 C28 34 34 40 32 48 C42 44 50 50 50 58 C54 52 56 46 58 40 Z" fill="url(#g${uid})" opacity=".95"/>
          <path d="M62 40 C80 16 104 12 112 20 C102 22 98 30 102 38 C92 34 86 40 88 48 C78 44 70 50 70 58 C66 52 64 46 62 40 Z" fill="url(#g${uid})" opacity=".95"/>
          <path d="M58 40 C40 16 16 12 8 20 C18 22 22 30 18 38" fill="none" stroke="${coll.c1}" stroke-opacity=".8" stroke-width="1.5"/>
          <path d="M62 40 C80 16 104 12 112 20 C102 22 98 30 102 38" fill="none" stroke="${coll.c1}" stroke-opacity=".8" stroke-width="1.5"/>
          <circle cx="60" cy="42" r="7" fill="url(#gg${uid})"/>
        </g>`;
      break;
    case "auras":
      art = `
        <g>
          <ellipse cx="60" cy="44" rx="34" ry="26" fill="none" stroke="${coll.c2}" stroke-opacity=".55" stroke-width="2">
            <animate attributeName="rx" values="34;37;34" dur="3s" repeatCount="indefinite"/>
            <animate attributeName="ry" values="26;28;26" dur="3s" repeatCount="indefinite"/>
          </ellipse>
          <ellipse cx="60" cy="44" rx="22" ry="16" fill="none" stroke="${coll.c1}" stroke-opacity=".8" stroke-width="1.6" stroke-dasharray="6 8">
            <animateTransform attributeName="transform" type="rotate" from="0 60 44" to="360 60 44" dur="7s" repeatCount="indefinite"/>
          </ellipse>
          <circle cx="60" cy="44" r="14" fill="url(#gg${uid})">
            <animate attributeName="opacity" values=".7;1;.7" dur="2.4s" repeatCount="indefinite"/>
          </circle>
          <circle cx="60" cy="44" r="4.5" fill="${coll.c1}"/>
        </g>`;
      break;
    case "particles": {
      let dots = "";
      const pts = [[30,20],[46,34],[70,18],[88,30],[38,52],[60,46],[82,54],[98,44],[52,64],[74,66]];
      pts.forEach((p, i) => {
        const s = 2 + (i % 3);
        dots += `<g transform="translate(${p[0]} ${p[1]})">
          <rect x="${-s}" y="${-s}" width="${s*2}" height="${s*2}" rx="1" transform="rotate(45)" fill="${i % 2 ? coll.c1 : coll.c2}">
            <animate attributeName="opacity" values="1;.15;1" dur="${1.6 + (i % 4) * 0.5}s" repeatCount="indefinite"/>
          </rect>
          <animateTransform attributeName="transform" type="translate" values="${p[0]} ${p[1]}; ${p[0]} ${p[1] - 8}; ${p[0]} ${p[1]}" dur="${2.4 + (i % 3) * 0.7}s" repeatCount="indefinite"/>
        </g>`;
      });
      art = dots;
      break;
    }
    case "emotes":
      art = `
        <g>
          <circle cx="52" cy="26" r="11" fill="url(#g${uid})"/>
          <rect x="44" y="40" width="16" height="22" rx="3" fill="${coll.c2}"/>
          <rect x="60" y="42" width="22" height="7" rx="3.5" transform="rotate(-38 60 46)" fill="${coll.c1}">
            <animateTransform attributeName="transform" type="rotate" values="-38 60 46; -58 60 46; -38 60 46" dur="2s" repeatCount="indefinite"/>
          </rect>
          <rect x="36" y="42" width="8" height="18" rx="3" fill="${coll.c3}"/>
          <rect x="46" y="62" width="7" height="14" rx="2.5" fill="${coll.c3}"/>
          <rect x="55" y="62" width="7" height="14" rx="2.5" fill="${coll.c3}"/>
          <circle cx="84" cy="20" r="4" fill="${coll.c1}" opacity=".8">
            <animate attributeName="opacity" values=".8;.2;.8" dur="1.4s" repeatCount="indefinite"/>
          </circle>
          <circle cx="92" cy="30" r="2.5" fill="${coll.c1}" opacity=".5"/>
        </g>`;
      break;
    case "nametags":
      art = `
        <g>
          <rect x="18" y="28" width="84" height="24" rx="7" fill="#101013" stroke="${coll.c2}" stroke-opacity=".8"/>
          <rect x="18" y="28" width="84" height="24" rx="7" fill="none" stroke="url(#g${uid})" stroke-opacity=".5">
            <animate attributeName="stroke-opacity" values=".5;.15;.5" dur="2.6s" repeatCount="indefinite"/>
          </rect>
          <text x="60" y="44.5" text-anchor="middle" font-family="Chakra Petch, sans-serif" font-weight="700" font-size="11" letter-spacing="2" fill="${coll.c1}">${item.name.toUpperCase().slice(0, 14)}</text>
          <path d="M30 60 L38 60 L34 66 Z" fill="${coll.c2}"/>
          <path d="M90 60 L82 60 L86 66 Z" fill="${coll.c2}"/>
        </g>`;
      break;
    case "effects":
      art = `
        <g>
          <path d="M60 44 m-26 0 a26 26 0 1 1 26 26" fill="none" stroke="url(#g${uid})" stroke-width="4" stroke-linecap="round">
            <animateTransform attributeName="transform" type="rotate" from="0 60 44" to="360 60 44" dur="4s" repeatCount="indefinite"/>
          </path>
          <path d="M60 44 m-16 0 a16 16 0 1 0 16 -16" fill="none" stroke="${coll.c1}" stroke-width="2.4" stroke-linecap="round" opacity=".8">
            <animateTransform attributeName="transform" type="rotate" from="360 60 44" to="0 60 44" dur="2.6s" repeatCount="indefinite"/>
          </path>
          <circle cx="60" cy="44" r="5" fill="${coll.c1}">
            <animate attributeName="r" values="5;7;5" dur="1.8s" repeatCount="indefinite"/>
          </circle>
          <path d="M92 18 l4 8 -8 0 Z" fill="${coll.c1}"><animate attributeName="opacity" values="0;1;0" dur="1.6s" repeatCount="indefinite"/></path>
          <path d="M24 62 l5 7 -10 0 Z" fill="${coll.c2}"><animate attributeName="opacity" values="1;0;1" dur="2s" repeatCount="indefinite"/></path>
        </g>`;
      break;
    case "titles":
      art = `
        <g>
          <path d="M20 30 L100 30 L92 42 L100 54 L20 54 L28 42 Z" fill="url(#g${uid})"/>
          <path d="M20 30 L100 30 L97 35 L23 35 Z" fill="url(#gs${uid})"/>
          <text x="60" y="46.5" text-anchor="middle" font-family="Chakra Petch, sans-serif" font-weight="700" font-size="11" letter-spacing="2" fill="#0c0c0d">${item.name.toUpperCase().slice(0, 14)}</text>
          <circle cx="14" cy="42" r="3.5" fill="${coll.c1}"><animate attributeName="opacity" values="1;.3;1" dur="1.8s" repeatCount="indefinite"/></circle>
          <circle cx="106" cy="42" r="3.5" fill="${coll.c1}"><animate attributeName="opacity" values=".3;1;.3" dur="1.8s" repeatCount="indefinite"/></circle>
        </g>`;
      break;
  }

  return `<svg class="cosmetic-svg" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${item.name}">${defs}${art}</svg>`;
}

/* ---------- Blocky character preview (store / profile) ---------- */

function acCharacterSVG(behindItem, frontItems = []) {
  const layers = [];

  if (behindItem) {
    const coll = AC_COLLECTIONS[behindItem.coll];
    const uid = "ch" + behindItem.id.replace(/[^a-z0-9]/gi, "");
    if (behindItem.cat === "wings") {
      layers.push(`
        <g transform="translate(20 34) scale(1.0)">
          <path d="M60 40 C40 12 12 8 4 18 C16 20 20 30 15 40 C27 35 34 43 31 53 C43 48 52 55 51 65 C56 56 58 48 60 40 Z" fill="${coll.c2}" opacity=".95"/>
          <path d="M64 40 C84 12 112 8 120 18 C108 20 104 30 109 40 C97 35 90 43 93 53 C81 48 72 55 73 65 C68 56 66 48 64 40 Z" fill="${coll.c2}" opacity=".95"/>
        </g>`);
    } else if (behindItem.cat === "capes" || behindItem.cat === "animated-capes") {
      layers.push(`
        <g transform="translate(30 46)">
          <path d="M18 6 L82 6 L80 76 L64 66 L50 80 L36 66 L20 76 Z" fill="${coll.c2}" opacity=".95"/>
          <path d="M18 6 L82 6 L81 20 L19 20 Z" fill="${coll.c1}" opacity=".4"/>
        </g>`);
    } else if (behindItem.cat === "auras") {
      layers.push(`
        <ellipse cx="80" cy="96" rx="56" ry="72" fill="none" stroke="${coll.c2}" stroke-opacity=".65" stroke-width="2.4" stroke-dasharray="10 12">
          <animateTransform attributeName="transform" type="rotate" from="0 80 96" to="360 80 96" dur="9s" repeatCount="indefinite"/>
        </ellipse>`);
    }
  }

  const body = `
    <g>
      <rect x="58" y="14" width="44" height="42" rx="4" fill="#2c2c31"/>
      <rect x="58" y="14" width="44" height="42" rx="4" fill="none" stroke="#000" stroke-opacity=".4"/>
      <rect x="66" y="30" width="8" height="6" fill="#e50924"><animate attributeName="opacity" values="1;.4;1" dur="3s" repeatCount="indefinite"/></rect>
      <rect x="86" y="30" width="8" height="6" fill="#e50924"><animate attributeName="opacity" values="1;.4;1" dur="3s" repeatCount="indefinite"/></rect>
      <rect x="70" y="44" width="20" height="3" fill="#1a1a1e"/>
      <rect x="56" y="58" width="48" height="58" rx="4" fill="#232327"/>
      <rect x="36" y="58" width="17" height="52" rx="4" fill="#1d1d21"/>
      <rect x="107" y="58" width="17" height="52" rx="4" fill="#1d1d21"/>
      <rect x="60" y="118" width="19" height="52" rx="4" fill="#19191d"/>
      <rect x="81" y="118" width="19" height="52" rx="4" fill="#19191d"/>
      <rect x="56" y="58" width="48" height="10" fill="#e50924" opacity=".22"/>
    </g>`;

  const front = frontItems.map((it) => {
    const coll = AC_COLLECTIONS[it.coll];
    if (it.cat === "particles") {
      let dots = "";
      const pts = [[30,40],[128,52],[44,120],[118,110],[70,10],[96,170],[40,170],[124,150]];
      pts.forEach((p, i) => {
        dots += `<rect x="${p[0]}" y="${p[1]}" width="5" height="5" rx="1" transform="rotate(45 ${p[0]} ${p[1]})" fill="${i % 2 ? coll.c1 : coll.c2}">
          <animate attributeName="opacity" values="1;.1;1" dur="${1.4 + (i % 4) * 0.5}s" repeatCount="indefinite"/>
          <animateTransform attributeName="transform" type="translate" values="0 0; 0 -10; 0 0" dur="${2.2 + (i % 3) * 0.6}s" repeatCount="indefinite"/>
        </rect>`;
      });
      return dots;
    }
    if (it.cat === "nametags") {
      return `<g><rect x="44" y="-2" width="72" height="17" rx="5" fill="#101013" stroke="${coll.c2}"/><text x="80" y="10.5" text-anchor="middle" font-family="Chakra Petch, sans-serif" font-weight="700" font-size="9" fill="${coll.c1}">${it.name.toUpperCase().slice(0, 13)}</text></g>`;
    }
    if (it.cat === "titles") {
      return `<g><path d="M40 178 L120 178 L112 188 L120 198 L40 198 L48 188 Z" fill="url(#tg)" /><text x="80" y="192" text-anchor="middle" font-family="Chakra Petch, sans-serif" font-weight="700" font-size="9.5" fill="#0c0c0d">${it.name.toUpperCase().slice(0, 13)}</text></g>`;
    }
    if (it.cat === "auras") {
      return `<circle cx="80" cy="96" r="64" fill="none" stroke="${coll.c1}" stroke-opacity=".3" stroke-width="1.6"><animate attributeName="stroke-opacity" values=".3;.08;.3" dur="2.8s" repeatCount="indefinite"/></circle>`;
    }
    if (it.cat === "effects") {
      return `<g><path d="M80 96 m-50 0 a50 50 0 1 1 50 50" fill="none" stroke="${coll.c1}" stroke-width="2.6" stroke-linecap="round" opacity=".85"><animateTransform attributeName="transform" type="rotate" from="0 80 96" to="360 80 96" dur="5s" repeatCount="indefinite"/></path></g>`;
    }
    return "";
  }).join("");

  return `<svg viewBox="0 0 160 210" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Character preview">
    <defs>
      <linearGradient id="tg" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#ff3347"/><stop offset="1" stop-color="#790014"/>
      </linearGradient>
    </defs>
    ${layers.join("")}
    ${body}
    ${front}
  </svg>`;
}

/* ---------- Helpers ---------- */

function acRarityTag(item) {
  const r = AC_RARITIES[item.rarity];
  return `<span class="rarity-tag" style="--rarity-color:${r.color};--rarity-glow:${r.glow}">${r.name}</span>`;
}

function acCoinIcon(size = 17) {
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <circle cx="12" cy="12" r="9" fill="#e50924"/>
    <circle cx="12" cy="12" r="6.4" fill="none" stroke="#ffd9dd" stroke-opacity=".55" stroke-width="1.4"/>
    <path d="M12 8.2 L13 11 L15.8 12 L13 13 L12 15.8 L11 13 L8.2 12 L11 11 Z" fill="#fff"/>
  </svg>`;
}

function acCategoryName(id) {
  const c = AC_CATEGORIES.find((c) => c.id === id);
  return c ? c.name : id;
}
