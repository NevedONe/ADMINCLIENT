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
  { id: "title-bloodchamp",   name: "Blood Champion",    cat: "titles",         coll: "blood",     rarity: "legendary", price: 3800 },
  { id: "cape-traveler",      name: "Traveler Cape",     cat: "capes",          coll: "shadow",    rarity: "common",    price: 600 },
  { id: "wings-angel",        name: "Angel Wings",       cat: "wings",          coll: "royal",     rarity: "legendary", price: 4200 },
  { id: "wings-dragon",       name: "Dragon Wings",      cat: "wings",          coll: "blood",     rarity: "epic",      price: 3000 },
  { id: "hats-goggles",       name: "Pilot Goggles",     cat: "hats",           coll: "shadow",    rarity: "rare",      price: 1300 },
  { id: "hats-viking",        name: "Viking Helm",       cat: "hats",           coll: "blood",     rarity: "epic",      price: 2200 },
  { id: "part-hearttrail",    name: "Heart Trail",       cat: "particles",      coll: "admin-red", rarity: "rare",      price: 1250 },
  { id: "emote-floss",        name: "Floss Dance",       cat: "emotes",         coll: "admin-red", rarity: "rare",      price: 1400 },
  { id: "fx-shadowstep",      name: "Shadow Step",       cat: "effects",        coll: "shadow",    rarity: "epic",      price: 2600 },
  { id: "tag-inferno",        name: "Inferno Tag",       cat: "nametags",       coll: "inferno",   rarity: "rare",      price: 1200 },
  { id: "title-inferno",      name: "Inferno Lord",      cat: "titles",         coll: "inferno",   rarity: "legendary", price: 4200 }
];

/* ============================================================
   Voxel item artwork engine
   Every cosmetic is a small voxel model (Minecraft-style item
   render): cube stacks with flat top/left/right shading. No
   gradients, no glow, no smooth vector shapes.
   ============================================================ */

const VOX = { half: 5.5, qh: 2.75, step: 8 };
const GOLD_M = "#ffb020", GOLD_L = "#ffdd87";
const DARK1 = "#232327", DARK2 = "#151518", STEEL = "#3a3a41", BONE = "#e8e0d0";

function acShade(col, f) {
  let r, g, b;
  if (col[0] === "#") {
    const n = parseInt(col.slice(1), 16);
    r = (n >> 16) & 255; g = (n >> 8) & 255; b = n & 255;
  } else {
    const m = col.match(/\d+/g) || [0, 0, 0];
    r = +m[0]; g = +m[1]; b = +m[2];
  }
  if (f >= 0) { r += (255 - r) * f; g += (255 - g) * f; b += (255 - b) * f; }
  else { r *= 1 + f; g *= 1 + f; b *= 1 + f; }
  return "rgb(" + Math.round(r) + "," + Math.round(g) + "," + Math.round(b) + ")";
}

function acFaceColors(col) {
  return {
    top: acShade(col, .32),
    left: acShade(col, -.1),
    right: acShade(col, -.45)
  };
}

/* ---------- Voxel model per item ---------- */

