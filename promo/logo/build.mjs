// Tili logo family: one pin character, drawn once, dressed for each use.
// node promo/logo/build.mjs  → writes SVGs to promo/logo/out/ and public/brand/
import fs from "node:fs";
import path from "node:path";

const OUT = path.resolve(import.meta.dirname, "out");
fs.mkdirSync(OUT, { recursive: true });

const C = {
  green: "#2D4A2F", greenDeep: "#1E3321", sage: "#6B8E7F", gold: "#C8963E", goldLight: "#E2B866", cream: "#FDFAF4",
  ink: "#2A1712",
};
// Two body colours: Tili is terracotta-coral, Tuli is honey-gold.
const SKIN = {
  tili: { hi: "#FFC2A8", mid: "#F2805F", low: "#D45B3E", edge: "#A9412B", limb: "#E06C4D", cheek: "#FF8E78" },
  tuli: { hi: "#FFF0C2", mid: "#F2C25E", low: "#D89A31", edge: "#A8731F", limb: "#E4AA42", cheek: "#FF9E7E" },
};

const PIN = "M100 202C80 174 38 142 38 92A62 62 0 1 1 162 92C162 142 120 174 100 202Z";

function defs(id, s) {
  return `
  <radialGradient id="${id}-body" cx="36%" cy="26%" r="82%">
    <stop offset="0" stop-color="${s.hi}"/><stop offset=".42" stop-color="${s.mid}"/>
    <stop offset=".86" stop-color="${s.low}"/><stop offset="1" stop-color="${s.edge}"/>
  </radialGradient>
  <linearGradient id="${id}-shine" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#fff" stop-opacity=".85"/><stop offset="1" stop-color="#fff" stop-opacity="0"/>
  </linearGradient>
  <radialGradient id="${id}-face" cx="42%" cy="34%" r="70%">
    <stop offset="0" stop-color="#FFFFFF"/><stop offset=".7" stop-color="#FFF8EC"/><stop offset="1" stop-color="#F0DFC6"/>
  </radialGradient>
  <radialGradient id="${id}-eye" cx="40%" cy="35%" r="70%">
    <stop offset="0" stop-color="#4A3A33"/><stop offset="1" stop-color="${C.ink}"/>
  </radialGradient>
  <linearGradient id="${id}-leafA" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8DBA6A"/><stop offset="1" stop-color="#3E6B3A"/></linearGradient>
  <linearGradient id="${id}-leafB" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#A9CF82"/><stop offset="1" stop-color="#4F7E45"/></linearGradient>
  <radialGradient id="${id}-sun" cx="38%" cy="35%" r="70%"><stop offset="0" stop-color="#FFF1B8"/><stop offset=".55" stop-color="${C.goldLight}"/><stop offset="1" stop-color="${C.gold}"/></radialGradient>
  <radialGradient id="${id}-heart" cx="35%" cy="30%" r="80%"><stop offset="0" stop-color="#FFD9A0"/><stop offset=".6" stop-color="${C.goldLight}"/><stop offset="1" stop-color="${C.gold}"/></radialGradient>
  <radialGradient id="${id}-ground" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="${C.green}" stop-opacity=".28"/><stop offset="1" stop-color="${C.green}" stop-opacity="0"/></radialGradient>`;
}

