/* ============================================================
   ADMINCLIENT — Cosmetics data + Minecraft-style pixel artwork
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

/* ---------- Minecraft-style pixel artwork (static, 20x13 grid) ---------- */

function acCosmeticSVG(item) {
  const coll = AC_COLLECTIONS[item.coll] || AC_COLLECTIONS["admin-red"];
  const B = "#0a0a0b";
  const px = (x, y, w = 1, h = 1, fill) =>
    `<rect x="${x * 6}" y="${y * 6}" width="${w * 6}" height="${h * 6}" fill="${fill}"/>`;

  let art = "";

  switch (item.cat) {
    case "capes":
    case "animated-capes": {
      art += px(5, 1, 10, 11, coll.c2);
      art += px(5, 1, 10, 1, coll.c1);
      art += px(5, 1, 1, 11, coll.c1);
      art += px(14, 1, 1, 11, coll.c3);
      art += px(5, 11, 10, 1, coll.c3);
      const emblem = [
        [1,0],[2,0],[3,0],[4,0],
        [0,1],[5,1],
        [0,2],[5,2],
        [0,3],[1,3],[2,3],[3,3],[4,3],[5,3],
        [0,4],[5,4],
        [0,5],[5,5]
      ];
      emblem.forEach(([dx, dy]) => art += px(7 + dx, 4 + dy, 1, 1, B));
      if (item.cat === "animated-capes") {
        [6, 8, 10, 12].forEach((x, i) => art += px(x, 12, 1, 1, i % 2 ? coll.c3 : coll.c1));
        [7, 9, 11].forEach((x) => art += px(x, 2, 1, 1, coll.c1));
      } else {
        [6, 8, 10, 12].forEach((x) => art += px(x, 12, 1, 1, coll.c3));
      }
      break;
    }
    case "wings": {
      const cols = [[8,2,10],[7,3,8],[6,4,7],[5,5,6],[4,6,5],[3,8,3]];
      cols.forEach(([x, y, h]) => {
        art += px(x, y, 1, h, coll.c2);
        art += px(x, y, 1, 1, coll.c1);
        art += px(x, y + h - 1, 1, 1, coll.c3);
        art += px(19 - x, y, 1, h, coll.c2);
        art += px(19 - x, y, 1, 1, coll.c1);
        art += px(19 - x, y + h - 1, 1, 1, coll.c3);
      });
      art += px(9, 5, 2, 6, coll.c3);
      art += px(9, 5, 2, 1, coll.c1);
      break;
    }
    case "auras": {
      for (let y = 0; y < 13; y++) {
        for (let x = 0; x < 20; x++) {
          const d = Math.hypot(x + 0.5 - 10, y + 0.5 - 6.5);
          if (d >= 3.7 && d <= 4.8) art += px(x, y, 1, 1, coll.c2);
          else if (d >= 1.7 && d <= 2.8) art += px(x, y, 1, 1, coll.c1);
          else if (d < 0.9) art += px(x, y, 1, 1, coll.c1);
        }
      }
      break;
    }
    case "particles": {
      const pts = [[3,2,1],[6,5,2],[9,1,1],[13,3,1],[16,6,2],[4,9,1],[8,11,1],[12,9,1],[15,11,1],[7,7,1]];
      pts.forEach(([x, y, s], i) => {
        art += px(x, y, s, s, i % 2 ? coll.c1 : coll.c2);
      });
      break;
    }
    case "emotes": {
      art += px(8, 2, 4, 3, coll.c2);
      art += px(9, 3, 1, 1, B);
      art += px(11, 3, 1, 1, B);
      art += px(8, 5, 4, 4, coll.c1);
      art += px(6, 5, 1, 3, coll.c2);
      art += px(13, 4, 1, 1, coll.c2);
      art += px(14, 3, 1, 1, coll.c2);
      art += px(15, 2, 1, 1, coll.c2);
      art += px(8, 9, 1, 3, coll.c3);
      art += px(11, 9, 1, 3, coll.c3);
      art += px(3, 4, 1, 1, coll.c1);
      art += px(17, 7, 1, 1, coll.c1);
      break;
    }
    case "nametags": {
      art += px(2, 4, 16, 5, coll.c2);
      art += px(3, 5, 14, 3, B);
      art += `<text x="60" y="43.5" text-anchor="middle" font-family="Chakra Petch, sans-serif" font-weight="700" font-size="10" letter-spacing="1.5" fill="#ffffff">${item.name.toUpperCase().slice(0, 14)}</text>`;
      break;
    }
    case "effects": {
      art += px(9, 6, 2, 2, coll.c1);
      [[9,1,1],[16,3,2],[16,9,1],[10,12,2],[2,10,1],[2,3,2]].forEach(([x, y, s], i) => {
        art += px(x, y, s, s, i % 2 ? coll.c1 : coll.c2);
      });
      break;
    }
    case "titles": {
      art += px(2, 4, 16, 5, coll.c2);
      art += px(2, 4, 16, 1, coll.c1);
      art += px(2, 8, 16, 1, coll.c3);
      art += px(0, 5, 2, 3, coll.c3);
      art += px(18, 5, 2, 3, coll.c3);
      art += `<text x="60" y="44" text-anchor="middle" font-family="Chakra Petch, sans-serif" font-weight="700" font-size="10" letter-spacing="1" fill="#0c0c0d">${item.name.toUpperCase().slice(0, 14)}</text>`;
      break;
    }
  }

  return `<svg class="cosmetic-svg" viewBox="0 0 120 80" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${item.name}" style="image-rendering:pixelated">${art}</svg>`;
}