function acVoxelModel(item) {
  const c = AC_COLLECTIONS[item.coll] || AC_COLLECTIONS["admin-red"];
  const cubes = [], decals = [], emblems = [];
  const put = (x, y, z, col) => cubes.push([x, y, z, col]);
  const box = (x0, y0, z0, x1, y1, z1, col) => {
    for (let x = x0; x <= x1; x++) for (let y = y0; y <= y1; y++) for (let z = z0; z <= z1; z++) put(x, y, z, col);
  };

  const cape = (emblem) => {
    const wave = ["acape-pulse", "acape-voiddrift", "acape-infernoflow"].includes(item.id);
    for (let x = 0; x <= 5; x++) {
      for (let y = 0; y <= 7; y++) {
        if (wave && y === 0 && (x === 1 || x === 4)) continue;
        let col = c.c2;
        if (y === 7) col = c.c1;
        else if (x === 2 && y < 7) col = c.c3;
        else if (x === 4 && y < 7) col = acShade(c.c2, -.22);
        put(x, y, 0, col);
      }
      if (wave && (x === 0 || x === 3 || x === 5)) put(x, -1, 0, c.c3);
    }
    box(0, 7, 1, 5, 7, 1, acShade(c.c3, -.15));
    put(2, 7, 0, GOLD_M);
    put(3, 7, 0, GOLD_M);
    if (emblem) emblems.push({ type: emblem, x0: 1, x1: 4, y0: 3, y1: 5, z: 0 });
  };

  const wings = () => {
    const colH = [[0, 2], [1, 3], [2, 5], [5, 5], [6, 3], [7, 2]];
    for (const [x, h] of colH) {
      for (let y = 0; y < h; y++) put(x, y, 0, c.c2);
      put(x, h - 1, 0, c.c1);
      put(x, 0, 0, c.c3);
      for (let y = 0; y < h - 1; y++) put(x, y, 1, c.c3);
    }
    for (let y = 0; y <= 6; y++) { put(3, y, 0, c.c2); put(4, y, 0, c.c2); put(3, y, 1, c.c3); put(4, y, 1, c.c3); }
    put(3, 6, 0, c.c1); put(4, 6, 0, c.c1);
  };

  const crown = (bandCol, spikeCol, gemCol, trim) => {
    box(0, 0, 0, 5, 1, 1, bandCol);
    if (trim) box(0, 1, 0, 5, 1, 1, trim);
    for (const z of [0, 1]) {
      put(1, 2, z, spikeCol);
      put(4, 2, z, spikeCol);
      box(2, 2, z, 3, 3, z, spikeCol);
      put(1, 3, z, gemCol);
      put(4, 3, z, gemCol);
      box(2, 4, z, 3, 4, z, gemCol);
    }
  };

  const topHat = () => {
    box(0, 0, 0, 7, 0, 5, DARK2);
    box(2, 1, 1, 5, 3, 4, DARK1);
    box(2, 1, 1, 5, 1, 4, c.c2);
    put(3, 1, 4, GOLD_M);
  };

  const witchHat = () => {
    box(0, 0, 0, 7, 0, 7, c.c3);
    box(2, 1, 2, 5, 1, 5, c.c2);
    box(2, 2, 2, 5, 2, 5, c.c2);
    box(3, 3, 3, 4, 3, 4, c.c2);
    box(3, 4, 3, 4, 4, 4, c.c2);
    put(3, 5, 3, c.c2);
    put(4, 6, 3, c.c1);
    put(3, 1, 5, GOLD_M);
  };

  const devilHorns = () => {
    box(1, 0, 2, 6, 0, 3, acShade(c.c3, -.2));
    put(1, 1, 2, c.c2);
    put(0, 2, 2, c.c2);
    put(0, 3, 2, c.c1);
    put(6, 1, 2, c.c2);
    put(7, 2, 2, c.c2);
    put(7, 3, 2, c.c1);
  };

  const headphones = () => {
    put(2, 2, 2, STEEL);
    put(2, 3, 2, STEEL);
    put(2, 4, 2, STEEL);
    put(3, 5, 2, STEEL);
    put(4, 5, 2, STEEL);
    put(5, 4, 2, STEEL);
    put(5, 3, 2, STEEL);
    put(5, 2, 2, STEEL);
    box(0, 0, 1, 1, 2, 3, DARK1);
    box(6, 0, 1, 7, 2, 3, DARK1);
    put(1, 1, 3, c.c2);
    put(6, 1, 3, c.c2);
  };

  const goggles = () => {
    box(0, 3, 0, 7, 3, 1, DARK1);
    put(0, 2, 1, STEEL);
    box(1, 3, 1, 6, 3, 1, STEEL);
    put(7, 2, 1, STEEL);
    box(1, 1, 1, 2, 2, 2, DARK1);
    box(5, 1, 1, 6, 2, 2, DARK1);
    put(1, 2, 2, "#e50924");
    put(2, 2, 2, "#e50924");
    put(5, 2, 2, "#e50924");
    put(6, 2, 2, "#e50924");
    put(1, 1, 2, "#ff8a96");
    put(5, 1, 2, "#ff8a96");
  };

  const vikingHelm = () => {
    box(1, 0, 1, 6, 1, 4, STEEL);
    box(2, 2, 2, 5, 2, 3, STEEL);
    box(3, 3, 2, 4, 3, 3, STEEL);
    box(3, 1, 4, 4, 2, 4, acShade(STEEL, .18));
    put(0, 2, 2, BONE);
    put(0, 3, 2, BONE);
    put(0, 4, 1, BONE);
    put(7, 2, 2, BONE);
    put(7, 3, 2, BONE);
    put(7, 4, 1, BONE);
  };

  const angelWings = () => {
    const colH = [[0, 2], [1, 3], [2, 5], [5, 5], [6, 3], [7, 2]];
    for (const [x, h] of colH) {
      for (let y = 0; y < h; y++) put(x, y, 0, BONE);
      put(x, h - 1, 0, GOLD_M);
      put(x, 0, 0, acShade(BONE, -.3));
      for (let y = 0; y < h - 1; y++) put(x, y, 1, "#cfc6b4");
    }
    for (let y = 0; y <= 6; y++) { put(3, y, 0, BONE); put(4, y, 0, BONE); put(3, y, 1, "#cfc6b4"); put(4, y, 1, "#cfc6b4"); }
    put(3, 6, 0, GOLD_M); put(4, 6, 0, GOLD_M);
  };

  const dragonWings = () => {
    const colH = [[0, 2], [1, 3], [2, 5], [5, 5], [6, 3], [7, 2]];
    for (const [x, h] of colH) {
      for (let y = 0; y < h; y++) put(x, y, 0, DARK1);
      put(x, h - 1, 0, c.c2);
      put(x, 0, 0, c.c3);
      for (let y = 0; y < h - 1; y++) put(x, y, 1, acShade(c.c3, -.2));
      put(x, h, 0, c.c1);
    }
    for (let y = 0; y <= 6; y++) { put(3, y, 0, c.c2); put(4, y, 0, c.c2); put(3, y, 1, DARK1); put(4, y, 1, DARK1); }
    put(3, 7, 0, c.c1); put(4, 7, 0, c.c1);
  };

  const heartTrail = () => {
    const heart = (bx, by, bz, col) => {
      put(bx, by + 2, bz, col);
      put(bx + 2, by + 2, bz, col);
      box(bx, by + 1, bz, bx + 2, by + 1, bz, col);
      put(bx + 1, by, bz, col);
    };
    heart(1, 2, 3, c.c1);
    heart(5, 4, 1, c.c2);
    heart(3, 0, 0, c.c3);
    heart(6, 1, 4, c.c1);
  };

  const auraRing = () => {
    for (let gx = 0; gx <= 8; gx++) {
      for (let gz = 0; gz <= 6; gz++) {
        const e = Math.pow((gx - 4) / 4.4, 2) + Math.pow((gz - 3) / 3.4, 2);
        if (e >= .45 && e <= 1) put(gx, 0, gz, c.c2);
        else if (e <= .18) put(gx, 0, gz, c.c1);
      }
    }
    put(4, 2, 3, c.c1);
    put(4, 3, 3, c.c2);
    put(1, 2, 1, c.c1);
    put(7, 3, 5, c.c1);
    put(2, 4, 5, c.c2);
  };

  const halo = () => {
    for (let gx = 0; gx <= 8; gx++) {
      for (let gz = 0; gz <= 6; gz++) {
        const e = Math.pow((gx - 4) / 3.6, 2) + Math.pow((gz - 3) / 3, 2);
        if (e >= .55 && e <= 1.1) put(gx, 4, gz, GOLD_M);
      }
    }
    put(4, 1, 3, GOLD_L);
    put(2, 2, 2, GOLD_M);
    put(6, 2, 4, GOLD_M);
  };

  const particleField = (specs) => {
    for (const [x, y, z, s, col] of specs) box(x, y, z, x + s - 1, y + s - 1, z + s - 1, col);
  };

  const player = (pose) => {
    put(1, 0, 0, c.c3); put(1, 1, 0, c.c3);
    put(2, 0, 0, c.c3); put(2, 1, 0, c.c3);
    box(1, 2, 0, 2, 3, 0, c.c2);
    box(1, 4, 0, 2, 5, 0, STEEL);
    decals.push({ x: 1, y: 5, z: 0, u0: .55 }, { x: 2, y: 5, z: 0, u0: .16 });
    if (pose === "victory") {
      put(0, 3, 0, c.c2); put(0, 4, 0, c.c2); put(0, 5, 0, c.c1);
      put(3, 3, 0, c.c2); put(3, 4, 0, c.c2); put(3, 5, 0, c.c1);
    } else if (pose === "wave") {
      put(0, 2, 0, c.c2); put(0, 3, 0, c.c2);
      put(3, 3, 0, c.c2); put(3, 4, 0, c.c2); put(3, 5, 0, c.c1);
      put(4, 6, 0, c.c1);
    } else if (pose === "bow") {
      put(0, 2, 0, c.c2); put(0, 3, 0, c.c2);
      put(3, 3, 0, c.c2); put(4, 3, 0, c.c2);
      put(5, 2, 0, c.c1); put(5, 3, 0, c.c1); put(5, 4, 0, c.c1);
    } else if (pose === "roar") {
      put(0, 3, 0, c.c2); put(3, 3, 0, c.c2);
      put(0, 6, 0, c.c1); put(3, 6, 0, c.c1);
      put(1, 6, 1, c.c2); put(2, 6, 1, c.c2);
    } else if (pose === "floss") {
      put(0, 3, 0, c.c2); put(0, 4, 0, c.c2); put(0, 5, 0, c.c1);
      put(3, 1, 0, c.c1); put(3, 2, 0, c.c2);
      put(0, 0, 1, c.c3); put(3, 6, 0, c.c2);
    }
  };

  switch (item.id) {
    case "cape-admin-order":  cape("A"); break;
    case "cape-crimson":      cape("cross"); break;
    case "cape-royal":        cape("crown"); break;
    case "cape-shadow":       cape(null); break;
    case "cape-voidweaver":   cape("diamond"); break;
    case "cape-ember":        cape("flame"); break;
    case "cape-traveler":     cape(null); break;
    case "acape-pulse":       cape("A"); break;
    case "acape-voiddrift":   cape("diamond"); break;
    case "acape-infernoflow": cape("flame"); break;

    case "wings-bloodwing":
    case "wings-voidseraph":
    case "wings-royal":
    case "wings-ashen":
    case "wings-phoenix":     wings(); break;
    case "wings-angel":       angelWings(); break;
    case "wings-dragon":      dragonWings(); break;

    case "hats-golden-crown": crown(GOLD_M, GOLD_M, "#e50924", GOLD_L); break;
    case "hats-royal-crown":  crown(c.c2, GOLD_M, GOLD_L, GOLD_M); break;
    case "hats-top-hat":      topHat(); break;
    case "hats-witch-hat":    witchHat(); break;
    case "hats-devil-horns":  devilHorns(); break;
    case "hats-headphones":   headphones(); break;
    case "hats-goggles":      goggles(); break;
    case "hats-viking":       vikingHelm(); break;

    case "aura-goldenhalo":   halo(); break;
    case "aura-crimson":
    case "aura-void":
    case "aura-phantom":
    case "aura-hellfire":     auraRing(); break;

    case "part-embertrail":    particleField([[1, 2, 2, 2, c.c2], [5, 4, 0, 1, c.c1], [3, 1, 4, 1, c.c2], [6, 3, 2, 2, c.c1], [2, 5, 1, 1, c.c3], [7, 0, 3, 1, c.c2]]); break;
    case "part-voidspecks":    particleField([[1, 3, 2, 1, c.c2], [4, 1, 4, 2, c.c1], [6, 4, 1, 1, c.c2], [2, 5, 0, 1, c.c1], [6, 0, 3, 1, c.c1], [4, 4, 3, 1, c.c2]]); break;
    case "part-crimsonsparks": particleField([[2, 2, 2, 2, c.c1], [6, 3, 1, 1, c.c2], [1, 5, 3, 1, c.c1], [5, 5, 4, 2, c.c2], [7, 1, 3, 1, c.c1], [3, 0, 0, 1, c.c2]]); break;
    case "part-royaldust":     particleField([[2, 2, 2, 2, GOLD_M], [6, 4, 1, 1, GOLD_L], [1, 5, 3, 1, GOLD_M], [5, 0, 3, 2, GOLD_L], [7, 2, 4, 1, GOLD_M], [3, 4, 0, 1, GOLD_L]]); break;
    case "part-hearttrail":    heartTrail(); break;

    case "emote-victory":     player("victory"); break;
    case "emote-shadowbow":   player("bow"); break;
    case "emote-royalwave":   player("wave"); break;
    case "emote-infernoroar": player("roar"); break;
    case "emote-floss":       player("floss"); break;

    case "fx-crimsonslash":
      for (let i = 0; i <= 6; i++) put(i, i, 5 - i, i === 3 ? "#ffffff" : (i % 2 ? c.c1 : c.c2));
      put(2, 0, 4, c.c3);
      put(5, 6, 0, c.c3);
      break;
    case "fx-voidrift":
      box(4, 0, 2, 4, 6, 2, "#1b1030");
      put(3, 1, 2, c.c1); put(5, 3, 2, c.c1); put(3, 5, 2, c.c1);
      put(5, 6, 2, c.c2); put(3, 3, 2, c.c2);
      put(4, 3, 2, c.c1); put(4, 5, 2, c.c1);
      break;
    case "fx-emberburst":
      box(3, 3, 2, 4, 4, 3, c.c1);
      put(1, 3, 2, c.c2); put(6, 3, 2, c.c2); put(3, 3, 0, c.c2); put(4, 3, 5, c.c2);
      put(0, 5, 2, c.c1); put(7, 2, 3, c.c1); put(0, 1, 4, c.c2); put(7, 5, 1, c.c2);
      break;
    case "fx-royalflair":
      box(3, 3, 2, 4, 4, 3, GOLD_M);
      put(3, 5, 2, GOLD_L); put(5, 3, 2, GOLD_L); put(3, 1, 2, GOLD_L); put(1, 3, 2, GOLD_L);
      put(5, 5, 3, GOLD_M); put(1, 5, 1, GOLD_L); put(2, 2, 3, GOLD_M);
      break;
    case "fx-shadowstep":
      for (let i = 0; i <= 6; i++) put(i, 6 - i, i % 2 ? 3 : 2, i % 2 ? c.c3 : c.c2);
      put(2, 4, 1, c.c1);
      put(4, 2, 4, c.c1);
      break;

    case "tag-admin":
    case "tag-void":
    case "tag-royal":
    case "tag-blood":
    case "tag-inferno":
      box(0, 2, 0, 9, 3, 1, c.c2);
      box(0, 3, 0, 9, 3, 1, c.c1);
      break;

    case "title-admin":
    case "title-voidborn":
    case "title-shadowwalker":
    case "title-bloodchamp":
    case "title-inferno":
      box(0, 2, 0, 10, 3, 0, c.c2);
      box(0, 2, 0, 0, 3, 0, c.c3);
      box(10, 2, 0, 10, 3, 0, c.c3);
      put(5, 3, 0, GOLD_M);
      break;

    default: cape(null);
  }

  return { cubes, decals, emblems };
}

