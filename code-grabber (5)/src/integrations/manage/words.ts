/**
 * The business's own words in the panel's names. A plugin's page, group and
 * block titles may name a word ("{Booking.plural}") from the words the plugin
 * keeps for the business (a salon's "visits", "guests"), so the sidebar, the
 * tab title and "No access" say what the screens say. The registry carries
 * each plugin's defaults, shown at once, and the public route its words come
 * from; a capitalised key starts the word with a capital.
 *
 * Titles are the site's own words: each is looked up in the dashboard's
 * language first (siteText), then its words are filled. The words are read in the
 * dashboard's language when it is one of the site's (the plugin translates
 * them); otherwise in the main language.
 */
import { useEffect, useMemo, useState } from "react";
import { displayLanguage, siteText } from "./i18n";
import type { ManageRegistry, WordForms } from "./types";

declare const wvcClient: any;
const getWvcClient = (): any =>
    typeof wvcClient !== "undefined" ? wvcClient : (globalThis as any).wvcClient;

type Words = Record<string, WordForms>;

const WORD = /\{([A-Za-z][a-z0-9_]*)\.(singular|plural)\}/g;

/** `title` with its words filled in; a word nobody defines stays as written. */
export function say(title: string, words: Words): string {
    return title.replace(WORD, (whole, key: string, form: "singular" | "plural") => {
        const word = words[key.toLowerCase()]?.[form];
        if (!word) return whole;
        return key[0] === key[0].toUpperCase() ? word[0].toUpperCase() + word.slice(1) : word;
    });
}

/**
 * Templates only (contract 4), never a site's code: a placeholder, `ph("key")` or `ph("Key.plural")`, that installing the template replaces with its value (a text as `t("value")`, a choice as the value itself).
 * It exists so templates type-check before they are installed; on a site it would show the key.
 */
export function ph(key: string): string {
    return key;
}

function pick(value: any, path: string): any {
    return path.split(".").reduce((v, k) => (v && typeof v === "object" ? v[k] : undefined), value);
}

function forms(value: any): WordForms | null {
    return value && typeof value.singular === "string" && value.singular && typeof value.plural === "string" && value.plural
        ? { singular: value.singular, plural: value.plural }
        : null;
}

/** The registry with every title in the business's words. */
export function useWordedRegistry(registry: ManageRegistry, languageReady = true): ManageRegistry {
    const sources = registry.words ?? {};
    const defaults = useMemo(() => {
        const out: Words = {};
        for (const source of Object.values(sources)) {
            for (const [k, v] of Object.entries(source.defaults ?? {})) out[k] ??= v;
        }
        return out;
    }, [sources]);
    const [loaded, setLoaded] = useState<Words>({});

    useEffect(() => {
        if (!languageReady) return;
        let cancelled = false;
        const lang = displayLanguage();
        for (const source of Object.values(sources)) {
            Promise.resolve(getWvcClient()?.pluginRequest(source.route, { owner: true, ...(lang ? { params: { lang } } : {}) }))
                .then((res) => {
                    const found = pick(res, source.key);
                    if (cancelled || !found || typeof found !== "object") return;
                    const next: Words = {};
                    for (const k of Object.keys(source.defaults ?? {})) {
                        const f = forms(found[k]);
                        if (f) next[k] = f;
                    }
                    setLoaded((prev) => ({ ...prev, ...next }));
                })
                .catch(() => {
                    // The defaults stay: a name in the plugin's words is better than none.
                });
        }
        return () => {
            cancelled = true;
        };
    }, [sources, languageReady]);

    return useMemo(() => {
        const words = { ...defaults, ...loaded };
        const name = (title: string) => say(languageReady ? siteText(title) : title, words);
        return {
            ...registry,
            sections: registry.sections.map((section) => ({
                ...section,
                title: name(section.title),
                screens: section.screens.map((screen) => ({ ...screen, title: name(screen.title) })),
            })),
            blocks: registry.blocks?.map((block) => ({ ...block, title: name(block.title) })),
            searchIndex: registry.searchIndex
                ? Object.fromEntries(
                      Object.entries(registry.searchIndex).map(([page, parts]) => [
                          page,
                          parts.map((part) => ({ ...part, title: name(part.title), description: part.description ? say(part.description, words) : part.description })),
                      ]),
                  )
                : undefined,
        };
    }, [registry, defaults, loaded, languageReady]);
}