// The pin itself, with face, 3D shading and the topper (leaf sprout for Tili, AI spark for Tuli).
function pin(id, s, who, { face = true, topper = true, heart = true } = {}) {
  const sprout = `
    <path d="M100 32C100 24 101 18 104 12" stroke="#4F7E45" stroke-width="3.2" fill="none" stroke-linecap="round"/>
    <path d="M103 16C107 6 118 2 128 4C125 14 115 19 103 16Z" fill="url(#${id}-leafA)"/>
    <path d="M106.5 13.5L121 6.5" stroke="#E9F3D8" stroke-width="1.3" stroke-linecap="round" opacity=".8"/>
    <path d="M101 20C95 11 84 9 76 13C80 21 90 24 101 20Z" fill="url(#${id}-leafB)"/>`;
  const spark = `
    <path d="M100 34V24" stroke="${s.low}" stroke-width="3.2" stroke-linecap="round"/>
    <path d="M100 -2C101.6 7.5 105.5 11.4 115 13C105.5 14.6 101.6 18.5 100 28C98.4 18.5 94.5 14.6 85 13C94.5 11.4 98.4 7.5 100 -2Z" fill="${C.cream}" stroke="${s.edge}" stroke-width="1.2" stroke-linejoin="round"/>
    <circle cx="119" cy="1" r="3" fill="${C.cream}"/><circle cx="81" cy="25" r="2" fill="${C.cream}" opacity=".85"/>`;
  return `
  ${topper ? (who === "tuli" ? spark : sprout) : ""}
  <path d="${PIN}" fill="url(#${id}-body)"/>
  <path d="${PIN}" fill="none" stroke="${s.edge}" stroke-opacity=".35" stroke-width="1.5"/>
  <path d="M58 70C66 46 86 34 106 33C88 41 74 54 68 72C66 79 56 78 58 70Z" fill="url(#${id}-shine)" opacity=".75"/>
  <ellipse cx="146" cy="128" rx="6" ry="16" transform="rotate(28 146 128)" fill="#fff" opacity=".12"/>
  ${face ? `
  <circle cx="100" cy="91" r="41" fill="${s.edge}" opacity=".18" transform="translate(1.5 3)"/>
  <circle cx="100" cy="90" r="41" fill="url(#${id}-face)"/>
  <ellipse cx="86" cy="84" rx="5.2" ry="7" fill="url(#${id}-eye)"/>
  <ellipse cx="114" cy="84" rx="5.2" ry="7" fill="url(#${id}-eye)"/>
  <circle cx="84.3" cy="81.2" r="2" fill="#fff"/><circle cx="112.3" cy="81.2" r="2" fill="#fff"/>
  <circle cx="87.6" cy="86.8" r=".9" fill="#fff" opacity=".8"/><circle cx="115.6" cy="86.8" r=".9" fill="#fff" opacity=".8"/>
  <path d="M85 99C89 112 111 112 115 99C108 102 92 102 85 99Z" fill="#8E3424"/>
  <path d="M92 106.5C96 103.5 104 103.5 108 106.5C104 109.5 96 109.5 92 106.5Z" fill="#F27B6B"/>
  <ellipse cx="72" cy="98" rx="7.5" ry="4.8" fill="${s.cheek}" opacity=".55"/>
  <ellipse cx="128" cy="98" rx="7.5" ry="4.8" fill="${s.cheek}" opacity=".55"/>` : ""}
  ${heart ? `<path d="M100 165C92 158 86 153 86 146.5C86 142 89.5 139 93.4 139C96.2 139 98.6 140.6 100 143C101.4 140.6 103.8 139 106.6 139C110.5 139 114 142 114 146.5C114 153 108 158 100 165Z" fill="url(#${id}-heart)" stroke="${s.edge}" stroke-opacity=".35" stroke-width="1"/>
  <ellipse cx="94" cy="144" rx="3" ry="1.8" fill="#fff" opacity=".6"/>` : ""}`;
}

function sun(id, cx, cy, r) {
  const rays = Array.from({ length: 8 }, (_, i) => {
    const a = (i * Math.PI) / 4, r1 = r + 4, r2 = r + 10;
    return `<path d="M${(cx + r1 * Math.cos(a)).toFixed(1)} ${(cy + r1 * Math.sin(a)).toFixed(1)}L${(cx + r2 * Math.cos(a)).toFixed(1)} ${(cy + r2 * Math.sin(a)).toFixed(1)}" stroke="${C.goldLight}" stroke-width="3" stroke-linecap="round"/>`;
  }).join("");
  return `${rays}<circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#${id}-sun)"/><circle cx="${cx - r * 0.35}" cy="${cy - r * 0.35}" r="${r * 0.25}" fill="#fff" opacity=".55"/>`;
}

function bubble(x, y) {
  return `<g transform="translate(${x} ${y})">
    <path d="M-20 -30H18A8 8 0 0 1 26 -22V-4A8 8 0 0 1 18 4H-2L-12 12L-10 4H-20A8 8 0 0 1 -28 -4V-22A8 8 0 0 1 -20 -30Z" fill="${C.cream}" stroke="${C.green}" stroke-opacity=".25" stroke-width="1.5"/>
    <circle cx="-11" cy="-13" r="3.2" fill="${C.green}"/><circle cx="-1" cy="-13" r="3.2" fill="${C.sage}"/><circle cx="9" cy="-13" r="3.2" fill="${C.gold}"/>
  </g>`;
}