/* ---------- Voxel painter ---------- */

function acVoxelPaint(model, ox, oy, coll) {
  const c = AC_COLLECTIONS[coll] || AC_COLLECTIONS["admin-red"];
  const parts = [];
  const cellMap = new Map();
  for (const [x, y, z, col] of model.cubes) cellMap.set(x + "," + y + "," + z, col);
  const has = (x, y, z) => cellMap.has(x + "," + y + "," + z);
  const sorted = [...cellMap.entries()]
    .map(([k, col]) => k.split(",").map(Number).concat(col))
    .sort((a, b) => ((a[0] + a[2]) * 100 + a[1]) - ((b[0] + b[2]) * 100 + b[1]));
  const jit = (seed) => {
    const s = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
    return (s - Math.floor(s)) * 0.13 - 0.055;
  };
  const texFace = (O, U, V, base, seed) => {
    let out = "";
    for (let iv = 0; iv < 2; iv++) {
      for (let iu = 0; iu < 2; iu++) {
        const px = O[0] + (iu / 2) * U[0] + (iv / 2) * V[0];
        const py = O[1] + (iu / 2) * U[1] + (iv / 2) * V[1];
        const ux = U[0] / 2, uy = U[1] / 2, vx = V[0] / 2, vy = V[1] / 2;
        const j = jit(seed + iu * 17.3 + iv * 57.9);
        const col2 = Math.abs(j) < 0.012 ? base : acShade(base, j);
        out += `<polygon points="${px.toFixed(1)},${py.toFixed(1)} ${(px + ux).toFixed(1)},${(py + uy).toFixed(1)} ${(px + ux + vx).toFixed(1)},${(py + uy + vy).toFixed(1)} ${(px + vx).toFixed(1)},${(py + vy).toFixed(1)}" fill="${col2}"/>`;
      }
    }
    return out;
  };
  for (const [x, y, z, col] of sorted) {
    const X = ox + (x - z) * VOX.half;
    const Y = oy + (x + z) * VOX.qh - y * VOX.step;
    const f = acFaceColors(col);
    const st = " stroke=\"#000\" stroke-opacity=\".16\" stroke-width=\".4\"";
    const seed = x * 3.7 + y * 11.3 + z * 27.1;
    if (!has(x, y + 1, z)) {
      parts.push(`<polygon points="${X},${Y - VOX.step} ${X + VOX.half},${Y + VOX.qh - VOX.step} ${X},${Y + 2 * VOX.qh - VOX.step} ${X - VOX.half},${Y + VOX.qh - VOX.step}" fill="${f.top}"${st}/>`);
      parts.push(texFace([X - VOX.half, Y + VOX.qh - VOX.step], [VOX.half, -VOX.qh], [VOX.half, VOX.qh], f.top, seed + 1));
    }
    if (!has(x + 1, y, z)) {
      parts.push(`<polygon points="${X + VOX.half},${Y + VOX.qh - VOX.step} ${X},${Y + 2 * VOX.qh - VOX.step} ${X},${Y + 2 * VOX.qh} ${X + VOX.half},${Y + VOX.qh}" fill="${f.right}"${st}/>`);
      parts.push(texFace([X, Y + 2 * VOX.qh - VOX.step], [VOX.half, -VOX.qh], [0, VOX.step], f.right, seed + 2));
    }
    if (!has(x, y, z + 1)) {
      parts.push(`<polygon points="${X - VOX.half},${Y + VOX.qh - VOX.step} ${X},${Y + 2 * VOX.qh - VOX.step} ${X},${Y + 2 * VOX.qh} ${X - VOX.half},${Y + VOX.qh}" fill="${f.left}"${st}/>`);
      parts.push(texFace([X - VOX.half, Y + VOX.qh - VOX.step], [VOX.half, VOX.qh], [0, VOX.step], f.left, seed + 3));
    }
  }

  for (const d of model.decals) {
    const X = ox + (d.x - d.z) * VOX.half;
    const Y = oy + (d.x + d.z) * VOX.qh - d.y * VOX.step;
    const tlx = X - VOX.half, tly = Y + VOX.qh - VOX.step;
    const p = (a, b) => `${(tlx + a * VOX.half).toFixed(2)},${(tly + a * VOX.qh + b * VOX.step).toFixed(2)}`;
    parts.push(`<polygon points="${p(d.u0, .3)} ${p(d.u0 + .26, .3)} ${p(d.u0 + .26, .56)} ${p(d.u0, .56)}" fill="#e50924"/>`);
  }

  for (const em of model.emblems) {
    const tlX = ox + (em.x0 - em.z) * VOX.half - VOX.half;
    const tlY = oy + (em.x0 + em.z) * VOX.qh - em.y1 * VOX.step + VOX.qh - VOX.step;
    const uw = em.x1 - em.x0 + 1, vh = em.y1 - em.y0 + 1;
    parts.push(`<g transform="matrix(${VOX.half} ${VOX.qh} 0 ${VOX.step} ${tlX.toFixed(2)} ${tlY.toFixed(2)})">${acEmblemSVG(em.type, uw, vh, c)}</g>`);
  }

  return parts.join("");
}

