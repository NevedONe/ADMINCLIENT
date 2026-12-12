/* ============================================================
   ADMINCLIENT — Cosmetics data + 3D-rendered item artwork
   ============================================================ */

const AC_COLLECTIONS = {
  "admin-red": { name: "ADMIN RED",   bg: "linear-gradient(140deg,#220409,#0b0b0d)", glow: "rgba(229,9,36,.4)",  c1: "#ff3347", c2: "#e50924", c3: "#790014" },
  "void":      { name: "VOID COLLECTION", bg: "linear-gradient(140deg,#150525,#0a0a0c)", glow: "rgba(163,75,255,.4)", c1: "#c07dff", c2: "#a34bff", c3: "#4a1d8a" },
  "shadow":    { name: "SHADOW COLLECTION", bg: "linear-gradient(140deg,#131318,#0a0a0b)", glow: "rgba(120,120,140,.3)", c1: "#8f8f9d", c2: "#55555f", c3: "#232329" },
  "royal":     { name: "ROYAL COLLECTION", bg: "linear-gradient(140deg,#1d1403,#0b0a08)", glow: "rgba(255,176,32,.35)", c1: "#ffdd87", c2: "#ffb020", c3: "#8a5a00" },
  "blood":     { name: "BLOOD COLLECTION", bg: "linear-gradient(140deg,#1c0407,#0b0a0a)", glow: "rgba(196,15,36,.4)", c1: "#ff2d3f", c2: "#c40f24", c3: "#5c000d" },
  "inferno":   { name: "INFERNO COLLECTION", bg: "linear-gradient(140deg,#1f0a02,#0b0908)", glow: "rgba(255,90,31,.4)", c1: "#ffb020", c2: "#ff5a1f", c3: "#7a1f00" }
};

const GOLD = { hi: "#ffdd87", mid: "#ffb020", lo: "#8a5a00" };
const GOLD_LO = GOLD.lo;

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
  { id: "hats",           name: "Hats" },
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
  { id: "hats-golden-crown",  name: "Golden Crown",      cat: "hats",           coll: "royal",     rarity: "legendary", price: 4200 },
  { id: "hats-royal-crown",   name: "Royal Crown",       cat: "hats",           coll: "blood",     rarity: "epic",      price: 2600 },
  { id: "hats-top-hat",       name: "Top Hat",           cat: "hats",           coll: "shadow",    rarity: "rare",      price: 1500 },
  { id: "hats-witch-hat",     name: "Witch Hat",         cat: "hats",           coll: "void",      rarity: "epic",      price: 2400 },
  { id: "hats-devil-horns",   name: "Devil Horns",       cat: "hats",           coll: "inferno",   rarity: "rare",      price: 1800 },
  { id: "hats-headphones",    name: "Headphones",        cat: "hats",           coll: "admin-red", rarity: "rare",      price: 1400 },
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

/* ============================================================
   3D-style artwork engine
   Every item is rendered as shaded vector art: gradients for
   volume, specular highlights, soft drop shadows and glow.
   ============================================================ */

let acUidSeq = 0;

function acShade(hex, f) {
  const n = parseInt(hex.slice(1), 16);
  let r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  if (f >= 0) { r += (255 - r) * f; g += (255 - g) * f; b += (255 - b) * f; }
  else { r *= 1 + f; g *= 1 + f; b *= 1 + f; }
  return "rgb(" + Math.round(r) + "," + Math.round(g) + "," + Math.round(b) + ")";
}

function acDefs(u, c) {
  return `<defs>
    <linearGradient id="${u}-m" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${acShade(c.c2, .3)}"/>
      <stop offset=".5" stop-color="${c.c2}"/>
      <stop offset="1" stop-color="${c.c3}"/>
    </linearGradient>
    <linearGradient id="${u}-m2" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="${c.c3}"/>
      <stop offset=".45" stop-color="${c.c2}"/>
      <stop offset="1" stop-color="${acShade(c.c2, .28)}"/>
    </linearGradient>
    <radialGradient id="${u}-orb" cx=".35" cy=".3" r=".95">
      <stop offset="0" stop-color="#ffffff"/>
      <stop offset=".28" stop-color="${c.c1}"/>
      <stop offset=".65" stop-color="${c.c2}"/>
      <stop offset="1" stop-color="${c.c3}" stop-opacity=".1"/>
    </radialGradient>
    <linearGradient id="${u}-gold" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#ffe9a8"/>
      <stop offset=".45" stop-color="#ffb020"/>
      <stop offset="1" stop-color="#8a5a00"/>
    </linearGradient>
    <linearGradient id="${u}-gold2" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#ffefc0"/>
      <stop offset=".5" stop-color="#ffc046"/>
      <stop offset="1" stop-color="#a06a00"/>
    </linearGradient>
    <linearGradient id="${u}-steel" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#4a4a52"/>
      <stop offset=".5" stop-color="#232329"/>
      <stop offset="1" stop-color="#0c0c0e"/>
    </linearGradient>
    <filter id="${u}-bl" x="-70%" y="-70%" width="240%" height="240%">
      <feGaussianBlur stdDeviation="2.6"/>
    </filter>
    <filter id="${u}-bl2" x="-70%" y="-70%" width="240%" height="240%">
      <feGaussianBlur stdDeviation="1.1"/>
    </filter>
  </defs>`;
}

const acShadow = (u, cy = 71, rx = 28) =>
  `<ellipse cx="60" cy="${cy}" rx="${rx}" ry="4.6" fill="#000" opacity=".45" filter="url(#${u}-bl)"/>`;

