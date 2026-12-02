/**
 * The dashboard's own language. Staff pick it in the top bar, from the site's
 * languages first and then every language a site can have; it is kept in this
 * browser for this site and starts as the site's main language. The public
 * site, its visitors' language and the plugins' data are untouched: what
 * staff read and edit stays in the main language.
 *
 * Every text a person reads goes through one of three calls, always with
 * English (or, for the site's own words, main-language) source text as a
 * literal, so the platform can find and translate it ahead of time:
 *
 *   t("Saved")                                   one text
 *   t("No {clients} yet", { clients })           with params
 *   tn("{n} booking", "{n} bookings", count)     with a plural ({n} = count)
 *   tc("verb", "Book")                           with a context
 *
 * Call them while rendering, never at module level: the catalogs load after
 * the modules evaluate (a module-level t() stays English).
 *
 * Where the translations come from, merged in this order:
 * - the frame and kit: ./locales/{locale}.ts, shipped with the platform;
 * - each plugin's pages: its languages/admin/{locale}.json, served by the
 *   theme (wvc/v1/manage/i18n), so a plugin's installed version decides;
 * - the site's own words (placeholder values, page titles, text coders
 *   added): src/admin/i18n.generated.ts.
 * A text with no translation shows its source.
 */
import { useSyncExternalStore } from "react";
import { LANGUAGES } from "./locales/languages";
import type { LanguageInfo } from "./locales/languages";

declare const wvcClient: any;
const getWvcClient = (): any =>
    typeof wvcClient !== "undefined" ? wvcClient : (globalThis as any).wvcClient;

/** The site's part (src/admin/i18n.generated.ts, generated per site). */
export interface AdminI18nData {
    /** The site's main language (BCP 47). */
    main: string;
    /** The site's languages, main first. */
    languages: string[];
    /** Plugins whose pages the dashboard shows: their catalogs are fetched. */
    plugins: string[];
    /** WordPress locale -> the site's own words in that language. */
    site: Record<string, Record<string, string[]>>;
}

type Messages = Record<string, string[]>;
type Params = Record<string, string | number | null | undefined>;

/** This browser's choice for this site. */
const STORAGE_KEY = "wvc-admin-lang";
/** The visitors' language key the site runtime and js-utils read (tab first). */
const VISITOR_KEY = "wvc_lang";
/** How long the plugins' catalogs may take before the dashboard shows. */
const PLUGIN_CATALOG_TIMEOUT_MS = 5000;

const ENGLISH: LanguageInfo = LANGUAGES[0];

interface State {
    language: string;
    info: LanguageInfo;
    messages: Messages;
    data: AdminI18nData | null;
    ready: boolean;
}

let state: State = { language: ENGLISH.code, info: ENGLISH, messages: {}, data: null, ready: false };
const listeners = new Set<() => void>();

function publish(next: State): void {
    state = next;
    listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void): () => void {
    listeners.add(listener);
    return () => listeners.delete(listener);
}

/** The offered language `code` names (any case), or null. */
export function findLanguage(code: string | null | undefined): LanguageInfo | null {
    if (!code) return null;
    const wanted = code.trim().toLowerCase();
    return LANGUAGES.find((l) => l.code.toLowerCase() === wanted) ?? null;
}

function fill(text: string, params?: Params): string {
    if (!params) return text;
    return text.replace(/\{([A-Za-z_][A-Za-z0-9_]*)\}/g, (whole, name: string) => {
        const value = params[name];
        return value === undefined || value === null ? whole : String(value);
    });
}

/** A text in the dashboard's language. */
export function t(text: string, params?: Params): string {
    return fill(state.messages[text]?.[0] || text, params);
}

/**
 * A text the site's own data holds (a page title from the dashboard's
 * layout), looked up in the dashboard's language. Not for code: code passes
 * literals to t(), which the platform can find ahead of time.
 */
export function siteText(text: string): string {
    return state.messages[text]?.[0] || text;
}

/** A text with a context ("verb", "Book"), for two meanings of one word. */
export function tc(context: string, text: string, params?: Params): string {
    return fill(state.messages[`${context}\u0004${text}`]?.[0] || text, params);
}

/** A text with a plural; `{n}` is the number. */
export function tn(singular: string, plural: string, n: number, params?: Params): string {
    const forms = state.messages[singular];
    const translated = forms?.length ? forms[state.info.plural(n)] ?? forms[forms.length - 1] : "";
    const text = translated || (n === 1 ? singular : plural);
    return fill(text, { n, ...params });
}

/** The dashboard's language (BCP 47), for Intl formatting and `lang`. */
export function adminLanguage(): string {
    return state.language;
}

/** The dashboard's language with what to offer, for components. */
export function useAdminLanguage(): {
    language: string;
    main: string;
    /** The site's languages, main first. */
    siteLanguages: string[];
    /** Every language a site can have. */
    languages: LanguageInfo[];
    setLanguage: (code: string) => void;
} {
    const current = useSyncExternalStore(subscribe, () => state, () => state);
    return {
        language: current.language,
        main: current.data?.main ?? ENGLISH.code,
        siteLanguages: current.data?.languages ?? [],
        languages: LANGUAGES,
        setLanguage,
    };
}

/** Switch the dashboard's language: kept for this site, then a reload, as the site's switcher does. */
export function setLanguage(code: string): void {
    const info = findLanguage(code);
    if (!info) return;
    try {
        window.localStorage.setItem(STORAGE_KEY, info.code);
    } catch {
        // A browser that keeps nothing switches for this visit only.
        hint = info.code;
    }
    window.location.reload();
}

