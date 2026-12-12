/* ============================================================
   ADMINCLIENT — Cosmetics data + Minecraft-style item pixel art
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

/* ---------- Pixel item artwork: each cosmetic = real item ---------- */
/* Grid: 20 x 13 cells, 6px each. acArt returns [[x,y,w,h,color], ...] */

function acArt(item) {
  const c = AC_COLLECTIONS[item.coll] || AC_COLLECTIONS["admin-red"];
  const B = "#0a0a0b";
  const R = [];
  const px = (x, y, w, h, col) => R.push([x, y, w, h, col]);

  const cape = (o = {}) => {
    px(6, 1, 8, 11, c.c2);
    px(6, 1, 8, 1, c.c1);
    px(13, 1, 1, 11, c.c3);
    px(9, 2, 1, 9, c.c3);
    px(6, 11, 2, 1, c.c3); px(9, 11, 2, 1, c.c3); px(12, 11, 2, 1, c.c3);
    px(9, 1, 2, 1, GOLD.mid);
    if (o.wave) {
      [6, 8, 10, 12].forEach((x, i) => px(x, 12, 1, 1, i % 2 ? c.c3 : c.c1));
      [7, 9, 11].forEach((x) => px(x, 2, 1, 1, c.c1));
    } else {
      [6, 8, 10, 12].forEach((x) => px(x, 12, 1, 1, c.c3));
    }
    if (o.emblem === "A") [[1,0],[2,0],[3,0],[0,1],[3,1],[0,2],[1,2],[2,2],[3,2],[0,3],[3,3],[0,4],[3,4]]
      .forEach(([dx, dy]) => px(8 + dx, 4 + dy, 1, 1, B));
    if (o.emblem === "cross") [[2,0],[0,1],[1,1],[2,1],[3,1],[2,2]]
      .forEach(([dx, dy]) => px(8 + dx, 4 + dy, 1, 1, c.c1));
    if (o.emblem === "diamond") { px(10, 4, 1, 1, c.c1); px(9, 5, 1, 1, c.c1); px(11, 5, 1, 1, c.c1); px(10, 6, 1, 1, c.c1); px(10, 5, 1, 1, B); }
    if (o.emblem === "flame") { px(10, 4, 1, 1, c.c1); px(9, 5, 1, 1, c.c1); px(10, 5, 1, 1, c.c2); px(11, 5, 1, 1, c.c1); px(10, 6, 1, 1, c.c3); }
    if (o.emblem === "crown") { px(8, 5, 1, 2, GOLD.mid); px(10, 4, 1, 3, GOLD.mid); px(12, 5, 1, 2, GOLD.mid); px(8, 7, 5, 1, GOLD.hi); }
    return R;
  };

  const wings = () => {
    [[8, 2, 10], [6, 4, 8], [4, 6, 6], [2, 8, 4]].forEach(([x, y, len]) => {
      px(x, y, 1, len, c.c2);
      px(x, y, 1, 2, c.c1);
      px(x, y + len - 1, 1, 1, c.c3);
      px(19 - x, y, 1, len, c.c2);
      px(19 - x, y, 1, 2, c.c1);
      px(19 - x, y + len - 1, 1, 1, c.c3);
    });
    px(9, 5, 2, 6, c.c3);
    px(9, 5, 2, 1, c.c1);
    return R;
  };

  const ring = (rx, ry, opts = {}) => {
    for (let y = 0; y < 13; y++) {
      for (let x = 0; x < 20; x++) {
        const e = Math.pow((x + 0.5 - 10) / rx, 2) + Math.pow((y + 0.5 - 6.5) / ry, 2);
        if (e >= 0.72 && e <= 1.28) px(x, y, 1, 1, y + 0.5 < 6.5 ? (opts.hi || c.c1) : (opts.mid || c.c2));
        else if (opts.inner && e <= 0.35) px(x, y, 1, 1, opts.inner);
      }
    }
    return R;
  };

  const halo = () => {
    for (let y = 0; y < 13; y++) {
      for (let x = 0; x < 20; x++) {
        const e = Math.pow((x + 0.5 - 10) / 6.2, 2) + Math.pow((y + 0.5 - 6) / 2.6, 2);
        if (e >= 0.7 && e <= 1.3) px(x, y, 1, 1, y + 0.5 < 6 ? GOLD.hi : GOLD.mid);
      }
    }
    px(3, 3, 1, 1, "#ffffff");
    px(16, 8, 1, 1, GOLD.hi);
    return R;
  };

  const crown = (gem, band) => {
    px(6, 8, 8, 2, band || GOLD.mid);
    px(6, 9, 8, 1, band ? c.c3 : GOLD.lo);
    px(6, 4, 1, 4, GOLD.mid); px(6, 4, 1, 1, GOLD.hi);
    px(9, 2, 2, 6, GOLD.mid); px(9, 2, 2, 1, GOLD.hi);
    px(13, 4, 1, 4, GOLD.mid); px(13, 4, 1, 1, GOLD.hi);
    px(7, 7, 2, 1, GOLD.mid); px(11, 7, 2, 1, GOLD.mid);
    px(7, 8, 1, 1, gem); px(12, 8, 1, 1, gem);
    return R;
  };

  const player = (pose) => {
    px(8, 2, 4, 3, c.c1);
    px(9, 3, 1, 1, B); px(11, 3, 1, 1, B);
    px(8, 5, 4, 4, c.c2);
    px(8, 9, 1, 3, c.c3); px(11, 9, 1, 3, c.c3);
    if (pose === "victory") {
      px(6, 2, 1, 3, c.c2); px(13, 2, 1, 3, c.c2);
      px(3, 1, 1, 1, c.c1); px(16, 2, 1, 1, c.c1);
    }
    if (pose === "wave") {
      px(6, 5, 1, 3, c.c2);
      px(12, 4, 1, 1, c.c2); px(13, 3, 1, 2, c.c2); px(14, 2, 1, 1, c.c1);
    }
    if (pose === "bow") {
      px(6, 5, 1, 3, c.c2); px(12, 5, 2, 1, c.c2);
      px(14, 2, 1, 1, c.c1); px(15, 3, 1, 4, c.c1); px(14, 7, 1, 1, c.c1);
      px(14, 4, 1, 1, B);
    }
    if (pose === "roar") {
      px(6, 4, 1, 2, c.c2); px(13, 4, 1, 2, c.c2);
      px(4, 2, 1, 1, c.c1); px(3, 5, 1, 1, c.c2); px(16, 3, 1, 1, c.c1); px(15, 7, 1, 1, c.c2); px(5, 8, 1, 1, c.c1);
    }
    return R;
  };

  const star = (x, y, main, hi) => {
    px(x + 1, y, 1, 1, hi);
    px(x, y + 1, 3, 1, main);
    px(x + 1, y + 2, 1, 1, main);
  };

  switch (item.id) {
    /* ---- Capes ---- */
    case "cape-admin-order":  return cape({ emblem: "A" });
    case "cape-crimson":      return cape({ emblem: "cross" });
    case "cape-royal":        return cape({ emblem: "crown" });
    case "cape-shadow":       return cape({});
    case "cape-voidweaver":   return cape({ emblem: "diamond" });
    case "cape-ember":        return cape({ emblem: "flame" });
    case "acape-pulse":       return cape({ emblem: "A", wave: true });
    case "acape-voiddrift":   return cape({ emblem: "diamond", wave: true });
    case "acape-infernoflow": return cape({ emblem: "flame", wave: true });

    /* ---- Wings ---- */
    case "wings-bloodwing":
    case "wings-voidseraph":
    case "wings-royal":
    case "wings-ashen":
    case "wings-phoenix":     return wings();

    /* ---- Hats ---- */
    case "hats-golden-crown": return crown("#e50924");
    case "hats-royal-crown":  return crown(GOLD.hi, c.c2);
    case "hats-top-hat":
      px(7, 2, 6, 1, "#26262b");
      px(7, 3, 6, 5, "#17171a");
      px(7, 4, 1, 4, "#26262b");
      px(7, 8, 6, 1, "#e50924");
      px(9, 8, 2, 1, GOLD.mid);
      px(4, 8, 1, 1, "#17171a"); px(15, 8, 1, 1, "#17171a");
      px(5, 9, 10, 1, "#17171a");
      px(5, 10, 10, 1, "#0a0a0b");
      return R;
    case "hats-witch-hat":
      px(10, 2, 1, 1, "#b57bff");
      px(10, 3, 2, 1, "#8b45ff");
      px(9, 4, 3, 1, "#8b45ff");
      px(9, 5, 4, 1, "#8b45ff");
      px(8, 6, 5, 1, "#8b45ff");
      px(7, 7, 6, 1, "#8b45ff");
      px(9, 2, 1, 1, "#b57bff"); px(9, 4, 1, 1, "#b57bff"); px(8, 6, 1, 1, "#b57bff"); px(7, 7, 1, 1, "#b57bff");
      px(7, 8, 6, 1, GOLD.mid);
      px(9, 8, 1, 1, GOLD.hi);
      px(4, 9, 12, 1, "#5b2bb0");
      px(5, 10, 10, 1, "#3d1c7a");
      return R;
    case "hats-devil-horns":
      px(7, 8, 1, 2, c.c3);
      px(6, 6, 1, 3, c.c2);
      px(5, 4, 1, 3, c.c2);
      px(5, 4, 1, 1, c.c1);
      px(12, 8, 1, 2, c.c3);
      px(13, 6, 1, 3, c.c2);
      px(14, 4, 1, 3, c.c2);
      px(14, 4, 1, 1, c.c1);
      px(8, 10, 4, 1, c.c3);
      return R;
    case "hats-headphones":
      px(8, 1, 4, 1, "#26262b");
      px(7, 2, 1, 3, "#26262b");
      px(12, 2, 1, 3, "#26262b");
      px(5, 5, 3, 5, "#0a0a0b");
      px(12, 5, 3, 5, "#0a0a0b");
      px(7, 6, 1, 3, "#e50924");
      px(12, 6, 1, 3, "#e50924");
      px(5, 6, 1, 3, "#26262b");
      px(14, 6, 1, 3, "#26262b");
      return R;

    /* ---- Auras ---- */
    case "aura-goldenhalo": return halo();
    case "aura-crimson":    return ring(5.6, 3.6, { inner: c.c1 });
    case "aura-void":       return ring(5.8, 3.8, { inner: c.c1 });
    case "aura-phantom":    return ring(5.4, 3.4, {});
    case "aura-hellfire":   return ring(5.8, 3.8, { inner: c.c1 });

    /* ---- Particles ---- */
    case "part-crimsonsparks":
      star(3, 2, c.c2, "#ffffff"); star(13, 3, c.c2, c.c1);
      star(6, 7, c.c1, "#ffffff"); star(14, 8, c.c2, c.c1);
      star(9, 10, c.c1, "#ffffff");
      return R;
    case "part-embertrail":
      [[4, 5], [8, 2], [12, 6], [16, 3], [6, 9], [14, 9]].forEach(([x, y]) => {
        px(x, y, 1, 1, c.c1); px(x, y + 1, 1, 1, c.c2); px(x, y + 2, 1, 1, c.c3);
      });
      return R;
    case "part-voidspecks":
      [[3, 2], [7, 5], [12, 3], [16, 7], [5, 9], [10, 8], [14, 11], [8, 11]].forEach(([x, y], i) => {
        px(x, y, i % 3 === 0 ? 2 : 1, i % 3 === 0 ? 2 : 1, i % 2 ? c.c1 : c.c2);
      });
      return R;
    case "part-royaldust":
      star(3, 3, GOLD.mid, GOLD.hi); star(13, 2, GOLD.mid, GOLD.hi);
      star(6, 8, GOLD.hi, "#ffffff"); star(15, 8, GOLD.mid, GOLD.hi);
      star(10, 5, GOLD.hi, "#ffffff");
      return R;

    /* ---- Emotes ---- */
    case "emote-victory":     return player("victory");
    case "emote-shadowbow":   return player("bow");
    case "emote-royalwave":   return player("wave");
    case "emote-infernoroar": return player("roar");

    /* ---- Effects ---- */
    case "fx-crimsonslash":
      for (let i = 0; i < 8; i++) { px(3 + i, 10 - i, 1, 1, c.c3); px(4 + i, 10 - i, 1, 1, c.c2); px(5 + i, 10 - i, 1, 1, c.c1); }
      px(13, 2, 1, 1, "#ffffff");
      return R;
    case "fx-voidrift":
      px(9, 2, 2, 9, "#150525");
      px(8, 3, 1, 7, c.c2); px(11, 3, 1, 7, c.c2);
      px(9, 1, 2, 1, c.c1); px(9, 11, 2, 1, c.c1);
      px(9, 6, 1, 1, c.c1);
      return R;
    case "fx-emberburst":
      px(9, 6, 2, 2, c.c1);
      px(9, 2, 2, 3, c.c2); px(9, 9, 2, 3, c.c2);
      px(4, 6, 3, 2, c.c2); px(13, 6, 3, 2, c.c2);
      px(5, 3, 1, 1, c.c1); px(14, 3, 1, 1, c.c1);
      px(5, 10, 1, 1, c.c1); px(14, 10, 1, 1, c.c1);
      return R;
    case "fx-royalflair":
      px(9, 5, 2, 2, GOLD.hi);
      [[4, 2], [8, 1], [13, 2], [16, 5], [3, 7], [6, 10], [12, 11], [16, 9], [10, 3]].forEach(([x, y], i) => {
        px(x, y, 1, 1, i % 2 ? GOLD.hi : GOLD.mid);
      });
      return R;

    /* ---- Nametags ---- */
    case "tag-admin":
    case "tag-void":
    case "tag-royal":
    case "tag-blood":
      px(2, 4, 16, 5, c.c2);
      px(3, 5, 14, 3, B);
      return R;

    /* ---- Titles ---- */
    case "title-admin":
    case "title-voidborn":
    case "title-shadowwalker":
    case "title-bloodchamp":
      px(2, 4, 16, 5, c.c2);
      px(2, 4, 16, 1, c.c1);
      px(2, 8, 16, 1, c.c3);
      px(0, 5, 2, 3, c.c3);
      px(18, 5, 2, 3, c.c3);
      return R;

    default:
      return cape({});
  }
}