const acGlow = (u, cx, cy, r, col) =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${col}" opacity=".55" filter="url(#${u}-bl)"/>`;

const acGem = (u, cx, cy, r, col) => `
  <radialGradient id="${u}-g${cx}" cx=".35" cy=".3" r="1">
    <stop offset="0" stop-color="#ffffff"/>
    <stop offset=".35" stop-color="${acShade(col, .25)}"/>
    <stop offset="1" stop-color="${acShade(col, -.45)}"/>
  </radialGradient>
  <circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#${u}-g${cx})" stroke="${acShade(col, -.6)}" stroke-width=".8"/>
  <circle cx="${cx - r * .3}" cy="${cy - r * .35}" r="${r * .22}" fill="#fff" opacity=".9"/>`;

/* ---------- Art builders (each returns body markup for 120x80) ---------- */

function artCape(u, c, o = {}) {
  const hem = o.wave
    ? "M26 62 L36 56 L44 66 L54 57 L64 68 L74 56 L84 64 L94 56"
    : "M28 62 L38 58 L48 64 L58 58 L68 64 L78 58 L92 61";
  return `
  ${acShadow(u)}
  <path d="M40 12 C36 24 30 42 24 60 ${o.wave ? "C36 54 44 64 56 54 C68 64 78 52 96 58 C88 40 84 24 80 12 Z" : "C34 44 30 52 28 62 L38 58 L48 64 L58 58 L68 64 L78 58 L92 61 C86 42 82 24 80 12 Z"}" fill="url(#${u}-m)" stroke="${acShade(c.c3, -.3)}" stroke-width="1"/>
  <path d="M42 16 C39 30 35 44 31 56 C35 54 38 56 41 54 C44 40 46 28 47 16 Z" fill="#000" opacity=".28"/>
  <path d="M78 16 C81 30 85 44 89 56 C85 54 82 56 79 54 C76 40 74 28 73 16 Z" fill="#000" opacity=".2"/>
  <path d="M52 14 C51 30 50 44 49 58 L54 56 C56 42 57 28 57 14 Z" fill="#000" opacity=".22"/>
  <path d="M40 12 L80 12 L79 20 L41 20 Z" fill="${acShade(c.c1, -.15)}"/>
  <path d="M40 12 L80 12 L79.6 15 L40.4 15 Z" fill="${acShade(c.c1, .35)}" opacity=".8"/>
  <circle cx="60" cy="16" r="4.6" fill="url(#${u}-gold2)" stroke="${acShade(GOLD_LO, -.4)}" stroke-width=".8"/>
  <circle cx="58.6" cy="14.6" r="1.3" fill="#fff" opacity=".85"/>
  ${o.emblem === "A" ? `<path d="M52 46 L60 26 L68 46 L64.4 46 L60 33.5 L55.6 46 Z" fill="#0a0a0b"/><rect x="55" y="41" width="10" height="3" fill="#0a0a0b"/>` : ""}
  ${o.emblem === "crown" ? `<path d="M50 44 L47 32 L55 38 L60 28 L65 38 L73 32 L70 44 Z" fill="url(#${u}-gold)"/><rect x="50" y="44" width="20" height="4" fill="url(#${u}-gold)" stroke="${GOLD_LO}"/>` : ""}
  ${o.emblem === "diamond" ? `<path d="M60 28 L70 40 L60 52 L50 40 Z" fill="url(#${u}-m2)" stroke="${c.c1}" stroke-width="1"/><path d="M60 28 L70 40 L60 40 Z" fill="#fff" opacity=".18"/>` : ""}
  ${o.emblem === "flame" ? `<path d="M60 26 C66 34 68 40 64 48 C68 44 70 40 70 44 C70 52 62 56 60 56 C58 56 50 52 50 44 C50 38 54 34 55 30 C56 36 58 38 59 38 C58 32 59 28 60 26 Z" fill="url(#${u}-m2)" stroke="${c.c1}" stroke-width=".8"/>` : ""}
  ${o.emblem === "cross" ? `<rect x="57" y="30" width="6" height="22" fill="${acShade(c.c1, .1)}"/><rect x="51" y="36" width="18" height="6" fill="${acShade(c.c1, .1)}"/><rect x="57" y="30" width="2.2" height="22" fill="#fff" opacity=".25"/>` : ""}`;
}

function artWings(u, c) {
  return `
  ${acShadow(u, 72, 34)}
  <path d="M58 30 C42 10 16 8 8 20 C18 22 22 32 16 44 C28 38 34 46 30 58 C40 50 48 56 46 66 C54 60 58 48 58 38 Z" fill="url(#${u}-m)" stroke="${acShade(c.c3, -.25)}" stroke-width="1"/>
  <path d="M62 30 C78 10 104 8 112 20 C102 22 98 32 104 44 C92 38 86 46 90 58 C80 50 72 56 74 66 C66 60 62 48 62 38 Z" fill="url(#${u}-m)" stroke="${acShade(c.c3, -.25)}" stroke-width="1"/>
  <path d="M54 34 C44 22 28 18 20 24 C26 28 28 36 25 44 C32 40 37 46 36 54 C42 48 48 50 50 58" fill="none" stroke="${acShade(c.c2, -.35)}" stroke-width="1.6" opacity=".8"/>
  <path d="M66 34 C76 22 92 18 100 24 C94 28 92 36 95 44 C88 40 83 46 84 54 C78 48 72 50 70 58" fill="none" stroke="${acShade(c.c2, -.35)}" stroke-width="1.6" opacity=".8"/>
  <path d="M58 32 C48 18 30 12 16 18" fill="none" stroke="${acShade(c.c1, .3)}" stroke-width="1.4" opacity=".7"/>
  <path d="M62 32 C72 18 90 12 104 18" fill="none" stroke="${acShade(c.c1, .3)}" stroke-width="1.4" opacity=".7"/>
  <path d="M58 30 C50 40 48 54 50 64" fill="none" stroke="#000" stroke-width="2" opacity=".5"/>
  <path d="M62 30 C70 40 72 54 70 64" fill="none" stroke="#000" stroke-width="2" opacity=".5"/>`;
}

function artGoldenCrown(u, c) {
  return `
  ${acShadow(u)}
  <path d="M28 54 L24 26 L40 40 L60 18 L80 40 L96 26 L92 54 Z" fill="url(#${u}-gold)" stroke="${GOLD_LO}" stroke-width="1"/>
  <rect x="27" y="52" width="66" height="14" rx="3.5" fill="url(#${u}-gold)" stroke="${GOLD_LO}" stroke-width="1"/>
  <rect x="27" y="52" width="66" height="3.4" rx="1.7" fill="#fff" opacity=".28"/>
  <path d="M24 26 L40 40 L60 18 L80 40 L96 26 L92 29 L80 43 L60 22 L40 43 L28 29 Z" fill="#fff" opacity=".2"/>
  ${acGem(u, 24, 26, 4.2, "#e50924")}
  ${acGem(u, 60, 18, 5, "#e50924")}
  ${acGem(u, 96, 26, 4.2, "#e50924")}
  ${acGem(u, 44, 59, 3.4, "#e50924")}
  ${acGem(u, 76, 59, 3.4, "#e50924")}
  <rect x="52" y="56.5" width="16" height="6" rx="1.4" fill="${acShade(GOLD_LO, .15)}"/>
  <path d="M52 56.5 L56 56.5 L54 62.5 L50 62.5 Z" fill="url(#${u}-gold2)"/>
  <path d="M68 56.5 L64 56.5 L66 62.5 L70 62.5 Z" fill="url(#${u}-gold2)"/>`;
}

function artRoyalCrown(u, c) {
  return `
  ${acShadow(u)}
  <path d="M28 54 L24 26 L40 40 L60 18 L80 40 L96 26 L92 54 Z" fill="url(#${u}-m)" stroke="${acShade(c.c3, -.35)}" stroke-width="1"/>
  <rect x="27" y="52" width="66" height="14" rx="3.5" fill="url(#${u}-m)" stroke="${acShade(c.c3, -.35)}" stroke-width="1"/>
  <rect x="27" y="52" width="66" height="3.4" rx="1.7" fill="#fff" opacity=".18"/>
  <path d="M27 52 L93 52 L93 55 L27 55 Z" fill="url(#${u}-gold)"/>
  <path d="M27 63 L93 63 L93 66 L27 66 Z" fill="url(#${u}-gold)" opacity=".85"/>
  <path d="M24 26 L40 40 L60 18 L80 40 L96 26 L92 29 L80 43 L60 22 L40 43 L28 29 Z" fill="#fff" opacity=".16"/>
  ${acGem(u, 60, 18, 5, "#ffdd87")}
  ${acGem(u, 44, 59, 3.4, "#ffdd87")}
  ${acGem(u, 76, 59, 3.4, "#ffdd87")}
  <path d="M52 55 L56 55 L54 61 L50 61 Z" fill="url(#${u}-gold)"/>
  <path d="M68 55 L64 55 L66 61 L70 61 Z" fill="url(#${u}-gold)"/>`;
}

function artTopHat(u, c) {
  return `
  ${acShadow(u, 72, 34)}
  <ellipse cx="60" cy="63" rx="36" ry="9.5" fill="url(#${u}-steel)" stroke="#000" stroke-width="1"/>
  <ellipse cx="60" cy="61.5" rx="36" ry="9.5" fill="#1c1c20"/>
  <ellipse cx="60" cy="61.5" rx="30" ry="7" fill="#101014" opacity=".7"/>
  <path d="M42 18 C42 40 42 52 43 60 L77 60 C78 52 78 40 78 18 Z" fill="url(#${u}-steel)"/>
  <path d="M42 18 C43 15 46 13 50 12.5 L70 12.5 C74 13 77 15 78 18 Z" fill="#33333a"/>
  <ellipse cx="60" cy="18" rx="18" ry="5.5" fill="#26262c" stroke="#0a0a0c" stroke-width="1"/>
  <ellipse cx="60" cy="17" rx="14" ry="3.6" fill="#34343c" opacity=".8"/>
  <path d="M42.6 46 L77.4 46 L77 56 L43 56 Z" fill="url(#${u}-m)"/>
  <path d="M42.6 46 L77.4 46 L77.2 48.4 L42.8 48.4 Z" fill="${acShade(c.c1, .3)}" opacity=".8"/>
  <rect x="53" y="45" width="14" height="12" rx="1.5" fill="none" stroke="url(#${u}-gold)" stroke-width="2.4"/>
  <rect x="57.5" y="49" width="5" height="4" fill="url(#${u}-gold)"/>
  <path d="M46 18 C45.6 32 45.8 46 46.4 58 L49 58 C48.2 46 48 32 48.4 18 Z" fill="#fff" opacity=".14"/>`;
}

function artWitchHat(u, c) {
  return `
  ${acShadow(u, 72, 34)}
  <ellipse cx="60" cy="64" rx="38" ry="10" fill="url(#${u}-m)" stroke="${acShade(c.c3, -.35)}" stroke-width="1"/>
  <ellipse cx="60" cy="62.4" rx="38" ry="10" fill="${acShade(c.c2, .12)}"/>
  <ellipse cx="60" cy="62.4" rx="27" ry="6.4" fill="${acShade(c.c3, -.15)}" opacity=".85"/>
  <path d="M46 60 C46 44 50 26 62 12 C64 10 67 9 70 10 C66 12 64 16 66 18 C60 26 58 42 58 60 Z" fill="url(#${u}-m)" stroke="${acShade(c.c3, -.3)}" stroke-width="1"/>
  <path d="M62 12 C64 10 67 9 70 10 C66 12 64 16 66 18 C63 22 61.6 28 61 34 C59.4 26 60 18 62 12 Z" fill="${acShade(c.c1, .3)}" opacity=".8"/>
  <path d="M46 60 C46 50 47 42 49 36 C52 40 56 42 58 42 C57 48 57 54 57.6 60 Z" fill="#000" opacity=".22"/>
  <rect x="53.5" y="47" width="13" height="13" rx="2" fill="none" stroke="url(#${u}-gold)" stroke-width="2.6"/>
  <rect x="58" y="51" width="4.6" height="5" fill="url(#${u}-gold)"/>
  <path d="M46 60 C50 63 70 63 74 60" fill="none" stroke="${acShade(c.c3, -.3)}" stroke-width="1.4" opacity=".8"/>`;
}

function artDevilHorns(u, c) {
  return `
  ${acShadow(u, 71, 26)}
  <path d="M44 62 C36 62 32 56 32 48 C32 34 40 20 54 12 C48 24 46 34 48 44 C49 52 50 58 48 61 Z" fill="url(#${u}-m)" stroke="${acShade(c.c3, -.3)}" stroke-width="1"/>
  <path d="M76 62 C84 62 88 56 88 48 C88 34 80 20 66 12 C72 24 74 34 72 44 C71 52 70 58 72 61 Z" fill="url(#${u}-m)" stroke="${acShade(c.c3, -.3)}" stroke-width="1"/>
  <path d="M54 12 C48 24 46 34 48 44 C49 50 49.6 55 48.8 59.6 C46.6 56 45 50 44.6 44 C44.2 34 47 22 54 12 Z" fill="#fff" opacity=".16"/>
  <path d="M66 12 C72 24 74 34 72 44 C71 50 70.4 55 71.2 59.6 C73.4 56 75 50 75.4 44 C75.8 34 73 22 66 12 Z" fill="#fff" opacity=".12"/>
  <path d="M32 48 C32 38 36 28 44 20 C40 30 38 40 39 48 C39.6 53 41 58 44 61 C38 62 32 56 32 48 Z" fill="#000" opacity=".3"/>
  <path d="M88 48 C88 38 84 28 76 20 C80 30 82 40 81 48 C80.4 53 79 58 76 61 C82 62 88 56 88 48 Z" fill="#000" opacity=".3"/>
  <path d="M44 63 C52 66 68 66 76 63" fill="none" stroke="${acShade(c.c3, -.2)}" stroke-width="3" stroke-linecap="round" opacity=".9"/>`;
}

function artHeadphones(u, c) {
  return `
  ${acShadow(u, 72, 26)}
  <path d="M34 52 C32 24 46 10 60 10 C74 10 88 24 86 52" fill="none" stroke="url(#${u}-steel)" stroke-width="7" stroke-linecap="round"/>
  <path d="M34 52 C32 24 46 10 60 10 C74 10 88 24 86 52" fill="none" stroke="#4a4a52" stroke-width="2" stroke-linecap="round" opacity=".7"/>
  <ellipse cx="32" cy="56" rx="11" ry="15" fill="url(#${u}-steel)" stroke="#000" stroke-width="1"/>
  <ellipse cx="88" cy="56" rx="11" ry="15" fill="url(#${u}-steel)" stroke="#000" stroke-width="1"/>
  <ellipse cx="32" cy="56" rx="6.4" ry="10" fill="url(#${u}-m)"/>
  <ellipse cx="88" cy="56" rx="6.4" ry="10" fill="url(#${u}-m)"/>
  <ellipse cx="32" cy="56" rx="6.4" ry="10" fill="none" stroke="${acShade(c.c1, .25)}" stroke-width="1.2" opacity=".8"/>
  <ellipse cx="88" cy="56" rx="6.4" ry="10" fill="none" stroke="${acShade(c.c1, .25)}" stroke-width="1.2" opacity=".8"/>
  ${acGlow(u, 32, 56, 7, c.c2)}
  ${acGlow(u, 88, 56, 7, c.c2)}
  <ellipse cx="32" cy="50" rx="4" ry="5.6" fill="#fff" opacity=".22"/>
  <ellipse cx="88" cy="50" rx="4" ry="5.6" fill="#fff" opacity=".22"/>
  <path d="M52 11 C48 13 45 16 43 20" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity=".4"/>`;
}

function artAuraRing(u, c) {
  return `
  <ellipse cx="60" cy="40" rx="36" ry="21" fill="none" stroke="${c.c2}" stroke-width="6" opacity=".45" filter="url(#${u}-bl)"/>
  <ellipse cx="60" cy="40" rx="36" ry="21" fill="none" stroke="url(#${u}-m2)" stroke-width="3.4"/>
  <ellipse cx="60" cy="40" rx="36" ry="21" fill="none" stroke="${acShade(c.c1, .35)}" stroke-width="1.2" opacity=".9"/>
  <ellipse cx="60" cy="40" rx="26" ry="14.5" fill="none" stroke="${c.c2}" stroke-width="1.2" opacity=".5"/>
  <path d="M60 19 A36 21 0 0 1 92 33" fill="none" stroke="#fff" stroke-width="1.6" opacity=".5"/>
  ${acGem(u, 60, 19, 2.6, c.c1)}
  ${acGem(u, 92, 40, 2.2, c.c1)}
  ${acGem(u, 28, 40, 2.2, c.c1)}`;
}

function artHalo(u) {
  return `
  <ellipse cx="60" cy="38" rx="34" ry="12" fill="none" stroke="#ffb020" stroke-width="7" opacity=".4" filter="url(#${u}-bl)"/>
  <ellipse cx="60" cy="36" rx="34" ry="12" fill="none" stroke="url(#${u}-gold)" stroke-width="4.6"/>
  <ellipse cx="60" cy="36" rx="34" ry="12" fill="none" stroke="#fff6d8" stroke-width="1.2" opacity=".85"/>
  <path d="M30 32 A34 12 0 0 1 60 24" fill="none" stroke="#fff" stroke-width="1.8" opacity=".6"/>
  ${acGem(u, 60, 24, 3, "#ffdd87")}
  ${acGem(u, 90, 33, 2.4, "#ffdd87")}
  ${acGem(u, 30, 33, 2.4, "#ffdd87")}
  <circle cx="46" cy="52" r="1.4" fill="#ffdd87" opacity=".8"/>
  <circle cx="76" cy="55" r="1.1" fill="#ffdd87" opacity=".7"/>`;
}

function artParticles(u, c, spread) {
  const pts = spread || [[30, 30, 7], [78, 20, 5], [94, 44, 8], [46, 52, 5], [64, 62, 6], [22, 56, 4]];
  return pts.map(([x, y, r], i) =>
    acGlow(u, x, y, r * 1.7, c.c2) +
    `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#${u}-orb)"/>` +
    `<circle cx="${x - r * .3}" cy="${y - r * .35}" r="${r * .2}" fill="#fff"/>` +
    (i === 0 ? `<path d="M${x - r * 2.4} ${y + r * 1.2} l-3 4 l4.4 -1.6 l1.8 4 l1 -4.6 l4.6 .8 l-3.6 -3 Z" fill="${c.c1}" opacity=".8"/>` : "")
  ).join("");
}

function artEmote(u, c, pose) {
  const armL = pose === "victory" ? "M50 38 L40 22" : pose === "wave" ? "M50 38 L38 32" : pose === "bow" ? "M50 38 L44 48" : "M50 38 L38 40";
  const armR = pose === "victory" ? "M70 38 L80 22" : pose === "wave" ? "M70 38 L82 24" : pose === "bow" ? "M70 38 L78 48" : "M70 38 L82 40";
  return `
  ${acShadow(u, 70, 20)}
  <rect x="49" y="14" width="22" height="20" rx="2.5" fill="url(#${u}-steel)" stroke="#000"/>
  <rect x="53" y="30" width="4" height="4" fill="#e50924"/><rect x="63" y="30" width="4" height="4" fill="#e50924"/>
  <rect x="57" y="37" width="6" height="2" fill="#141418"/>
  <rect x="50" y="35" width="20" height="22" rx="2" fill="url(#${u}-m)" stroke="${acShade(c.c3, -.3)}"/>
  <rect x="50" y="35" width="20" height="4.5" fill="${acShade(c.c1, .2)}" opacity=".7"/>
  <path d="${armL}" stroke="url(#${u}-m)" stroke-width="6.5" stroke-linecap="round"/>
  <path d="${armR}" stroke="url(#${u}-m)" stroke-width="6.5" stroke-linecap="round"/>
  <rect x="51" y="57" width="8" height="12" rx="1.5" fill="${acShade(c.c3, -.15)}"/>
  <rect x="61" y="57" width="8" height="12" rx="1.5" fill="${acShade(c.c3, -.15)}"/>
  ${pose === "victory" ? `<path d="M36 18 L40 14 L39 20 Z" fill="${c.c1}"/><path d="M84 18 L80 14 L81 20 Z" fill="${c.c1}"/>` : ""}
  ${pose === "wave" ? `<path d="M80 20 C84 16 88 15 91 17" fill="none" stroke="${c.c1}" stroke-width="1.6" opacity=".7"/><path d="M84 12 l2 -3 l1 3 l3 1 l-3 1 l-1 3 l-2 -3 l-3 -1 Z" fill="${c.c1}"/>` : ""}
  ${pose === "bow" ? `<path d="M80 44 C88 42 92 46 92 52 C92 58 88 62 82 62" fill="none" stroke="${c.c1}" stroke-width="2"/><path d="M80 44 L92 52 L80 62" fill="none" stroke="${acShade(c.c1, .3)}" stroke-width="1.4"/>` : ""}
  ${pose === "roar" ? `<path d="M36 34 C28 30 24 24 24 16 C30 20 34 24 36 28 Z" fill="${c.c1}" opacity=".85"/><path d="M84 34 C92 30 96 24 96 16 C90 20 86 24 84 28 Z" fill="${c.c1}" opacity=".85"/>` : ""}`;
}

function artNametag(u, c) {
  return `
  ${acShadow(u, 68, 34)}
  <rect x="16" y="30" width="90" height="26" rx="6" fill="#000" opacity=".55"/>
  <rect x="14" y="26" width="90" height="26" rx="6" fill="url(#${u}-m)" stroke="${acShade(c.c3, -.25)}" stroke-width="1.2"/>
  <rect x="14" y="26" width="90" height="8" rx="4" fill="#fff" opacity=".14"/>
  <rect x="10" y="30" width="6" height="18" rx="2" fill="${acShade(c.c3, -.2)}"/>
  <rect x="102" y="30" width="6" height="18" rx="2" fill="${acShade(c.c3, -.2)}"/>
  ${acGem(u, 20, 39, 2.6, c.c1)}
  ${acGem(u, 98, 39, 2.6, c.c1)}`;
}

function artTitle(u, c) {
  return `
  ${acShadow(u, 68, 34)}
  <path d="M12 28 L4 40 L12 52 Z" fill="${acShade(c.c3, -.3)}"/>
  <path d="M108 28 L116 40 L108 52 Z" fill="${acShade(c.c3, -.3)}"/>
  <rect x="12" y="27" width="96" height="26" rx="2.5" fill="url(#${u}-m)" stroke="${acShade(c.c3, -.3)}" stroke-width="1"/>
  <rect x="12" y="27" width="96" height="7" rx="2" fill="#fff" opacity=".16"/>
  <rect x="12" y="49" width="96" height="4" fill="#000" opacity=".3"/>
  <path d="M12 28 L4 40 L12 52 L16 49 L16 31 Z" fill="${acShade(c.c2, .1)}"/>
  <path d="M108 28 L116 40 L108 52 L104 49 L104 31 Z" fill="${acShade(c.c2, .1)}"/>
  <rect x="56" y="24" width="8" height="4" rx="1" fill="url(#${u}-gold)"/>`;
}

function artSlash(u, c) {
  return `
  <path d="M22 62 C44 52 72 36 100 16" fill="none" stroke="${c.c2}" stroke-width="10" stroke-linecap="round" opacity=".4" filter="url(#${u}-bl)"/>
  <path d="M22 62 C44 52 72 36 100 16" fill="none" stroke="url(#${u}-m2)" stroke-width="6" stroke-linecap="round"/>
  <path d="M24 61 C46 51 72 36 98 18" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".9"/>
  ${acGem(u, 22, 62, 3.4, c.c1)}
  ${acGem(u, 100, 16, 3.4, c.c1)}
  <path d="M34 44 l4 -5 l-.6 5.4 l5 1 l-5 1.4 l.6 5 l-4 -4.6 l-4.6 1.4 Z" fill="${c.c1}" opacity=".8"/>`;
}

function artRift(u, c) {
  return `
  <ellipse cx="60" cy="40" rx="26" ry="30" fill="#150525" opacity=".65" filter="url(#${u}-bl)"/>
  <path d="M60 8 C55 22 66 30 58 44 C52 56 62 64 60 72" fill="none" stroke="${c.c2}" stroke-width="9" stroke-linecap="round" opacity=".4" filter="url(#${u}-bl)"/>
  <path d="M60 8 C55 22 66 30 58 44 C52 56 62 64 60 72" fill="none" stroke="url(#${u}-m2)" stroke-width="4.4" stroke-linecap="round"/>
  <path d="M60 10 C56 22 65 30 59 43 C54 54 61 62 60 70" fill="none" stroke="#e9d5ff" stroke-width="1.6" stroke-linecap="round" opacity=".9"/>
  ${acGem(u, 60, 8, 3.4, c.c1)}
  ${acGem(u, 60, 72, 3.4, c.c1)}
  <circle cx="44" cy="30" r="1.6" fill="${c.c1}" opacity=".8"/>
  <circle cx="78" cy="52" r="1.6" fill="${c.c1}" opacity=".8"/>`;
}

function artBurst(u, c) {
  return `
  ${acGlow(u, 60, 40, 20, c.c2)}
  <circle cx="60" cy="40" r="11" fill="url(#${u}-orb)"/>
  <circle cx="56.4" cy="36.4" r="2.6" fill="#fff" opacity=".95"/>
  ${[[60, 14], [60, 66], [34, 40], [86, 40], [42, 22], [78, 58]].map(([x, y], i) =>
    `<path d="M60 40 L${x} ${y}" stroke="${c.c2}" stroke-width="${i < 4 ? 3.4 : 2}" stroke-linecap="round" opacity=".55"/>
     <circle cx="${x}" cy="${y}" r="${i < 4 ? 4.6 : 3.2}" fill="url(#${u}-orb)"/>`
  ).join("")}
  <circle cx="47" cy="50" r="2" fill="${c.c1}" opacity=".8"/>
  <circle cx="74" cy="28" r="2" fill="${c.c1}" opacity=".8"/>`;
}

function artFlair(u, c) {
  const spark = (x, y, s, col) =>
    `<path d="M${x} ${y - s} C${x + s * .18} ${y - s * .3} ${x + s * .3} ${y - s * .18} ${x + s} ${y} C${x + s * .3} ${y + s * .18} ${x + s * .18} ${y + s * .3} ${x} ${y + s} C${x - s * .18} ${y + s * .3} ${x - s * .3} ${y + s * .18} ${x - s} ${y} C${x - s * .3} ${y - s * .18} ${x - s * .18} ${y - s * .3} ${x} ${y - s} Z" fill="${col}"/>`;
  return `
  ${acGlow(u, 60, 40, 16, "#ffb020")}
  <circle cx="60" cy="40" r="9" fill="url(#${u}-gold2)"/>
  <circle cx="57" cy="37" r="2.4" fill="#fff" opacity=".95"/>
  ${spark(60, 40, 15, "#ffefc0")}
  ${spark(30, 24, 7, "#ffb020")}
  ${spark(92, 28, 6, "#ffb020")}
  ${spark(36, 58, 5.4, "#ffdd87")}
  ${spark(86, 56, 7.4, "#ffb020")}
  ${spark(60, 16, 4.6, "#ffefc0")}`;
}

function acArtBody(item, u) {
  const c = AC_COLLECTIONS[item.coll] || AC_COLLECTIONS["admin-red"];
  switch (item.id) {
    case "cape-admin-order":  return artCape(u, c, { emblem: "A" });
    case "cape-crimson":      return artCape(u, c, { emblem: "cross" });
    case "cape-royal":        return artCape(u, c, { emblem: "crown" });
    case "cape-shadow":       return artCape(u, c, {});
    case "cape-voidweaver":   return artCape(u, c, { emblem: "diamond" });
    case "cape-ember":        return artCape(u, c, { emblem: "flame" });
    case "acape-pulse":       return artCape(u, c, { emblem: "A", wave: true });
    case "acape-voiddrift":   return artCape(u, c, { emblem: "diamond", wave: true });
    case "acape-infernoflow": return artCape(u, c, { emblem: "flame", wave: true });

    case "wings-bloodwing":
    case "wings-voidseraph":
    case "wings-royal":
    case "wings-ashen":
    case "wings-phoenix":     return artWings(u, c);

    case "hats-golden-crown": return artGoldenCrown(u, c);
    case "hats-royal-crown":  return artRoyalCrown(u, c);
    case "hats-top-hat":      return artTopHat(u, c);
    case "hats-witch-hat":    return artWitchHat(u, c);
    case "hats-devil-horns":  return artDevilHorns(u, c);
    case "hats-headphones":   return artHeadphones(u, c);

    case "aura-goldenhalo":   return artHalo(u);
    case "aura-crimson":      return artAuraRing(u, c);
    case "aura-void":         return artAuraRing(u, c);
    case "aura-phantom":      return artAuraRing(u, c);
    case "aura-hellfire":     return artAuraRing(u, c);

    case "part-embertrail":    return artParticles(u, c, [[30, 32, 7], [80, 22, 5], [96, 48, 8], [48, 54, 5], [66, 64, 6], [24, 58, 4]]);
    case "part-voidspecks":    return artParticles(u, c, [[26, 24, 5], [70, 34, 4], [92, 24, 6], [46, 46, 4], [84, 60, 5], [60, 56, 4], [34, 62, 3.4]]);
    case "part-crimsonsparks": return artParticles(u, c);
    case "part-royaldust":     return artParticles(u, c, [[32, 26, 6], [80, 20, 5], [96, 46, 7], [44, 50, 5], [64, 60, 6], [24, 56, 4]]);

    case "emote-victory":     return artEmote(u, c, "victory");
    case "emote-shadowbow":   return artEmote(u, c, "bow");
    case "emote-royalwave":   return artEmote(u, c, "wave");
    case "emote-infernoroar": return artEmote(u, c, "roar");

    case "fx-crimsonslash":   return artSlash(u, c);
    case "fx-voidrift":       return artRift(u, c);
    case "fx-emberburst":     return artBurst(u, c);
    case "fx-royalflair":     return artFlair(u, c);

    case "tag-admin":
    case "tag-void":
    case "tag-royal":
    case "tag-blood":         return artNametag(u, c);

    case "title-admin":
    case "title-voidborn":
    case "title-shadowwalker":
    case "title-bloodchamp":  return artTitle(u, c);

    default:                  return artCape(u, c, {});
  }
}

/* ---------- Public render helpers ---------- */

function acItemText(item) {
  if (item.cat === "nametags") {
    return `<text x="59" y="43" text-anchor="middle" font-family="Chakra Petch, sans-serif" font-weight="700" font-size="10.5" letter-spacing="1.2" fill="#ffffff">${item.name.toUpperCase().slice(0, 14)}</text>`;
  }
  if (item.cat === "titles") {
    return `<text x="60" y="44.5" text-anchor="middle" font-family="Chakra Petch, sans-serif" font-weight="700" font-size="10.5" letter-spacing="1" fill="#ffffff">${item.name.toUpperCase().slice(0, 14)}</text>`;
  }
  return "";
}

function acCosmeticSVG(item) {
  const u = "ac" + (++acUidSeq);
  const c = AC_COLLECTIONS[item.coll] || AC_COLLECTIONS["admin-red"];
  let art = acDefs(u, c) + acArtBody(item, u) + acItemText(item);
  return `<svg class="cosmetic-svg" viewBox="0 0 120 80" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${item.name}">${art}</svg>`;
}

function acHatLayer(item, u) {
  const c = AC_COLLECTIONS[item.coll] || AC_COLLECTIONS["admin-red"];
  return { defs: acDefs(u, c), body: `<g transform="translate(41 10) scale(0.62)">${acArtBody(item, u)}</g>` };
}

/* ---------- Minecraft skin stage (real skin render + cosmetic overlays) ---------- */

const AC_SKIN_LAYER_CLASS = {
  hats: "hat", nametags: "nametag", titles: "title",
  particles: "around", effects: "around", auras: "around"
};

function acSkinLayerSVG(item) {
  const u = "acs" + (++acUidSeq);
  const c = AC_COLLECTIONS[item.coll] || AC_COLLECTIONS["admin-red"];
  const cls = AC_SKIN_LAYER_CLASS[item.cat] || "around";
  return `<svg class="skin-layer ${cls}" viewBox="0 0 120 80" aria-hidden="true">${acDefs(u, c)}${acArtBody(item, u)}${acItemText(item)}</svg>`;
}

function acSkinBackSVG(item) {
  const u = "acb" + (++acUidSeq);
  const c = AC_COLLECTIONS[item.coll] || AC_COLLECTIONS["admin-red"];
  return `<svg class="skin-back" viewBox="0 0 120 80" aria-hidden="true">${acDefs(u, c)}${acArtBody(item, u)}</svg>`;
}

function acSkinStageHTML(name, behindItem, frontItems = []) {
  const back = behindItem ? acSkinBackSVG(behindItem) : "";
  const front = frontItems.map((it) => acSkinLayerSVG(it)).join("");
  const safe = String(name).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
  return `<div class="skin-stage">${back}<div class="skin-figure"><img class="skin-render" src="https://mc-heads.net/body/${encodeURIComponent(name)}" alt="Minecraft-Skin von ${safe}">${front}</div></div>`;
}

/* ---------- Blocky character preview (store / profile) ---------- */

function acCharacterSVG(behindItem, frontItems = []) {
  const layers = [];
  let defs = "";

  if (behindItem) {
    const c = AC_COLLECTIONS[behindItem.coll];
    const u = "acb" + (++acUidSeq);
    defs += acDefs(u, c);
    if (behindItem.cat === "wings") {
      layers.push(`<g transform="translate(20 34)">${artWings(u, c).replace(acShadow(u, 72, 34), "")}</g>`);
    } else if (behindItem.cat === "capes" || behindItem.cat === "animated-capes") {
      layers.push(`
        <g transform="translate(30 46)">
          <path d="M18 6 L82 6 L80 76 L64 66 L50 80 L36 66 L20 76 Z" fill="url(#${u}-m)" stroke="${acShade(c.c3, -.3)}" stroke-width="1"/>
          <path d="M18 6 L82 6 L81 20 L19 20 Z" fill="${acShade(c.c1, .2)}" opacity=".5"/>
          <path d="M30 10 C27 30 24 50 22 68" fill="#000" opacity=".25"/>
          <path d="M60 10 C62 30 64 50 66 68" fill="#000" opacity=".2"/>
        </g>`);
    } else if (behindItem.cat === "auras") {
      layers.push(`<g transform="translate(20 56) scale(1.0)">
        <ellipse cx="60" cy="40" rx="36" ry="21" fill="none" stroke="${c.c2}" stroke-width="6" opacity=".4" filter="url(#${u}-bl)"/>
        <ellipse cx="60" cy="40" rx="36" ry="21" fill="none" stroke="${c.c1}" stroke-width="2" opacity=".6"/>
      </g>`);
    }
  }

  const body = `
    <g>
      <rect x="58" y="14" width="44" height="42" rx="4" fill="#2c2c31"/>
      <rect x="58" y="14" width="44" height="42" rx="4" fill="none" stroke="#000" stroke-opacity=".4"/>
      <rect x="66" y="30" width="8" height="6" fill="#e50924"/>
      <rect x="86" y="30" width="8" height="6" fill="#e50924"/>
      <rect x="70" y="44" width="20" height="3" fill="#1a1a1e"/>
      <rect x="56" y="58" width="48" height="58" rx="4" fill="#232327"/>
      <rect x="36" y="58" width="17" height="52" rx="4" fill="#1d1d21"/>
      <rect x="107" y="58" width="17" height="52" rx="4" fill="#1d1d21"/>
      <rect x="60" y="118" width="19" height="52" rx="4" fill="#19191d"/>
      <rect x="81" y="118" width="19" height="52" rx="4" fill="#19191d"/>
      <rect x="56" y="58" width="48" height="10" fill="#e50924" opacity=".22"/>
    </g>`;

  const front = frontItems.map((it) => {
    const c = AC_COLLECTIONS[it.coll];
    if (it.cat === "hats") {
      const u = "acf" + (++acUidSeq);
      const h = acHatLayer(it, u);
      defs += h.defs;
      return h.body;
    }
    const u = "acf" + (++acUidSeq);
    defs += acDefs(u, c);
    if (it.cat === "particles") {
      const pts = [[36, 44], [122, 56], [48, 118], [116, 108], [80, 14], [96, 168], [44, 168], [124, 148]];
      return pts.map(([x, y], i) =>
        acGlow(u, x, y, i % 2 ? 7 : 9, c.c2) +
        `<circle cx="${x}" cy="${y}" r="${i % 2 ? 4 : 5.4}" fill="url(#${u}-orb)"/>`
      ).join("");
    }
    if (it.cat === "nametags") {
      return `<g><rect x="46" y="0" width="68" height="17" rx="3.5" fill="#000" opacity=".55"/><rect x="44" y="-2" width="68" height="17" rx="3.5" fill="url(#${u}-m)" stroke="${acShade(c.c3, -.25)}"/><text x="78" y="10" text-anchor="middle" font-family="Chakra Petch, sans-serif" font-weight="700" font-size="9" fill="#fff">${it.name.toUpperCase().slice(0, 13)}</text></g>`;
    }
    if (it.cat === "titles") {
      return `<g><rect x="40" y="178" width="80" height="20" rx="2" fill="url(#${u}-m)" stroke="${acShade(c.c3, -.3)}"/><rect x="40" y="178" width="80" height="5" rx="2" fill="#fff" opacity=".16"/><text x="80" y="192" text-anchor="middle" font-family="Chakra Petch, sans-serif" font-weight="700" font-size="9.5" fill="#fff">${it.name.toUpperCase().slice(0, 13)}</text></g>`;
    }
    if (it.cat === "auras") {
      return `<ellipse cx="80" cy="96" rx="62" ry="72" fill="none" stroke="${c.c2}" stroke-width="5" opacity=".3" filter="url(#${u}-bl)"/>
              <ellipse cx="80" cy="96" rx="62" ry="72" fill="none" stroke="${c.c1}" stroke-width="1.6" opacity=".45"/>`;
    }
    if (it.cat === "effects") {
      return [[80, 26], [146, 96], [80, 166], [14, 96]].map(([x, y]) =>
        acGlow(u, x, y, 10, c.c2) + `<circle cx="${x}" cy="${y}" r="5.5" fill="url(#${u}-orb)"/>`
      ).join("");
    }
    return "";
  }).join("");

  return `<svg viewBox="0 0 160 210" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Character preview">${defs}${layers.join("")}${body}${front}</svg>`;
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
