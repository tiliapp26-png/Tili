// Tili logo: a geometric Tet in a coral circle, with a green dot.
// node promo/logo/refresh/build-tet.mjs → SVGs in ./tet/ and the Express sheet tet-logo-sheet.html
import fs from "node:fs";
import path from "node:path";

const DIR = path.join(import.meta.dirname, "tet");
fs.mkdirSync(DIR, { recursive: true });

const C = {
  coral: "#F2805F", coralDeep: "#D45B3E", green: "#2D4A2F", cream: "#FDFAF4", sand: "#F5F0E8",
  sage: "#6B8E7F", gold: "#C8963E", ink: "#1A1A1A",
};
// Version 1: a cream Tet on a forest-green tile, with a leaf on its tall arm and a coral dot.
const TET = "M58 62V112C58 140 76 156 100 156C124 156 142 140 142 112C142 88 128 74 108 74C96 74 88 80 88 92";
const LEAF = "M58 56C56 40 64 28 80 24C82 40 74 52 58 56Z";
const tet = (c) => `<path d="${TET}" stroke="${c}" stroke-width="20" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`;
const LEAF_GREEN = "#86B565";

// The letter with its leaf and dot, no background.
const letter = (fg = C.green, dot = C.coral, leaf = LEAF_GREEN) =>
  tet(fg) + `<path d="${LEAF}" fill="${leaf}"/>` + `<circle cx="112" cy="116" r="13" fill="${dot}"/>`;
// Marks, all on a 200×200 grid.
const mark = ({ bg = C.green, fg = C.cream, dot = C.coral, leaf = LEAF_GREEN } = {}) =>
  `<rect x="8" y="8" width="184" height="184" rx="46" fill="${bg}"/>` + letter(fg, dot, leaf);

const VARIANTS = {
  "tili-mark": mark(),
  "tili-app-icon": `<rect width="200" height="200" fill="${C.green}"/>` + letter(C.cream, C.coral),
  "tili-mark-mono-black": mark({ bg: C.ink, fg: "#FFFFFF", dot: "#FFFFFF", leaf: "#FFFFFF" }),
  "tili-mark-mono-white": mark({ bg: "#FFFFFF", fg: C.ink, dot: C.ink, leaf: C.ink }),
  "tili-letter": letter(),
  "favicon": mark(),
};
const svgFile = (inner, label = "Tili") => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" role="img" aria-label="${label}">${inner}</svg>`;
for (const [n, inner] of Object.entries(VARIANTS)) fs.writeFileSync(path.join(DIR, `${n}.svg`), svgFile(inner));

// Horizontal lockups as SVG (text as live Rubik text).
const lockup = (dark) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 620 200" role="img" aria-label="Tili">
  <g transform="translate(420 0)">${dark ? mark({ bg: C.cream, fg: C.green }) : mark()}</g>
  <text x="396" y="126" text-anchor="end" direction="rtl" font-family="Rubik" font-weight="900" font-size="120" fill="${dark ? C.cream : C.green}">טילי</text>
  <text x="396" y="182" text-anchor="end" font-family="Rubik" font-weight="700" font-size="44" fill="${C.coral}">Tili</text>
</svg>`;
fs.writeFileSync(path.join(DIR, "tili-lockup-light.svg"), lockup(false));
fs.writeFileSync(path.join(DIR, "tili-lockup-dark.svg"), lockup(true));

// ---------- Express sheet ----------
const inl = (inner, s) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="${s}" height="${s}">${inner}</svg>`;
const FONT = `'rubik', 'Rubik', sans-serif`;
const slide = (bg, body, label) => `
<div class="slide" data-canvas-width="1920" data-canvas-height="1080" aria-label="${label}"
  style="position:relative;width:1920px;height:1080px;overflow:hidden;background:${bg};font-family:${FONT};">
${body}
</div>`;
const T = (t, css, dir = "rtl") => `<p dir="${dir}" style="position:absolute;margin:0;${css}">${t}</p>`;
const B = (inner, css) => `<div style="position:absolute;${css}">${inner}</div>`;
const at = (inner, x, y, s) => B(inl(inner, s), `left:${x}px;top:${y}px;width:${s}px;height:${s}px;`);

const s1 = slide(C.cream, `
  ${at(mark(), 710, 130, 500)}
  ${T("טילי", `left:560px;top:680px;width:800px;text-align:center;font-size:170px;line-height:1;font-weight:900;color:${C.green};`)}
  ${T("מדריך הפנאי הכשר · Tili", `left:460px;top:890px;width:1000px;text-align:center;font-size:42px;line-height:1.2;font-weight:500;color:${C.sage};`)}
  ${T("לוגו חדש — 2026", `left:1460px;top:70px;width:400px;text-align:right;font-size:30px;line-height:1.2;font-weight:500;color:${C.coralDeep};`)}
`, "Hero");