let hint: string | null = null;

/**
 * The language to show: a `?lang=` the address carries (taken once, then
 * removed so owner calls never send it), this browser's choice, else the
 * main language.
 */
function chooseLanguage(data: AdminI18nData | null): LanguageInfo {
    let asked: string | null = null;
    try {
        const url = new URL(window.location.href);
        asked = url.searchParams.get("lang");
        if (asked !== null) {
            url.searchParams.delete("lang");
            window.history.replaceState(window.history.state, "", url.pathname + url.search + url.hash);
        }
    } catch {
        // No URL to read: the saved choice decides.
    }
    if (asked && findLanguage(asked)) {
        try {
            window.localStorage.setItem(STORAGE_KEY, findLanguage(asked)!.code);
        } catch {
            hint = asked;
        }
    }
    let saved: string | null = hint;
    try {
        saved = window.localStorage.getItem(STORAGE_KEY) ?? hint;
    } catch {
        // Unreadable storage: the main language.
    }
    return findLanguage(asked) ?? findLanguage(saved) ?? findLanguage(data?.main) ?? ENGLISH;
}

async function frameMessages(info: LanguageInfo): Promise<Messages> {
    if (!info.load) return {};
    try {
        return (await info.load()).default?.messages ?? {};
    } catch {
        return {};
    }
}

async function pluginMessages(info: LanguageInfo, plugins: string[]): Promise<Messages> {
    if (!plugins.length) return {};
    const client = getWvcClient();
    if (!client) return {};
    const request = Promise.resolve(
        client.pluginRequest("wvc/v1/manage/i18n", {
            params: { locale: info.locale, plugins: plugins.join(",") },
        }),
    ).catch(() => null);
    const timeout = new Promise<null>((resolve) => setTimeout(() => resolve(null), PLUGIN_CATALOG_TIMEOUT_MS));
    const res: any = await Promise.race([request, timeout]);
    const merged: Messages = {};
    for (const slug of plugins) {
        Object.assign(merged, res?.catalogs?.[slug]?.messages ?? {});
    }
    return merged;
}

/**
 * Choose the language and load its catalogs; the frame waits for this before
 * drawing anything translated. Never fails: what does not load shows its
 * source text.
 */
export async function startAdminLanguage(data: AdminI18nData | null | undefined): Promise<void> {
    const site = data ?? null;
    const info = chooseLanguage(site);
    const english = info.code.split("-")[0] === "en";
    const [frame, plugins] = english
        ? [{}, {}]
        : await Promise.all([frameMessages(info), pluginMessages(info, site?.plugins ?? [])]);
    const own = site?.site?.[info.locale] ?? {};
    publish({ language: info.code, info, messages: { ...frame, ...plugins, ...own }, data: site, ready: true });
}

/**
 * While the dashboard is open: <html lang> and the frame's direction follow
 * its language, and this tab's visitor language is pinned to the main one, so
 * every owner call reads and writes the plugins' data in the main language
 * (js-utils reads the tab's choice before the cookie). Undone on unmount, and
 * on pagehide: leaving /admin is a full page load, where unmount never runs,
 * and the next public page would read the pin as the visitor's choice. A page
 * brought back from the back-forward cache pins again.
 */
export function applyAdminLanguage(): () => void {
    if (typeof document === "undefined") return () => {};
    const root = document.documentElement;
    const before = { lang: root.lang, dir: root.dir };
    root.lang = state.language;
    root.dir = state.info.dir;
    const main = state.data?.main;
    if (!main || (state.data?.languages.length ?? 0) < 2) {
        return () => {
            root.lang = before.lang;
            root.dir = before.dir;
        };
    }
    let visitor: string | null = null;
    let pinned = false;
    const pin = (): void => {
        if (pinned) return;
        try {
            visitor = window.sessionStorage.getItem(VISITOR_KEY);
            window.sessionStorage.setItem(VISITOR_KEY, main);
            pinned = true;
        } catch {
            // No tab storage: the theme still serves /admin in the main language.
        }
    };
    const unpin = (): void => {
        if (!pinned) return;
        pinned = false;
        try {
            if (visitor === null) window.sessionStorage.removeItem(VISITOR_KEY);
            else window.sessionStorage.setItem(VISITOR_KEY, visitor);
        } catch {
            // Nothing to restore.
        }
    };
    const onPageShow = (event: PageTransitionEvent): void => {
        if (event.persisted) pin();
    };
    pin();
    window.addEventListener("pagehide", unpin);
    window.addEventListener("pageshow", onPageShow);
    return () => {
        window.removeEventListener("pagehide", unpin);
        window.removeEventListener("pageshow", onPageShow);
        root.lang = before.lang;
        root.dir = before.dir;
        unpin();
    };
}

/**
 * The `lang` a display-only read passes so the plugin answers in the
 * dashboard's language (its vocabulary words): only for a site language other
 * than the main one; never on calls that write or read data to edit.
 */
export function displayLanguage(): string | undefined {
    const data = state.data;
    if (!data || state.language === data.main) return undefined;
    const wanted = state.language.toLowerCase();
    return data.languages.find((code) => code.toLowerCase() === wanted);
}

/** Whether the catalogs have loaded. */
export function isAdminLanguageReady(): boolean {
    return state.ready;
}

