/**
 * Text lookup for multilingual sites.
 *
 * Platform file: the service ships and refreshes it, a site never edits it.
 * The catalogs and the language list come from `src/locales/index.ts`, which
 * the service generates. Pages call `__t` / `__tr` through the i18n
 * transform; their arguments are the main-language text, so a missing
 * translation shows the main text.
 *
 * The active language is resolved once, synchronously, when this module is
 * first evaluated, so module-level data arrays read the right language. A
 * language switch (`setLanguage`, used by the template's `LanguageSwitcher`)
 * reloads the page; in the editor's preview the editor swaps in a page loaded
 * in the language instead. On the server (pre-render) there is no `window`:
 * the build names the language it renders (`__WVC_SSR_LANGUAGE__`), else the
 * main language is used.
 *
 * A site in URL mode has one URL per language (`/fr/about/`): the theme names
 * the page's language (`WVC.urlLanguage`) and its address in every language
 * (`WVC.languageUrls`). The URL then decides, and a switch goes to the other
 * address. Without them (switcher mode, previews) nothing changes.
 */
import { createElement, Fragment, type ReactNode } from "react";
import { CATALOGS, DIRECTIONS, LANGUAGES, MAIN_LANGUAGE } from "../locales/index";
import "./i18n.css";

/** An inline element around its content, an opaque element, or a variable's value. */
type Part = (c: ReactNode) => ReactNode;

/** `<n>` opens part n, `</n>` closes it, `<n/>` is an empty part. */
type Placeholder = { index: number; children: Segment[] | null };
type Segment = string | Placeholder;

const STORAGE_KEY = "wvc_lang";
const COOKIE_MAX_AGE_SECONDS = 365 * 24 * 60 * 60;
const TAG = /<(\/?)(\d+)\s*(\/?)>/g;

/** The site language `value` names (any case), or `null`. */
function siteLanguage(value: string | null | undefined): string | null {
  if (!value) return null;
  const wanted = value.trim().toLowerCase();
  return LANGUAGES.find((language) => language.toLowerCase() === wanted) ?? null;
}

function readQuery(): string | null {
  try {
    return new URLSearchParams(window.location.search).get("lang");
  } catch {
    return null;
  }
}

