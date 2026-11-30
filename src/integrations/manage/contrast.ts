/**
 * The panel takes the site's colours (its theme tokens), and a light brand
 * colour can make text unreadable. Once the page has its styles, this checks
 * every pair the panel draws text and controls with (WCAG contrast: 4.5:1 for text, 3:1 for
 * the brand colour used as links and accents on the page) and, only on the
 * panel page, moves a failing colour the least it takes: text to black or
 * white, the brand colour darker or lighter. The site itself is untouched.
 *
 * Tokens are read as the browser resolves them, so any format works
 * (`hsl(35 45% 65%)`, bare `35 45% 65%`, hex); a fix is written back in the
 * token's own format.
 */

type RGB = [number, number, number];

const PROBE_FALLBACK = "rgb(1, 2, 3)";

function resolve(token: string): RGB | null {
    const el = document.createElement("span");
    el.style.display = "none";
    document.body.appendChild(el);
    try {
        for (const value of [`var(${token})`, `hsl(var(${token}))`]) {
            el.style.color = PROBE_FALLBACK;
            el.style.color = value;
            const got = getComputedStyle(el).color;
            const m = got.match(/rgba?\(([\d.]+),\s*([\d.]+),\s*([\d.]+)/);
            if (m && got !== PROBE_FALLBACK) return [Number(m[1]), Number(m[2]), Number(m[3])];
        }
        return null;
    } finally {
        el.remove();
    }
}

function luminance([r, g, b]: RGB): number {
    const c = [r, g, b].map((v) => {
        const s = v / 255;
        return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
}

export function contrast(a: RGB, b: RGB): number {
    const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
    return (hi + 0.05) / (lo + 0.05);
}

function toHsl([r, g, b]: RGB): [number, number, number] {
    const [rn, gn, bn] = [r / 255, g / 255, b / 255];
    const max = Math.max(rn, gn, bn);
    const min = Math.min(rn, gn, bn);
    const l = (max + min) / 2;
    if (max === min) return [0, 0, l * 100];
    const d = max - min;
    const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    const h = max === rn ? (gn - bn) / d + (gn < bn ? 6 : 0) : max === gn ? (bn - rn) / d + 2 : (rn - gn) / d + 4;
    return [h * 60, s * 100, l * 100];
}

function fromHsl(h: number, s: number, l: number): RGB {
    const sn = s / 100;
    const ln = l / 100;
    const k = (n: number) => (n + h / 30) % 12;
    const a = sn * Math.min(ln, 1 - ln);
    const f = (n: number) => ln - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
    return [Math.round(f(0) * 255), Math.round(f(8) * 255), Math.round(f(4) * 255)];
}

/** The tokens a fix wrote inline, so a palette switch can take them back. */
const written = new Set<string>();

/** Write `rgb` into `token` in the format the token already uses. */
function write(root: HTMLElement, token: string, rgb: RGB): void {
    written.add(token);
    const raw = getComputedStyle(document.documentElement).getPropertyValue(token).trim();
    const [h, s, l] = toHsl(rgb);
    const hsl = `${h.toFixed(1)} ${s.toFixed(1)}% ${l.toFixed(1)}%`;
    // Bare "h s% l%" tokens are wrapped by the stylesheet (hsl(var(--x))).
    root.style.setProperty(token, /^[\d.]/.test(raw) ? hsl : `hsl(${hsl})`);
}

const BLACK: RGB = [0, 0, 0];
const WHITE: RGB = [255, 255, 255];

/** The lightness-shifted colour nearest to `color` that reaches `ratio` on `against`. */
function nudge(color: RGB, against: RGB, ratio: number): RGB {
    const [h, s, l] = toHsl(color);
    const darker = luminance(against) > 0.18;
    for (let step = 1; step <= 100; step++) {
        const candidate = fromHsl(h, s, Math.max(0, Math.min(100, l + (darker ? -step : step))));
        if (contrast(candidate, against) >= ratio) return candidate;
    }
    return darker ? BLACK : WHITE;
}

/** Text on a background: the one of black and white that reads, when the site's does not. */
function textOn(background: RGB): RGB {
    return contrast(BLACK, background) >= contrast(WHITE, background) ? BLACK : WHITE;
}

/**
 * Take back every fix written on `root`, so the stylesheet's palette shows as
 * it is (before a light/dark switch checks the other palette).
 */
export function clearReadableColors(root: HTMLElement = document.documentElement): void {
    for (const token of written) root.style.removeProperty(token);
    written.clear();
}

/**
 * Check and fix the panel's colour pairs. Returns the tokens it changed, for
 * the console. Safe to call more than once.
 */
export function ensureReadableColors(root: HTMLElement = document.documentElement): string[] {
    if (typeof document === "undefined") return [];
    const changed: string[] = [];
    const get = (t: string) => resolve(t);

    const background = get("--background");
    if (!background) return changed;

    const textPairs: [string, string][] = [
        ["--foreground", "--background"],
        ["--muted-foreground", "--background"],
        ["--card-foreground", "--card"],
    ];
    for (const [fg, bg] of textPairs) {
        const f = get(fg);
        const b = get(bg);
        if (f && b && contrast(f, b) < 4.5) {
            write(root, fg, fg === "--muted-foreground" ? nudge(f, b, 4.5) : textOn(b));
            changed.push(fg);
        }
    }

    // The brand colour is drawn as links and accents on the page (3:1), and
    // as the background of the main buttons, under its own text (4.5:1).
    const primary = get("--primary");
    if (primary) {
        let p = primary;
        if (contrast(p, background) < 3) {
            p = nudge(p, background, 3);
            write(root, "--primary", p);
            changed.push("--primary");
        }
        const pf = get("--primary-foreground");
        if (!pf || contrast(pf, p) < 4.5) {
            write(root, "--primary-foreground", textOn(p));
            changed.push("--primary-foreground");
        }
        // A status pill draws the brand colour as text on a 10 % tint of itself (4.5:1).
        const tint = mix(p, background, 0.1);
        if (contrast(p, tint) < 4.5) {
            p = nudge(p, tint, 4.5);
            write(root, "--primary", p);
            if (!changed.includes("--primary")) changed.push("--primary");
            const pf2 = get("--primary-foreground");
            if (!pf2 || contrast(pf2, p) < 4.5) {
                write(root, "--primary-foreground", textOn(p));
                if (!changed.includes("--primary-foreground")) changed.push("--primary-foreground");
            }
        }
    }

    // Every other pair the panel draws (UX rule A3): muted text on cards and on
    // muted fills, text on secondary, accent and popover surfaces (4.5:1).
    const muted = get("--muted-foreground");
    if (muted) {
        const surfaces = ["--card", "--muted"].map(get).filter((c): c is RGB => !!c);
        const worst = surfaces.reduce((acc, s) => (contrast(muted, s) < contrast(muted, acc) ? s : acc), background);
        if (contrast(muted, worst) < 4.5) {
            write(root, "--muted-foreground", nudge(muted, worst, 4.5));
            if (!changed.includes("--muted-foreground")) changed.push("--muted-foreground");
        }
    }
    const surfacePairs: [string, string][] = [
        ["--secondary-foreground", "--secondary"],
        ["--accent-foreground", "--accent"],
        ["--popover-foreground", "--popover"],
    ];
    for (const [fg, bg] of surfacePairs) {
        const f = get(fg);
        const b = get(bg);
        if (f && b && contrast(f, b) < 4.5) {
            write(root, fg, textOn(b));
            changed.push(fg);
        }
    }

    // The destructive colour: as text on the page (4.5:1) and, on a light page,
    // as the fill of destructive buttons under white text (4.5:1).
    const destructive = get("--destructive");
    if (destructive) {
        let d = destructive;
        if (contrast(d, background) < 4.5) d = nudge(d, background, 4.5);
        if (luminance(background) > 0.18 && contrast(WHITE, d) < 4.5) d = nudge(d, WHITE, 4.5);
        if (d !== destructive) {
            write(root, "--destructive", d);
            changed.push("--destructive");
        }
    }

    // Lines that show a control is there: input borders and the focus ring (3:1).
    for (const token of ["--input", "--ring"]) {
        const c = get(token);
        if (c && contrast(c, background) < 3) {
            write(root, token, nudge(c, background, 3));
            changed.push(token);
        }
    }
    return changed;
}

/** `top` laid over `under` at `alpha` opacity: the colour a tinted fill shows. */
function mix(top: RGB, under: RGB, alpha: number): RGB {
    return [0, 1, 2].map((i) => Math.round(top[i] * alpha + under[i] * (1 - alpha))) as RGB;
}

