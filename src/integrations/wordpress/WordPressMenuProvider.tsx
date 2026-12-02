import React, {
    createContext,
    useCallback,
    useContext,
    useState,
    useEffect,
    useLayoutEffect,
    useRef
} from 'react';

import { cn, decodeHtmlEntities } from "@/lib/utils"

declare const wvcClient: any;
const getWvcClient = () => {
  if (typeof window === 'undefined') return null;
  return typeof wvcClient !== 'undefined' ? wvcClient : (window as any).wvcClient;
};

// Types for menu structure
interface MenuItem {
    id: string;
    label: string;
    href?: string;
    children?: MenuItem[];
}

interface MenuContextType {
    menuItems: MenuItem[];
    loading: boolean;
    error: string | null;
    refetch: () => Promise<void>;
    isRefetching: boolean;
}


const createMenuItem = (data: any): MenuItem =>{
    return {
        id: String(data.id),
        // WordPress stores titles HTML-encoded: an ampersand comes back as
        // "&#038;", an apostrophe as "&#039;". React renders strings as text,
        // so without decoding the entity itself is what the visitor reads.
        label: decodeHtmlEntities(String(data.title)),
        href: data.resolved_url,
        children: Array.isArray(data.children)
            ? data.children.map(createMenuItem)
            : undefined
    };
}

// Menu data is kept outside the component tree because the tree is torn down
// far more often than a menu changes: Header and Footer are rendered inside
// each page component, and App.tsx keys <Routes> by pathname, so every
// navigation unmounts and remounts every provider. Held only in component
// state, each of those remounts refetched the menu and — because the provider
// starts out loading — repainted the nav as a skeleton first, so clicking a
// menu item made the whole header jump.
let menuCache = new Map<string, MenuItem[]>();
// In-flight reads, so providers sharing a menu id (a desktop nav and a mobile
// drawer both wrapping menu 16) issue one request between them.
let inFlightRequests = new Map<string, Promise<MenuItem[]>>();

// Menus the page already carries, read without a request. Both hold
// `{ menusDetailed: [...] }`, each entry shaped like GET wvc/v1/menus/{id}:
// - __WVC_SSR_MENUS__: the menus a published page's HTML was rendered with.
//   The build sets it on the server and writes the same object into the
//   page, so the first client render can repeat the server's exactly.
// - WVCMenus: the site's current menus in the main language, which the theme
//   prints into every page's <head>.
// Neither exists in the editor, which reads menus through wvcClient as before.
type InlineMenus = { menusDetailed?: any[] } | null | undefined;

// The inlined menus are the REST response before js-utils processes it: no
// resolved_url, and no children key on a leaf. Shaped the way js-utils shapes
// them (children always an array), so headers see the same items either way.
const normalizeInlineItem = (data: any): any => ({
    ...data,
    title: data?.title ?? '',
    resolved_url: data?.resolved_url || data?.url || '',
    children: Array.isArray(data?.children) ? data.children.map(normalizeInlineItem) : [],
});

const toMenuItem = (data: any): MenuItem => createMenuItem(normalizeInlineItem(data));

// Memoised per source object: the same menu must come back as the same array,
// or every render would see "new" items.
const inlineMenuMemo = new WeakMap<object, Map<string, MenuItem[] | null>>();

const readInlineMenu = (source: InlineMenus, menuId: string): MenuItem[] | null => {
    if (!source || typeof source !== 'object') return null;
    let memo = inlineMenuMemo.get(source);
    if (!memo) {
        memo = new Map();
        inlineMenuMemo.set(source, memo);
    }
    if (memo.has(menuId)) return memo.get(menuId) ?? null;

    let items: MenuItem[] | null = null;
    try {
        const menu = Array.isArray(source.menusDetailed)
            ? source.menusDetailed.find((m) => m && String(m.id) === String(menuId))
            : null;
        if (menu && Array.isArray(menu.items)) items = menu.items.map(toMenuItem);
    } catch {
        items = null;
    }
    memo.set(menuId, items);
    return items;
};

// What this page's HTML was rendered with (server and client alike).
const getRenderedMenu = (menuId: string): MenuItem[] | null =>
    readInlineMenu((globalThis as any).__WVC_SSR_MENUS__, menuId);

// The current menu, when the theme inlined it for this page's language.
const getPageMenu = (menuId: string): MenuItem[] | null => {
    if (typeof window === 'undefined') return null;
    const w = window as any;
    // WVCMenus is in the main language only; another language fetches its own
    // (the same rule the theme's wvc.js applies).
    const requestLanguage = w.WvcUtils?.requestLanguage;
    if (typeof requestLanguage === 'function' && requestLanguage()) return null;
    return readInlineMenu(w.WVCMenus, menuId);
};

// Runs before the browser paints, so a menu read from the page never shows
// the skeleton first. useEffect on the server, where layout effects never run.
const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

const loadMenuItems = (menuId: string): Promise<MenuItem[]> => {
    const cached = menuCache.get(menuId);
    if (cached) return Promise.resolve(cached);

    const inlined = getPageMenu(menuId);
    if (inlined) {
        menuCache.set(menuId, inlined);
        return Promise.resolve(inlined);
    }

    const pending = inFlightRequests.get(menuId);
    if (pending) return pending;

    const cacheAtRequest = menuCache;
    const client = getWvcClient();
    if (!client?.getMenuItems) {
        return Promise.reject(new Error('WordPress bridge not available'));
    }

    const request = client
        .getMenuItems({ menuId: parseInt(menuId) })
        .then((data: any[]) => {
            const items: MenuItem[] = data.map(createMenuItem);
            // A menu edit while this was in flight replaced the cache, so this
            // is the pre-edit result and must not be written back over it.
            if (cacheAtRequest === menuCache) menuCache.set(menuId, items);
            return items;
        })
        .finally(() => {
            if (inFlightRequests.get(menuId) === request) inFlightRequests.delete(menuId);
        });

    inFlightRequests.set(menuId, request);
    return request;
};