function basket(x, y) {
  return `<g transform="translate(${x} ${y})">
    <path d="M-15 -4A15 15 0 0 1 15 -4" stroke="#8A5A2B" stroke-width="3.2" fill="none" stroke-linecap="round"/>
    <path d="M-12 -8L-4 -20L4 -8Z" fill="#F4E2C4"/><path d="M-1 -9C2 -24 10 -26 14 -22C12 -16 8 -11 3 -7Z" fill="#D9A15E"/>
    <path d="M-18 -6H18L14 14H-14Z" fill="#C08848"/>
    <path d="M-18 -6H18L17 -1H-17Z" fill="#E7B474"/>
    <path d="M-13 3H13M-12 8H12M-8 -6L-7 14M0 -6V14M8 -6L7 14" stroke="#8A5A2B" stroke-width="1.2" opacity=".6"/>
    <path d="M-17 -6L-7 4L2 -6Z" fill="#E86A55"/><path d="M-13 -6L-10 -3L-7 -6M-7 -2L-4 1L-1 -2" stroke="#fff" stroke-width="1.4" fill="none"/>
  </g>`;
}

// Full character: waving, picnic basket, little boots, ground shadow, sun.
function mascot(who, { withSun = true, withBasket = true } = {}) {
  const s = SKIN[who], id = `${who}m`;
  return `<g>
  <ellipse cx="100" cy="226" rx="54" ry="9" fill="url(#${id}-ground)"/>
  <path d="M90 178L86 212" stroke="${s.limb}" stroke-width="8" stroke-linecap="round"/>
  <path d="M110 178L114 212" stroke="${s.limb}" stroke-width="8" stroke-linecap="round"/>
  <path d="M74 214C74 208 80 206 88 207C93 208 95 213 93 217H77C75 217 74 216 74 214Z" fill="#9A6B3C"/>
  <path d="M126 214C126 208 120 206 112 207C107 208 105 213 107 217H123C125 217 126 216 126 214Z" fill="#9A6B3C"/>
  <path d="M77 210C80 208 85 208 88 209" stroke="#C99A62" stroke-width="2" stroke-linecap="round" fill="none"/>
  ${pin(id, s, who)}
  <path d="M158 112C170 104 178 94 182 80" stroke="${s.limb}" stroke-width="8" stroke-linecap="round" fill="none"/>
  <circle cx="183" cy="75" r="8" fill="${s.limb}"/><circle cx="180.5" cy="72.5" r="2.6" fill="#fff" opacity=".35"/>
  <path d="M190 62C193 58 196 57 199 58M188 52C190 47 193 45 196 45" stroke="${C.goldLight}" stroke-width="2.4" stroke-linecap="round" fill="none"/>
  <path d="M43 118C34 126 28 134 26 144" stroke="${s.limb}" stroke-width="8" stroke-linecap="round" fill="none"/>
  ${who === "tili" ? (withBasket ? basket(24, 160) : "") : bubble(22, 136)}
  <circle cx="26" cy="146" r="7.5" fill="${s.limb}"/>
  ${withSun ? sun(id, 168, 26, 12) : ""}
  </g>`;
}

const svg = (vb, body, title, extra = "") =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}"${extra}><title>${title}</title>${body}</svg>`;

const files = {};

// 1. Compact marks (header, favicon, chat): head-and-body pin, no limbs.
for (const who of ["tili", "tuli"]) {
  const id = `${who}c`, s = SKIN[who];
  files[`${who}-mark.svg`] = svg("22 -6 166 214", `<defs>${defs(id, s)}</defs>${pin(id, s, who, { heart: false })}${who === "tili" ? sun(id, 162, 22, 11) : ""}`, who === "tili" ? "Tili" : "Tuli");
  // Full-body character for hero, login, empty states.
  files[`${who}-character.svg`] = svg(who === "tuli" ? "-14 -10 224 245" : "0 -10 210 245", `<defs>${defs(`${who}m`, s)}</defs>${mascot(who, { withBasket: who === "tili" })}`, who === "tili" ? "Tili" : "Tuli");
}