function readStored(): string | null {
  try {
    return window.sessionStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

function store(language: string): void {
  try {
    window.sessionStorage.setItem(STORAGE_KEY, language);
  } catch {
    // Storage blocked (sandboxed frame, privacy mode): the query still applies.
  }
}

function readCookie(): string | null {
  try {
    for (const pair of document.cookie.split(";")) {
      const separator = pair.indexOf("=");
      if (separator > 0 && pair.slice(0, separator).trim() === STORAGE_KEY) {
        return decodeURIComponent(pair.slice(separator + 1).trim());
      }
    }
  } catch {
    // Unreadable or malformed cookie: fall through to the main language.
  }
  return null;
}

function writeCookie(language: string): void {
  try {
    const secure = window.location.protocol === "https:" ? "; Secure" : "";
    document.cookie =
      `${STORAGE_KEY}=${encodeURIComponent(language)}; path=/; ` +
      `max-age=${COOKIE_MAX_AGE_SECONDS}; SameSite=Lax${secure}`;
  } catch {
    // Cookies blocked: the tab's stored choice still applies.
  }
}

/** Set by the editor's preview bridge: the editor shows the language, `true` when it took over. */
type PreviewLanguageHook = (language: string) => boolean;

/** What the theme inlines on a URL-mode page (`window.WVC`). */
type UrlModeParams = {
  urlLanguage?: unknown;
  languageUrls?: Record<string, unknown>;
};

function urlModeParams(): UrlModeParams | null {
  try {
    const params = (window as { WVC?: unknown }).WVC;
    return params && typeof params === "object" ? (params as UrlModeParams) : null;
  } catch {
    return null;
  }
}

/** The page's language when its URL names it (URL mode), else `null`. */
function readUrlLanguage(): string | null {
  const language = urlModeParams()?.urlLanguage;
  return typeof language === "string" ? siteLanguage(language) : null;
}

/** The address of this page in `language` (URL mode), else `null`. */
function languageUrl(language: string): string | null {
  const urls = urlModeParams()?.languageUrls;
  if (!urls || typeof urls !== "object") return null;
  const key = Object.keys(urls).find((code) => siteLanguage(code) === language);
  const url = key === undefined ? undefined : urls[key];
  return typeof url === "string" && url !== "" ? url : null;
}

/** The language the build pre-renders, set before it loads the page bundles. */
function readServerLanguage(): string | null {
  const language = (globalThis as { __WVC_SSR_LANGUAGE__?: unknown })
    .__WVC_SSR_LANGUAGE__;
  return typeof language === "string" ? siteLanguage(language) : null;
}

/** Previews (sandbox, Sandpack) run in a frame; published pages do not. */
function isFramed(): boolean {
  try {
    return window.self !== window.top;
  } catch {
    return true;
  }
}

/**
 * The URL's language (URL mode), `?lang=` (preview, kept for the tab), the
 * tab's choice, the cookie, main.
 */
function resolveLanguage(): string {
  if (LANGUAGES.length < 2) return MAIN_LANGUAGE;
  if (typeof window === "undefined" || typeof document === "undefined") {
    return readServerLanguage() ?? MAIN_LANGUAGE;
  }
  const fromUrl = readUrlLanguage();
  if (fromUrl) return fromUrl;
  const fromQuery = siteLanguage(readQuery());
  if (fromQuery) {
    store(fromQuery);
    return fromQuery;
  }
  return siteLanguage(readStored()) ?? siteLanguage(readCookie()) ?? MAIN_LANGUAGE;
}

/** `<html lang>`, and `data-text-dir` when the text direction differs. */
function applyToDocument(language: string): void {
  if (LANGUAGES.length < 2 || typeof document === "undefined") return;
  try {
    const root = document.documentElement;
    root.setAttribute("lang", language);
    const mainDirection = DIRECTIONS[MAIN_LANGUAGE] ?? "ltr";
    const direction = DIRECTIONS[language] ?? mainDirection;
    if (direction === mainDirection) {
      root.removeAttribute("data-text-dir");
    } else {
      root.setAttribute("data-text-dir", direction);
    }
  } catch {
    // No usable document: the text is still translated.
  }
}

const ACTIVE_LANGUAGE = resolveLanguage();
const ACTIVE_CATALOG =
  ACTIVE_LANGUAGE === MAIN_LANGUAGE ? undefined : CATALOGS[ACTIVE_LANGUAGE];
applyToDocument(ACTIVE_LANGUAGE);

function translation(key: string): string | undefined {
  const text = ACTIVE_CATALOG?.[key]?.text;
  return typeof text === "string" && text !== "" ? text : undefined;
}

/** Split `text` into strings and numbered placeholders; `null` when malformed. */
function parse(text: string): Segment[] | null {
  const root: Segment[] = [];
  const open: { index: number; children: Segment[] }[] = [];
  let current = root;
  let last = 0;
  for (const match of text.matchAll(TAG)) {
    const [tag, closing, digits, selfClosing] = match;
    if (closing && selfClosing) return null;
    if (match.index > last) current.push(text.slice(last, match.index));
    last = match.index + tag.length;
    const index = Number(digits);
    if (selfClosing) {
      current.push({ index, children: null });
    } else if (!closing) {
      const children: Segment[] = [];
      current.push({ index, children });
      open.push({ index, children });
      current = children;
    } else {
      if (open.pop()?.index !== index) return null;
      current = open.length ? open[open.length - 1].children : root;
    }
  }
  if (open.length) return null;
  if (last < text.length) current.push(text.slice(last));
  return root;
}

function render(segments: Segment[], parts: Part[]): ReactNode {
  const nodes = segments.map((segment) =>
    typeof segment === "string" ? segment : renderPlaceholder(segment, parts),
  );
  if (nodes.length === 0) return null;
  if (nodes.length === 1) return nodes[0];
  return createElement(Fragment, null, ...nodes);
}

/** A placeholder with no part renders its content as plain text. */
function renderPlaceholder(placeholder: Placeholder, parts: Part[]): ReactNode {
  const children =
    placeholder.children === null ? undefined : render(placeholder.children, parts);
  const part = parts[placeholder.index - 1];
  return typeof part === "function" ? part(children) : (children ?? null);
}

/** The active language's code. */
export function getLanguage(): string {
  return ACTIVE_LANGUAGE;
}

/** The site's language codes, the main language first. */
export function getLanguages(): string[] {
  return [...LANGUAGES];
}

/**
 * Show the site in `language`: a new document loads in it, since module-level
 * data reads the language once. The tab keeps the choice and the cookie
 * remembers it for later visits. In a preview frame `?lang=` carries it as
 * well (storage may be blocked there); on a published page a `?lang=` is
 * dropped, as it would outrank the choice. A language the site does not have,
 * or the active one, changes nothing. In the editor's sandbox preview the
 * bridge's `__wvcPreviewSetLanguage` takes over: the editor loads the page in
 * the language next to this one and swaps it in, so nothing reloads here.
 * In URL mode the page's address in the language opens instead; nothing is
 * stored, since the URL decides.
 */
export function setLanguage(language: string): void {
  const wanted = siteLanguage(language);
  if (!wanted || wanted === ACTIVE_LANGUAGE) return;
  if (typeof window === "undefined" || typeof document === "undefined") return;
  const address = languageUrl(wanted);
  if (address) {
    window.location.assign(address);
    return;
  }
  store(wanted);
  writeCookie(wanted);
  if (isFramed()) {
    const hook = (window as { __wvcPreviewSetLanguage?: PreviewLanguageHook })
      .__wvcPreviewSetLanguage;
    try {
      if (typeof hook === "function" && hook(wanted) === true) return;
    } catch {
      // The preview could not take it over: switch by reload below.
    }
  }
  try {
    const url = new URL(window.location.href);
    if (isFramed()) {
      url.searchParams.set("lang", wanted);
    } else {
      url.searchParams.delete("lang");
    }
    if (url.href !== window.location.href) {
      window.history.replaceState(window.history.state, "", url.href);
    }
  } catch {
    // No usable URL or history: storage and the cookie still apply.
  }
  window.location.reload();
}

/** The active language's text for `key`, else `fallback` (the main text). */
export function __t(key: string, fallback: string): string {
  return translation(key) ?? fallback;
}

/**
 * Like `__t` for text with inline elements: `<1>…</1>` and `<2/>` render
 * `parts[0]` around its content and `parts[1]` empty. A malformed
 * translation renders `fallback` instead.
 */
export function __tr(key: string, fallback: string, parts: Part[]): ReactNode {
  const translated = translation(key);
  const segments = (translated !== undefined && parse(translated)) || parse(fallback);
  return segments ? render(segments, parts) : fallback;
}

/** `text` with each `<n/>` as `String(values[n - 1])`; `null` for any other tag. */
function fill(text: string, values: unknown[]): string | null {
  let out = "";
  let last = 0;
  for (const match of text.matchAll(TAG)) {
    const [tag, closing, digits, selfClosing] = match;
    const index = Number(digits);
    if (closing || !selfClosing || index < 1 || index > values.length) return null;
    out += text.slice(last, match.index) + String(values[index - 1]);
    last = match.index + tag.length;
  }
  return out + text.slice(last);
}

/**
 * Like `__t` for a text with values (a template literal in the code): each
 * `<n/>` shows `values[n - 1]`. A malformed translation shows `fallback`.
 */
export function __ts(key: string, fallback: string, values: unknown[]): string {
  const translated = translation(key);
  return (
    (translated !== undefined ? fill(translated, values) : null) ??
    fill(fallback, values) ??
    fallback
  );
}

