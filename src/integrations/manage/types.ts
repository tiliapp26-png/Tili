/**
 * Staff panel (/admin) types, shared by the frame, the generated registry and
 * every screen. Contract: docs/manage_panel.md in wvc-service.
 */
import type { ComponentType, ReactNode } from "react";

/** The signed-in person, as the theme's session route returns them. */
export interface ManageUser {
    id: number;
    name: string;
    email: string;
    avatar: string;
    roles: string[];
}

/** One screen as the panel lists it. */
export interface PanelScreen {
    id: string;
    title: string;
    /** Relative to the section: "/", "/calendar", "/bookings/:id". */
    path: string;
    roles?: string[];
    /** false: reachable, not drawn in the menu (a detail screen). */
    menu?: boolean;
    /** The plugin capability that also opens it; the theme checks it, the frame does not. */
    capability?: string;
}

/** One task group of the sidebar (Bookings, Team): its pages, from any plugin. */
export interface PanelSection {
    key: string;
    title: string;
    screens: PanelScreen[];
}

/** What a screen component receives. */
export interface ManageScreenProps {
    params: Record<string, string>;
    search: URLSearchParams;
    /** to = "/bookings/12?x=1", a page path under /admin. */
    navigate: (to: string, opts?: { replace?: boolean }) => void;
    /** Absolute href for an <a>, same rule as navigate. */
    href: (to: string) => string;
    screen: { id: string; title: string; path: string };
    user: ManageUser;
    /** Who can grant access: for a screen's own refusal (AccessRefused). */
    owner?: { name: string; email: string } | null;
    /** The WVC editor, where a missing connection is set up; null for people who cannot open it. */
    editorUrl?: string | null;
    /** Parts of the screen this business switched off ("columns:source"), from the site's layout. */
    hidden?: string[];
    /** Paths of the pages this person may open ("/bookings", "/bookings/:id"): link only to those. */
    pages?: string[];
    /**
     * Where this renders: a page of its own, blocks on Overview, or an item of
     * the global Add menu (a drawer over whatever page is open). A plugin
     * provider whose gate refuses renders nothing on Overview or for an action;
     * neither place adds a page's padding.
     */
    place?: "page" | "home" | "action";
}

export type ScreenComponent = ComponentType<ManageScreenProps>;
export type ProviderComponent = ComponentType<{ children: ReactNode }>;

/** The generated registry (src/admin/registry.generated.tsx). */
export interface ManageRegistry {
    /** The layout's task groups and their pages, as the site's code holds them. */
    sections: PanelSection[];
    /** page id -> component (static imports: one bundle per page). */
    components: Record<string, ScreenComponent>;
    /** provider key -> provider wrapping that plugin's pages (one per plugin). */
    providers: Record<string, ProviderComponent>;
    /** page id -> the provider keys wrapping it, outermost first (one per plugin the page uses; a single key on older sites). */
    pageProviders?: Record<string, string | string[]>;
    /** page id -> parts of its screen switched off ("columns:source"). */
    pageOptions?: Record<string, string[]>;
    /** First segments of the old per-plugin addresses (/admin/wvc-x/...), redirected to the page path. */
    legacyPrefixes?: string[];
    /** The home page's blocks, in the layout's order. */
    blocks?: HomeBlock[];
    /** block key -> component. */
    blockComponents?: Record<string, ComponentType>;
    /** Provider keys whose blocks join Overview's one grid: a plugin's own provider draws nothing around its blocks there. Blocks of any other provider keep a grid of their own. */
    homeInline?: string[];
    /** plugin slug -> where the business's words for titles ("{Booking.plural}") come from. */
    words?: Record<string, WordsSource>;
    /** group key -> its rail icon and place ("bottom": drawn last). */
    groupLooks?: Record<string, GroupLook>;
    /** The global Add menu's items, from every plugin. */
    actions?: AddAction[];
    /** action key -> its drawer: `({ open, onOpenChange }) => ...`. */
    actionComponents?: Record<string, ComponentType<ActionProps>>;
    /** The routes the top bar's search asks, one per plugin. */
    search?: PluginFeed[];
    /** The routes the top bar's bell reads, one per plugin. */
    notifications?: PluginFeed[];
    /** page id -> the plugin switch it needs: the page is left out everywhere while it is off. */
    pageFeatures?: Record<string, { plugin: string; feature: string }>;
    /** plugin slug -> where its switches are read (`key` locates a `{feature: bool}` map in the reply). */
    featureSources?: Record<string, { route: string; key: string }>;
    /** page id -> the parts of it the top bar's search finds (a settings group, a tab, a section). */
    searchIndex?: Record<string, SearchPart[]>;
}

/** A part of a page the search finds; `query` opens the page on it (`{ group: "sales" }`). */
export interface SearchPart {
    id: string;
    title: string;
    description?: string;
    query?: Record<string, string>;
}

export interface GroupLook {
    icon?: string;
    placement?: "bottom";
}

/** What an Add menu item's component receives: it draws its own drawer. */
export interface ActionProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
}

/** One item of the global Add menu: offered to whoever may open its page. */
export interface AddAction {
    key: string;
    title: string;
    icon?: string;
    /** The page whose access decides who is offered the item. */
    page: string;
    /** The provider key wrapping the drawer: its plugin's ("" for none). */
    provider: string;
}

/** A plugin's search or notifications route, and where its pages are on this site. */
export interface PluginFeed {
    plugin: string;
    path: string;
    /** Notifications: the POST route marking the feed read. */
    readPath?: string;
    /** template page id ("client", or a page it replaced) -> the site's path ("/clients/:id"). */
    pages: Record<string, string>;
}

/** One search result or notification links to a template page with params. */
export interface FeedLink {
    page?: string;
    params?: Record<string, string | number>;
}

export interface SearchHit extends FeedLink {
    kind: string;
    title: string;
    subtitle?: string;
}

export interface NotificationItem extends FeedLink {
    id: string | number;
    kind: string;
    title: string;
    body?: string;
    /** ISO time. */
    at: string;
}

export interface WordForms {
    singular: string;
    plural: string;
}

/** A plugin's words: a public GET route, where they are in its reply, and the words until it answers. */
export interface WordsSource {
    route: string;
    key: string;
    defaults: Record<string, WordForms>;
}

/** One home-page block: shown to whoever may open its page. */
export interface HomeBlock {
    key: string;
    title: string;
    /** The page whose access decides who sees the block. */
    page: string;
    width: "full" | "half";
    /** The provider key wrapping the block: its plugin's ("" for none). */
    provider: string;
}

/** GET wvc/v1/manage/session. */
export interface ManageSession {
    signed_in: boolean;
    /** Signed out: which sign-in to show. Signed in (themes from 1.28.153): sign out through WVC User Management. */
    signin?: { user_management: boolean; login_url: string };
    user?: ManageUser;
    sections?: PanelSection[];
    logout_url?: string;
    /** The business name, for the top bar. */
    site?: { name: string };
    /** Who a refused screen tells staff to ask. */
    owner?: { name: string; email: string } | null;
    /** The WVC editor, for the owner only. */
    editor_url?: string | null;
}