function acEmblemSVG(type, uw, vh, c) {
  const cx = uw / 2;
  if (type === "A") {
    return `<text x="${cx}" y="${vh / 2 + 1.05}" font-family="Chakra Petch, sans-serif" font-weight="700" font-size="2.9" text-anchor="middle" fill="#0a0a0b">A</text>`;
  }
  if (type === "crown") {
    return `<path d="M${cx - 1.3} ${vh / 2 + .7} L${cx - 1.7} ${vh / 2 - .8} L${cx - .55} ${vh / 2 - .15} L${cx} ${vh / 2 - 1.1} L${cx + .55} ${vh / 2 - .15} L${cx + 1.7} ${vh / 2 - .8} L${cx + 1.3} ${vh / 2 + .7} Z" fill="${GOLD_L}"/><rect x="${cx - 1.3}" y="${vh / 2 + .7}" width="2.6" height=".4" fill="${GOLD_M}"/>`;
  }
  if (type === "diamond") {
    return `<path d="M${cx} ${vh / 2 - 1.2} L${cx + 1} ${vh / 2} L${cx} ${vh / 2 + 1.2} L${cx - 1} ${vh / 2} Z" fill="${c.c1}"/><path d="M${cx} ${vh / 2 - 1.2} L${cx + 1} ${vh / 2} L${cx} ${vh / 2} Z" fill="#fff" opacity=".3"/>`;
  }
  if (type === "flame") {
    return `<path d="M${cx} ${vh / 2 - 1.3} C${cx + .7} ${vh / 2 - .5} ${cx + .9} ${vh / 2 + .2} ${cx + .5} ${vh / 2 + 1} C${cx + .9} ${vh / 2 + .7} ${cx + 1} ${vh / 2 + .3} ${cx + 1.1} ${vh / 2 + .6} C${cx + 1.1} ${vh / 2 + 1.4} ${cx + .3} ${vh / 2 + 1.9} ${cx} ${vh / 2 + 1.9} C${cx - .3} ${vh / 2 + 1.9} ${cx - 1.1} ${vh / 2 + 1.4} ${cx - 1.1} ${vh / 2 + .6} C${cx - 1.1} ${vh / 2} ${cx - .7} ${vh / 2 - .4} ${cx - .6} ${vh / 2 - .8} C${cx - .5} ${vh / 2 - .3} ${cx - .3} ${vh / 2 - .1} ${cx - .2} ${vh / 2 - .1} C${cx - .3} ${vh / 2 - .6} ${cx - .1} ${vh / 2 - 1} ${cx} ${vh / 2 - 1.3} Z" fill="${c.c1}"/>`;
  }
  if (type === "cross") {
    return `<rect x="${cx - .25}" y="${vh / 2 - 1.2}" width=".5" height="2.4" fill="${c.c1}"/><rect x="${cx - 1.1}" y="${vh / 2 - .45}" width="2.2" height=".5" fill="${c.c1}"/>`;
  }
  return "";
}