// Floating Tuli button: the whole character with her chat bubble, no sun, tight frame.
files["tuli-fab.svg"] = svg("-10 -6 214 242", `<defs>${defs("tulif", SKIN.tuli)}</defs>${mascot("tuli", { withSun: false }).replaceAll("tulim-", "tulif-")}`, "Tuli");

// 2. App icon: forest-green tile, warm sun glow, cream hill with a picnic blanket, Tili waving.
function appIcon({ maskable = false, square = false } = {}) {
  const id = "tilim", s = SKIN.tili;
  const r = square || maskable ? 0 : 230;
  const scale = maskable ? 3.0 : 3.55, tx = 512 - 105 * scale, ty = maskable ? 150 : 95;
  return svg("0 0 1024 1024", `<defs>${defs(id, s)}
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3F6845"/><stop offset=".55" stop-color="${C.green}"/><stop offset="1" stop-color="${C.greenDeep}"/></linearGradient>
    <radialGradient id="glow" cx="80%" cy="14%" r="55%"><stop offset="0" stop-color="${C.goldLight}" stop-opacity=".55"/><stop offset="1" stop-color="${C.goldLight}" stop-opacity="0"/></radialGradient>
    <linearGradient id="hill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F7EEDC"/><stop offset="1" stop-color="#E6D5B5"/></linearGradient>
    <linearGradient id="gloss" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".16"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/></linearGradient>
    <pattern id="check" width="40" height="40" patternUnits="userSpaceOnUse" patternTransform="rotate(-8)"><rect width="40" height="40" fill="#F3D9C9"/><rect width="20" height="20" fill="#E8775A" opacity=".75"/><rect x="20" y="20" width="20" height="20" fill="#E8775A" opacity=".75"/></pattern>
  </defs>
  <clipPath id="tile"><rect width="1024" height="1024" rx="${r}"/></clipPath>
  <g clip-path="url(#tile)">
  <rect width="1024" height="1024" fill="url(#bg)"/>
  <rect width="1024" height="1024" fill="url(#glow)"/>
  <path d="M0 840C170 770 330 750 512 760C700 770 860 800 1024 850V1024H0Z" fill="url(#hill)"/>
  <path d="M300 880L700 858L760 930L250 960Z" fill="url(#check)" opacity=".9"/>
  <path d="M120 820C140 800 160 800 170 820M850 836C870 815 892 815 900 836" stroke="#7FA86A" stroke-width="10" stroke-linecap="round" fill="none"/>
  <g transform="translate(${tx} ${ty}) scale(${scale})">${mascot("tili", { withSun: true })}</g>
  ${square || maskable ? "" : `<rect width="1024" height="1024" fill="url(#gloss)"/>`}
  </g>`, "Tili", "");
}
files["app-icon.svg"] = appIcon();
files["app-icon-square.svg"] = appIcon({ square: true });
files["app-icon-maskable.svg"] = appIcon({ maskable: true });

// 3. Tuli app badge (chat avatar on green).
{
  const id = "tulim", s = SKIN.tuli;
  files["tuli-badge.svg"] = svg("0 0 256 256", `<defs>${defs(id, s)}
    <radialGradient id="tbg" cx="35%" cy="25%" r="85%"><stop offset="0" stop-color="#47734C"/><stop offset="1" stop-color="${C.greenDeep}"/></radialGradient></defs>
    <clipPath id="tclip"><circle cx="128" cy="128" r="128"/></clipPath>
    <circle cx="128" cy="128" r="128" fill="url(#tbg)"/>
    <g clip-path="url(#tclip)"><g transform="translate(-7 6) scale(1.35)">${pin(id, s, "tuli", { heart: false })}</g></g>`, "Tuli");
}

// 4. Favicon: the compact Tili mark on cream with a thin edge, legible at 16–32px.
{
  const id = "fav", s = SKIN.tili;
  files["favicon.svg"] = svg("0 0 64 64", `<defs>${defs(id, s)}</defs><g transform="translate(4.6 1.4) scale(.3)">${pin(id, s, "tili", { heart: false })}</g>`, "Tili");
}

for (const [name, body] of Object.entries(files)) fs.writeFileSync(path.join(OUT, name), body);
console.log("wrote", Object.keys(files).join(", "));