/* ---------- Blocky character preview (store / profile) ---------- */

function acCharacterSVG(behindItem, frontItems = []) {
  const layers = [];

  if (behindItem) {
    const coll = AC_COLLECTIONS[behindItem.coll];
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
        <ellipse cx="80" cy="96" rx="56" ry="72" fill="none" stroke="${coll.c2}" stroke-opacity=".65" stroke-width="2.4" stroke-dasharray="10 12"/>`);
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
    const coll = AC_COLLECTIONS[it.coll];
    if (it.cat === "particles") {
      let dots = "";
      const pts = [[30,40],[128,52],[44,120],[118,110],[70,10],[96,170],[40,170],[124,150]];
      pts.forEach((p, i) => {
        dots += `<rect x="${p[0]}" y="${p[1]}" width="6" height="6" fill="${i % 2 ? coll.c1 : coll.c2}"/>`;
      });
      return dots;
    }
    if (it.cat === "nametags") {
      return `<g><rect x="44" y="-2" width="72" height="17" rx="3" fill="#0a0a0b" stroke="${coll.c2}"/><text x="80" y="10.5" text-anchor="middle" font-family="Chakra Petch, sans-serif" font-weight="700" font-size="9" fill="#fff">${it.name.toUpperCase().slice(0, 13)}</text></g>`;
    }
    if (it.cat === "titles") {
      return `<g><rect x="40" y="178" width="80" height="20" fill="${coll.c2}"/><rect x="34" y="181" width="6" height="14" fill="${coll.c3}"/><rect x="120" y="181" width="6" height="14" fill="${coll.c3}"/><text x="80" y="192" text-anchor="middle" font-family="Chakra Petch, sans-serif" font-weight="700" font-size="9.5" fill="#0c0c0d">${it.name.toUpperCase().slice(0, 13)}</text></g>`;
    }
    if (it.cat === "auras") {
      return `<circle cx="80" cy="96" r="64" fill="none" stroke="${coll.c1}" stroke-opacity=".3" stroke-width="1.6"/>`;
    }
    if (it.cat === "effects") {
      let orbit = "";
      [[80,26],[146,96],[80,166],[14,96]].forEach((p) => {
        orbit += `<rect x="${p[0]}" y="${p[1]}" width="9" height="9" fill="${coll.c1}"/>`;
      });
      return orbit;
    }
    return "";
  }).join("");

  return `<svg viewBox="0 0 160 210" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Character preview">${layers.join("")}${body}${front}</svg>`;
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