/* ---------- Render entry points ---------- */

function acVoxelRender(item, mode = "ground") {
  const model = acVoxelModel(item);
  const cubes = model.cubes;
  let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
  for (const [x, y, z] of cubes) {
    minX = Math.min(minX, (x - z) * VOX.half - VOX.half);
    maxX = Math.max(maxX, (x - z) * VOX.half + VOX.half);
    minY = Math.min(minY, (x + z) * VOX.qh - (y + 1) * VOX.step);
    maxY = Math.max(maxY, (x + z) * VOX.qh + 2 * VOX.qh);
  }
  const ox = 60 - (minX + maxX) / 2;
  const oy = mode === "ground" ? 70 - maxY : 40 - (minY + maxY) / 2;

  let textY = null;
  if (mode === "center") {
    const zMax = Math.max(...cubes.map((cu) => cu[2]));
    const front = cubes.filter((cu) => cu[2] === zMax);
    const ys = front.map((cu) => cu[1]);
    const xs = front.map((cu) => cu[0]).sort((a, b) => a - b);
    const xMid = xs[Math.floor(xs.length / 2)];
    const yMid = (Math.min(...ys) + Math.max(...ys)) / 2;
    textY = oy + (xMid + zMax) * VOX.qh - yMid * VOX.step + 1.5 * VOX.qh - 0.5 * VOX.step + 3.6;
  }

  let body = acVoxelPaint(model, ox, oy, item.coll);
  if (mode === "ground") {
    body = `<ellipse cx="60" cy="${(maxY + oy + 1.5).toFixed(1)}" rx="${((maxX - minX) * .42).toFixed(1)}" ry="2.6" fill="#000" opacity=".22"/>` + body;
  }
  return { group: body, minX: minX + ox, maxX: maxX + ox, minY: minY + oy, maxY: maxY + oy, textY };
}