// One listener for the module rather than one per provider: the event only says
// "a menu changed", so handling it per provider refetched the same menu once
// for every provider mounted.
const menuRefreshSubscribers = new Set<() => void>();

const invalidateMenus = () => {
    menuCache = new Map();
    inFlightRequests = new Map();
    menuRefreshSubscribers.forEach((refetch) => refetch());
};

if (typeof window !== 'undefined') {
    window.addEventListener("WVC_MENU_REFRESH", invalidateMenus);
}

// Create context
const MenuContext = createContext<MenuContextType | null>(null);

// Custom hook to use menu context
const useMenu = () => {
    const context = useContext(MenuContext);
    if (!context) {
        throw new Error('useMenu must be used within a MenuProvider');
    }
    return context;
};

// MenuProvider component
type WordpressMenuProviderProps = {
    children: React.ReactNode;
    menu_id: string;
} & React.HTMLAttributes<HTMLDivElement>;

const WordpressMenuProvider = ({children, menu_id, ...divProps}: WordpressMenuProviderProps) => {
    // On a published page the first render repeats the menu the HTML was
    // rendered with, so hydration matches it. That comes before the cache: a
    // page can hydrate several roots (a header and a footer fragment), and an
    // earlier root's layout effect may already have cached a newer menu than
    // this root's HTML shows. The layout effect below moves to the cached menu
    // before paint. Elsewhere (the editor, the preview) a remount renders the
    // cached menu, which keeps a navigation from flashing the skeleton and
    // reflowing the header; a first visit with neither starts empty and loading.
    const [menuItems, setMenuItems] = useState<MenuItem[]>(
        () => getRenderedMenu(menu_id) ?? menuCache.get(menu_id) ?? []
    );
    const [loading, setLoading] = useState(
        () => !getRenderedMenu(menu_id) && !menuCache.has(menu_id)
    );
    const [error, setError] = useState<string | null>(null);
    const [isRefetching, setIsRefetching] = useState(false);
    const abortControllerRef = useRef<AbortController | null>(null);

    // After hydration, switch to the current menu if the page has it: the HTML
    // may predate a menu edit, and a page without rendered menus would
    // otherwise show the skeleton until the effect below resolves.
    useIsomorphicLayoutEffect(() => {
        let current = menuCache.get(menu_id);
        if (!current) {
            const inlined = getPageMenu(menu_id);
            if (inlined) {
                menuCache.set(menu_id, inlined);
                current = inlined;
            }
        }
        if (current) {
            setMenuItems(current);
            setLoading(false);
        }
    }, [menu_id]);

    const handleError = useCallback(() => {
        const message = 'Failed to fetch menu items';
        setError(message);
    }, []);

    const fetchMenuItems = useCallback(async (signal?: AbortSignal) => {
        // Only show the skeleton when there is nothing to show instead. The
        // rendered menu counts: on a page in another language it stays up
        // until that language's menu arrives.
        if (!menuCache.has(menu_id) && !getRenderedMenu(menu_id)) setLoading(true);
        setIsRefetching(true);
        setError(null);

        try {
            const items = await loadMenuItems(menu_id);
            // getMenuItems reaches the editor over postMessage and the theme
            // through a shared client, so the request cannot be aborted. The
            // signal is what drops a result whose provider has unmounted.
            if (signal?.aborted) return;
            // A menu edit that landed while this was in flight has already
            // cached the fresh menu, which supersedes this result.
            setMenuItems(menuCache.get(menu_id) ?? items);
        } catch {
            if (signal?.aborted) return;
            handleError();
        } finally {
            if (!signal?.aborted) {
                setLoading(false);
                setIsRefetching(false);
            }
        }
    }, [menu_id, handleError]);

    useEffect(() => {
        // Create new AbortController for this request
        abortControllerRef.current = new AbortController();

        fetchMenuItems(abortControllerRef.current.signal);

        // invalidateMenus has already emptied the cache above, so this reads
        // again. Whether that reaches WordPress is the editor's call — it
        // refreshes what it caches when a menu is edited.
        const onMenusInvalidated = () => {
            fetchMenuItems(abortControllerRef.current?.signal);
        };
        menuRefreshSubscribers.add(onMenusInvalidated);

        // Cleanup function
        return () => {
            if (abortControllerRef.current) {
                abortControllerRef.current.abort();
            }
            menuRefreshSubscribers.delete(onMenusInvalidated);
        };
    }, [fetchMenuItems]);

    const refetch = async () => {
        // Create new AbortController for refetch
        if (abortControllerRef.current) {
            abortControllerRef.current.abort();
        }
        abortControllerRef.current = new AbortController();
        // An explicit refetch means the cached copy is suspect.
        menuCache.delete(menu_id);
        inFlightRequests.delete(menu_id);
        await fetchMenuItems(abortControllerRef.current.signal);
    };

    const value: MenuContextType = {
        menuItems,
        loading,
        error,
        refetch,
        isRefetching
    };

    return (
        <MenuContext.Provider value={value}>
            <div
                {...divProps}
                data-wvc-dynamic="MenuProvider"
                data-wvc-menu_id={menu_id}
                // Lets a published page's CSS hide the skeleton (and only the
                // skeleton) while the menu loads.
                data-wvc-menu-loading={loading ? '' : undefined}
            >
                {children}
            </div>
        </MenuContext.Provider>
    );
};

export const MenuProvider = WordpressMenuProvider;
export { WordpressMenuProvider, MenuItem, useMenu };