const lock = (x, y, dark) => `
  ${at(dark ? mark({ bg: C.cream, fg: C.green }) : mark(), x + 560, y, 230)}
  ${T("טילי", `left:${x}px;top:${y + 20}px;width:530px;text-align:right;font-size:150px;line-height:1;font-weight:900;color:${dark ? C.cream : C.green};`)}
  ${T("Tili", `left:${x}px;top:${y + 180}px;width:530px;text-align:right;font-size:56px;line-height:1;font-weight:700;color:${C.coral};`, "ltr")}`;
const s2 = slide(C.cream, `
  ${B("", `left:960px;top:0;width:960px;height:1080px;background:${C.green};`)}
  ${lock(90, 400, false)}
  ${lock(1050, 400, true)}
  ${T("לוגו אופקי · רקע בהיר", `left:90px;top:880px;width:790px;text-align:right;font-size:32px;line-height:1.2;font-weight:500;color:${C.sage};`)}
  ${T("לוגו אופקי · רקע כהה", `left:1050px;top:880px;width:790px;text-align:right;font-size:32px;line-height:1.2;font-weight:500;color:#C9D6C9;`)}
`, "Lockups");

let sx = 120;
const sizes = [16, 24, 32, 48, 96].map((s) => {
  const el = at(mark(), sx, 760 - s, s) + T(`${s}px`, `left:${sx - 22}px;top:790px;width:${s + 44}px;text-align:center;font-size:24px;line-height:1;font-weight:500;color:${C.sage};`, "ltr");
  sx += s + 90;
  return el;
}).join("");
const s3 = slide(C.sand, `
  ${B("", `left:1220px;top:200px;width:520px;height:520px;border-radius:116px;background:${C.green};`)}
  ${at(letter(C.cream, C.coral), 1272, 252, 416)}
  ${T("אייקון אפליקציה", `left:1220px;top:760px;width:520px;text-align:center;font-size:32px;line-height:1.2;font-weight:500;color:${C.sage};`)}
  ${at(VARIANTS["tili-mark-mono-black"], 160, 170, 220)}
  ${at(VARIANTS["tili-mark-mono-white"], 440, 170, 220)}
  ${at(letter(), 720, 170, 220)}
  ${T("צבע אחד · שחור, לבן, והאות לבדה", `left:120px;top:430px;width:880px;text-align:left;font-size:30px;line-height:1.3;font-weight:500;color:${C.sage};`)}
  ${sizes}
  ${T("גדלים קטנים: הסמל נשאר ברור גם ב־16 פיקסלים", `left:120px;top:860px;width:880px;text-align:left;font-size:30px;line-height:1.3;font-weight:500;color:${C.sage};`)}
`, "Icons and sizes");

const sw = [["אלמוג", C.coral], ["אלמוג כהה", C.coralDeep], ["ירוק יער", C.green], ["מרווה", C.sage], ["זהב חם", C.gold], ["קרם", C.cream]];
const swatches = sw.map(([n, hex], i) => {
  const x = 1600 - i * 280;
  return B("", `left:${x}px;top:330px;width:220px;height:300px;border-radius:32px;background:${hex};${hex === C.cream ? "border:2px solid #E2DCCD;" : ""}`)
    + T(n, `left:${x}px;top:660px;width:220px;text-align:center;font-size:34px;line-height:1.2;font-weight:700;color:${C.green};`)
    + T(hex, `left:${x}px;top:712px;width:220px;text-align:center;font-size:28px;line-height:1.2;font-weight:400;color:${C.sage};`, "ltr");
}).join("");
const s4 = slide(C.cream, `
  ${T("צבעים", `left:1220px;top:150px;width:600px;text-align:right;font-size:72px;line-height:1.1;font-weight:900;color:${C.green};`)}
  ${swatches}
  ${T("גופן: Rubik — בעברית ובאנגלית", `left:1020px;top:860px;width:800px;text-align:right;font-size:36px;line-height:1.3;font-weight:500;color:${C.sage};`)}
`, "Palette");

const page = (fontLink) => `<!DOCTYPE html>
<html lang="he" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="hz:slide-selector" content=".slide">
<title>Tili — לוגו ט׳</title>
${fontLink}
<style>html,body{margin:0;padding:0;background:#ddd}.slide{margin:0 auto}</style>
</head>
<body>
${s1}${s2}${s3}${s4}
</body>
</html>`;
fs.writeFileSync(path.join(import.meta.dirname, "tet-logo-sheet.html"), page(`<link rel="stylesheet" href="https://use.typekit.net/sqe8lgw.css">`));
fs.writeFileSync(path.join(import.meta.dirname, "tet-preview.html"), page(`<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Rubik:wght@400;500;700;900&display=block">`));
console.log("ok", fs.readdirSync(DIR).join(", "));