function acCosmeticSVG(item) {
  const r = acVoxelRender(item, item.cat === "nametags" || item.cat === "titles" ? "center" : "ground");
  return `<svg class="cosmetic-svg" viewBox="0 0 120 80" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${item.name}">${r.group}${acItemText(item, r.textY)}</svg>`;
}

function acItemText(item, y) {
  if (y == null) return "";
  if (item.cat === "nametags") {
    return `<text x="60" y="${y.toFixed(1)}" text-anchor="middle" font-family="Chakra Petch, sans-serif" font-weight="700" font-size="10.5" letter-spacing="1.2" fill="#ffffff">${item.name.toUpperCase().slice(0, 14)}</text>`;
  }
  if (item.cat === "titles") {
    return `<text x="60" y="${y.toFixed(1)}" text-anchor="middle" font-family="Chakra Petch, sans-serif" font-weight="700" font-size="10.5" letter-spacing="1" fill="#ffffff">${item.name.toUpperCase().slice(0, 14)}</text>`;
  }
  return "";
}

function acPlaceVoxel(item, cx, cy, targetW) {
  const r = acVoxelRender(item, "center");
  const w = r.maxX - r.minX;
  const s = targetW / w;
  return `<g transform="translate(${(cx - 60 * s).toFixed(2)} ${(cy - 40 * s).toFixed(2)}) scale(${s.toFixed(3)})">${r.group}</g>`;
}