/* ---------- Render helpers ---------- */

function rectsToSVG(rects, transform = "") {
  const body = rects.map(([x, y, w, h, col]) =>
    `<rect x="${x * 6}" y="${y * 6}" width="${w * 6}" height="${h * 6}" fill="${col}"/>`).join("");
  return transform ? `<g transform="${transform}">${body}</g>` : body;
}

function acCosmeticSVG(item) {
  let art = rectsToSVG(acArt(item));
  if (item.cat === "nametags") {
    art += `<text x="60" y="43.5" text-anchor="middle" font-family="Chakra Petch, sans-serif" font-weight="700" font-size="10" letter-spacing="1.5" fill="#ffffff">${item.name.toUpperCase().slice(0, 14)}</text>`;
  }
  if (item.cat === "titles") {
    art += `<text x="60" y="44" text-anchor="middle" font-family="Chakra Petch, sans-serif" font-weight="700" font-size="10" letter-spacing="1" fill="#0c0c0d">${item.name.toUpperCase().slice(0, 14)}</text>`;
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
    if (it.cat === "hats") {
      return rectsToSVG(acArt(it), "translate(49 6) scale(0.52)");
    }
    if (it.cat === "particles") {
      let dots = "";
      const pts = [[30, 40], [128, 52], [44, 120], [118, 110], [70, 10], [96, 170], [40, 170], [124, 150]];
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
      [[80, 26], [146, 96], [80, 166], [14, 96]].forEach((p) => {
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