/* ---------- Minecraft skin stage (real skin render + cosmetic overlays) ---------- */

const AC_SKIN_LAYER_CLASS = {
  hats: "hat", nametags: "nametag", titles: "title",
  particles: "around", effects: "around", auras: "around"
};

function acSkinLayerSVG(item) {
  const cls = AC_SKIN_LAYER_CLASS[item.cat] || "around";
  const r = acVoxelRender(item, "center");
  return `<svg class="skin-layer ${cls}" viewBox="0 0 120 80" aria-hidden="true">${r.group}${acItemText(item, r.textY)}</svg>`;
}

function acSkinBackSVG(item) {
  const r = acVoxelRender(item, "center");
  return `<svg class="skin-back" viewBox="0 0 120 80" aria-hidden="true"><g transform="translate(60 34) scale(2.6) translate(-60 -40)">${r.group}</g></svg>`;
}

function acSkinStageHTML(name, behindItem, frontItems = []) {
  const back = behindItem ? acSkinBackSVG(behindItem) : "";
  const front = frontItems.map((it) => acSkinLayerSVG(it)).join("");
  const safe = String(name).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
  const n = encodeURIComponent(name);
  return `<div class="skin-stage">${back}<div class="skin-figure"><img class="skin-render" src="https://mc-heads.net/body/${n}" data-fb="https://minotar.net/armor/body/${n}/110.png" onerror="window.__acSkinError && window.__acSkinError(this)" alt="Minecraft-Skin von ${safe}">${front}</div></div>`;
}

/* ---------- Blocky character preview (store / profile) ---------- */

function acCharacterSVG(behindItem, frontItems = []) {
  const layers = [];

  if (behindItem) {
    if (behindItem.cat === "wings") {
      layers.push(acPlaceVoxel(behindItem, 80, 92, 84));
    } else if (behindItem.cat === "capes" || behindItem.cat === "animated-capes") {
      layers.push(acPlaceVoxel(behindItem, 80, 96, 60));
    } else if (behindItem.cat === "auras") {
      layers.push(acPlaceVoxel(behindItem, 80, 130, 100));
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
    if (it.cat === "hats") return acPlaceVoxel(it, 80, 26, 50);
    if (it.cat === "particles" || it.cat === "effects") return acPlaceVoxel(it, 80, 100, 110);
    if (it.cat === "nametags") return acPlaceVoxel(it, 80, 10, 60);
    if (it.cat === "titles") return acPlaceVoxel(it, 80, 187, 84);
    if (it.cat === "auras") return acPlaceVoxel(it, 80, 130, 100);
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
