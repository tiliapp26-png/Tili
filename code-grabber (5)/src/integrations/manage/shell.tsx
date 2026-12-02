/**
 * The dashboard's frame around every page: the rail (an icon per task group,
 * each opening a named panel of its pages), the top bar (one search across
 * every plugin, the bell, the account menu) and the global Add menu. Plugins
 * add to it only through their template's manifest (`actions`, `search`,
 * `notifications`, a group's `icon` and `placement`), carried into the
 * generated registry; nothing here names a plugin. A site whose registry
 * predates these keys gets a fallback icon and no Add, search or bell.
 */
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { ComponentType, ReactNode } from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import {
    Bell,
    BookOpen,
    Box,
    Briefcase,
    Calendar,
    CalendarCheck,
    CalendarPlus,
    CalendarX,
    ChartColumn,
    Circle,
    ClipboardList,
    Clock,
    CreditCard,
    FileText,
    Heart,
    House,
    Inbox,
    Languages,
    Layers,
    LayoutDashboard,
    LayoutGrid,
    LogOut,
    Mail,
    MapPin,
    Menu,
    PanelLeftClose,
    PanelLeftOpen,
    MessageSquare,
    Moon,
    Package,
    Plus,
    Receipt,
    Search,
    Settings,
    ShoppingBag,
    Star,
    Store,
    Sun,
    Tag,
    Truck,
    User,
    UserPlus,
    Users,
    Utensils,
    Wrench,
    X,
} from "lucide-react";
import { cn } from "../../lib/utils";
import { feedGet, feedPost } from "./client";
import { adminLanguage, t, useAdminLanguage } from "./i18n";
import { MANAGE_BASE, matchScreenPath, sectionHref } from "./router";
import type { ManageMode } from "./theme";
import type {
    AddAction,
    FeedLink,
    GroupLook,
    ManageRegistry,
    ManageSession,
    NotificationItem,
    PanelScreen,
    PanelSection,
    PluginFeed,
    SearchHit,
} from "./types";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuRadioGroup,
    DropdownMenuRadioItem,
    DropdownMenuSeparator,
    DropdownMenuSub,
    DropdownMenuSubContent,
    DropdownMenuSubTrigger,
    DropdownMenuTrigger,
} from "./kit/ui/dropdown-menu";
import { Popover, PopoverContent, PopoverTrigger } from "./kit/ui/popover";
import { Sheet, SheetContent, SheetDescription, SheetTitle } from "./kit/ui/sheet";
import { Hint } from "./kit/ui/tooltip";
import { MyAccount } from "./MyAccount";

type IconComponent = ComponentType<{ className?: string; "aria-hidden"?: boolean }>;

/** A group's or an action's icon by name; keep in step with ICONS in src/data/plugin_admin_template.py. */
const RAIL_ICONS: Record<string, IconComponent> = {
    "bar-chart": ChartColumn,
    bell: Bell,
    "book-open": BookOpen,
    box: Box,
    briefcase: Briefcase,
    calendar: Calendar,
    "calendar-check": CalendarCheck,
    "calendar-plus": CalendarPlus,
    "calendar-x": CalendarX,
    "clipboard-list": ClipboardList,
    clock: Clock,
    "credit-card": CreditCard,
    "file-text": FileText,
    grid: LayoutGrid,
    heart: Heart,
    home: House,
    inbox: Inbox,
    layers: Layers,
    mail: Mail,
    "map-pin": MapPin,
    "message-square": MessageSquare,
    package: Package,
    receipt: Receipt,
    settings: Settings,
    "shopping-bag": ShoppingBag,
    star: Star,
    store: Store,
    tag: Tag,
    truck: Truck,
    user: User,
    "user-plus": UserPlus,
    users: Users,
    utensils: Utensils,
    wrench: Wrench,
};

/** A group with no icon of its own (a site built before icons): a guess from its key. */
const KEY_GUESSES: [RegExp, string][] = [
    [/setting|setup|config/, "settings"],
    [/calendar|schedule|diary/, "calendar"],
    [/booking|appointment|reservation/, "calendar-check"],
    [/client|customer|guest|member|contact|people|crm/, "users"],
    [/team|staff|employee|shift/, "briefcase"],
    [/report|analytic|insight|stat/, "bar-chart"],
    [/order|sale|payment|invoice|billing/, "receipt"],
    [/catalog|service|menu|product|shop|store/, "tag"],
    [/message|mail|inbox/, "mail"],
    [/ship|deliver/, "truck"],
];

function groupIcon(key: string, look?: GroupLook): IconComponent {
    const named = look?.icon && RAIL_ICONS[look.icon];
    if (named) return named;
    const guess = KEY_GUESSES.find(([re]) => re.test(key));
    return (guess && RAIL_ICONS[guess[1]]) || Circle;
}

/** A group with no placement of its own still goes last when it is settings. */
function atBottom(key: string, look?: GroupLook): boolean {
    return look?.placement === "bottom" || (!look?.placement && /^settings?$/.test(key));
}

/** The screens a section shows in menus: no hidden ones, no ":id" paths. */
export function menuScreens(section: PanelSection): PanelScreen[] {
    return section.screens.filter((s) => s.menu !== false && !s.path.includes(":"));
}

/** The group the address belongs to: the one holding a page whose path matches (detail pages too). */
function groupAt(sections: PanelSection[], here: string): string | null {
    const rest = here.startsWith(MANAGE_BASE) ? here.slice(MANAGE_BASE.length) || "/" : here;
    for (const section of sections) {
        if (section.screens.some((s) => matchScreenPath(s.path, rest))) return section.key;
    }
    return null;
}

const COLLAPSED_KEY = "wvc-admin-rail-collapsed";

/** Whether the screen has room for the named sidebar beside the page (Laptop: 960 px and wider). */
function useWideMenu(): boolean {
    const [wide, setWide] = useState(true);
    useEffect(() => {
        if (typeof window === "undefined" || !window.matchMedia) return;
        const query = window.matchMedia("(min-width: 960px)");
        const update = () => setWide(query.matches);
        update();
        query.addEventListener("change", update);
        return () => query.removeEventListener("change", update);
    }, []);
    return wide;
}

function readCollapsed(): boolean {
    try {
        return window.localStorage.getItem(COLLAPSED_KEY) === "1";
    } catch {
        return false;
    }
}

function saveCollapsed(value: boolean) {
    try {
        window.localStorage.setItem(COLLAPSED_KEY, value ? "1" : "0");
    } catch {
        // A private window: the choice lasts this visit only.
    }
}

const railButton =
    "relative inline-flex h-10 w-10 pointer-coarse:h-11 pointer-coarse:w-11 items-center justify-center rounded-[var(--radius)] text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

/**
 * A page link in the sidebar's lists. `active` also marks it on the page's
 * detail addresses (":id"), which the link's own address does not match.
 */
function PanelLink({
    to,
    children,
    onClick,
    active,
    className,
}: {
    to: string;
    children: ReactNode;
    onClick?: () => void;
    active?: boolean;
    className?: string;
}) {
    return (
        <NavLink
            data-wvc-admin="nav-link"
            to={to}
            end
            onClick={onClick}
            aria-current={active ? "page" : undefined}
            className={({ isActive }) =>
                cn(
                    "flex items-center gap-3 rounded-[var(--radius)] px-3 py-2 text-sm",
                    isActive || active ? "bg-primary text-primary-foreground" : "text-foreground hover:bg-muted",
                    className,
                )
            }
        >
            {children}
        </NavLink>
    );
}

/**
 * The sidebar on wider screens. Expanded, it names everything: Overview, each
 * group (a group of one page is that page) with its pages under it, groups
 * placed at the bottom last. Collapsed, it is a rail of icons, where a group
 * of several pages opens a list of them beside the rail. The button at its
 * top switches between the two, in the same place on every page.
 */
export function Rail({
    sections,
    looks,
    addMenu,
}: {
    sections: PanelSection[];
    looks: Record<string, GroupLook>;
    addMenu: (wide: boolean) => ReactNode;
}) {
    const location = useLocation();
    const navigate = useNavigate();
    const here = location.pathname.replace(/\/+$/, "") || MANAGE_BASE;
    const current = groupAt(sections, here);
    const [collapsed, setCollapsed] = useState(false);
    useEffect(() => setCollapsed(readCollapsed()), []);
    // Below Laptop the rail stays and its button opens the whole menu over the page, never beside it (UX rules SM2, SM11).
    const wide = useWideMenu();
    const [sheet, setSheet] = useState(false);

    const menu = sections.map((s) => ({ ...s, screens: menuScreens(s) })).filter((s) => s.screens.length);
    const top = menu.filter((s) => !atBottom(s.key, looks[s.key]));
    const bottom = menu.filter((s) => atBottom(s.key, looks[s.key]));
    const onOverview = here === MANAGE_BASE;

    const toggleLabel = !wide || collapsed ? t("Show the menu") : t("Hide the menu");
    const toggle = (
        <Hint label={toggleLabel}>
            <button
                type="button"
                onClick={() => {
                    if (!wide) {
                        setSheet(true);
                        return;
                    }
                    setCollapsed(!collapsed);
                    saveCollapsed(!collapsed);
                }}
                aria-label={toggleLabel}
                aria-expanded={wide ? !collapsed : sheet}
                data-wvc-admin="rail-button"
                className={cn(railButton, "shrink-0")}
            >
                {!wide || collapsed ? <PanelLeftOpen className="h-5 w-5" aria-hidden /> : <PanelLeftClose className="h-5 w-5" aria-hidden />}
            </button>
        </Hint>
    );

    if (wide && !collapsed) {
        return (
            <aside data-wvc-admin="rail" className="sticky top-0 z-30 hidden h-screen shrink-0 md:flex">
                <nav aria-label={t("Staff panel")} className="flex w-60 flex-col gap-1 border-r border-border bg-card px-3 py-3">
                    {toggle}
                    {addMenu(true)}
                    <div className="flex min-h-0 flex-1 flex-col gap-0.5 overflow-y-auto py-0.5">
                        <MenuList top={top} bottom={bottom} looks={looks} current={current} />
                    </div>
                </nav>
            </aside>
        );
    }

    const groupButton = (section: (typeof menu)[number]) => {
        const Icon = groupIcon(section.key, looks[section.key]);
        const active = current === section.key;
        const look = cn(railButton, active && "bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground");
        if (section.screens.length === 1) {
            return (
                <Hint key={section.key} label={section.title}>
                    <button
                        type="button"
                        aria-label={section.title}
                        aria-current={active ? "page" : undefined}
                        onClick={() => navigate(sectionHref("", section.screens[0].path))}
                        data-wvc-admin="rail-button"
                        className={look}
                    >
                        <Icon className="h-5 w-5" aria-hidden />
                    </button>
                </Hint>
            );
        }
        return <GroupFlyout key={section.key} section={section} icon={Icon} active={active} className={look} />;
    };

    return (
        <aside data-wvc-admin="rail" className="sticky top-0 z-30 hidden h-screen shrink-0 md:flex">
            <nav aria-label={t("Staff panel")} className="flex w-16 flex-col items-center gap-1 border-r border-border bg-card py-3">
                {toggle}
                {addMenu(false)}
                <Hint label={t("Overview")}>
                    <button
                        type="button"
                        aria-label={t("Overview")}
                        aria-current={onOverview ? "page" : undefined}
                        onClick={() => navigate(MANAGE_BASE)}
                        data-wvc-admin="rail-button"
                        className={cn(railButton, onOverview && "bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground")}
                    >
                        <LayoutDashboard className="h-5 w-5" aria-hidden />
                    </button>
                </Hint>
                {/* Many groups scroll here, so a short window never cuts the rail off. */}
                <div className="flex min-h-0 w-full flex-1 flex-col items-center gap-1 overflow-y-auto py-0.5">
                    {top.map(groupButton)}
                    <div className="flex-1" />
                    {bottom.map(groupButton)}
                </div>
            </nav>
            {wide ? null : <MenuSheet open={sheet} onOpenChange={setSheet} sections={sections} looks={looks} />}
        </aside>
    );
}

/** A group's icon on the collapsed rail: it opens the group's pages beside the rail. */
function GroupFlyout({
    section,
    icon: Icon,
    active,
    className,
}: {
    section: PanelSection;
    icon: ComponentType<{ className?: string }>;
    active: boolean;
    className: string;
}) {
    const [open, setOpen] = useState(false);
    const close = () => setOpen(false);
    return (
        <Popover open={open} onOpenChange={setOpen}>
            <Hint label={section.title}>
                <PopoverTrigger asChild>
                    <button
                        type="button"
                        aria-label={section.title}
                        aria-current={active ? "page" : undefined}
                        data-wvc-admin="rail-button"
                        className={className}
                    >
                        <Icon className="h-5 w-5" aria-hidden />
                    </button>
                </PopoverTrigger>
            </Hint>
            <PopoverContent data-wvc-admin="group-panel" side="right" align="start" className="flex w-56 flex-col gap-0.5 p-2">
                <p data-wvc-admin="group-title" className="px-3 pb-1 pt-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground">{section.title}</p>
                {menuScreens(section).map((screen) => (
                    <PanelLink key={screen.id} to={sectionHref("", screen.path)} onClick={close}>
                        {screen.title}
                    </PanelLink>
                ))}
            </PopoverContent>
        </Popover>
    );
}

type MenuSection = PanelSection & { screens: PanelScreen[] };

/**
 * Every group and its pages, Overview first and the groups placed at the
 * bottom last: the expanded sidebar and the phone's menu.
 */
function MenuList({
    top,
    bottom,
    looks,
    current,
    onPick,
}: {
    top: MenuSection[];
    bottom: MenuSection[];
    looks: Record<string, GroupLook>;
    current: string | null;
    onPick?: () => void;
}) {
    const row = (section: MenuSection) => {
        const Icon = groupIcon(section.key, looks[section.key]);
        if (section.screens.length === 1) {
            return (
                <PanelLink key={section.key} to={sectionHref("", section.screens[0].path)} onClick={onPick} active={current === section.key}>
                    <Icon className="h-4 w-4 shrink-0" aria-hidden />
                    <span className="truncate">{section.screens[0].title}</span>
                </PanelLink>
            );
        }
        return (
            <div key={section.key} className="flex flex-col gap-0.5">
                <p data-wvc-admin="group-title" className="flex items-center gap-3 px-3 py-2 text-sm font-medium text-muted-foreground">
                    <Icon className="h-4 w-4 shrink-0" aria-hidden />
                    <span className="truncate">{section.title}</span>
                </p>
                {section.screens.map((screen) => (
                    <PanelLink key={screen.id} to={sectionHref("", screen.path)} onClick={onPick} className="pl-10">
                        <span className="truncate">{screen.title}</span>
                    </PanelLink>
                ))}
            </div>
        );
    };
    return (
        <>
            <PanelLink to={MANAGE_BASE} onClick={onPick}>
                <LayoutDashboard className="h-4 w-4 shrink-0" aria-hidden />
                <span className="truncate">{t("Overview")}</span>
            </PanelLink>
            {top.map(row)}
            <div className="flex-1" />
            {bottom.map(row)}
        </>
    );
}

/**
 * The whole menu in a sheet from the left, over the page with a dimmed
 * backdrop: the phone's menu, and the tablet rail's full menu. It closes on a
 * tap outside, Escape or picking a page.
 */
function MenuSheet({
    open,
    onOpenChange,
    sections,
    looks,
}: {
    open: boolean;
    onOpenChange: (o: boolean) => void;
    sections: PanelSection[];
    looks: Record<string, GroupLook>;
}) {
    const location = useLocation();
    const here = location.pathname.replace(/\/+$/, "") || MANAGE_BASE;
    const menu = sections.map((s) => ({ ...s, screens: menuScreens(s) })).filter((s) => s.screens.length);
    return (
        <Sheet open={open} onOpenChange={onOpenChange}>
            <SheetContent data-wvc-admin="phone-menu" side="left" className="w-[min(20rem,85vw)] gap-0 p-0">
                <SheetTitle className="border-b border-border px-5 py-4 text-base">{t("Menu")}</SheetTitle>
                <SheetDescription className="sr-only">{t("Staff panel")}</SheetDescription>
                <nav aria-label={t("Staff panel")} className="flex flex-1 flex-col gap-0.5 overflow-y-auto p-3">
                    <MenuList
                        top={menu.filter((s) => !atBottom(s.key, looks[s.key]))}
                        bottom={menu.filter((s) => atBottom(s.key, looks[s.key]))}
                        looks={looks}
                        current={groupAt(sections, here)}
                        onPick={() => onOpenChange(false)}
                    />
                </nav>
            </SheetContent>
        </Sheet>
    );
}

/** The phone's menu: the menu button at the top left of the top bar, opening every group and its pages in a sheet from the left. */
export function PhoneMenu({ sections, looks }: { sections: PanelSection[]; looks: Record<string, GroupLook> }) {
    const [open, setOpen] = useState(false);
    return (
        <>
            <Hint label={t("Menu")}>
                <button
                    type="button"
                    data-wvc-admin="phone-menu-button"
                    onClick={() => setOpen(true)}
                    aria-label={t("Menu")}
                    className={cn(railButton, "h-9 w-9 pointer-coarse:h-11 pointer-coarse:w-11 md:hidden")}
                >
                    <Menu className="h-5 w-5" aria-hidden />
                </button>
            </Hint>
            <MenuSheet open={open} onOpenChange={setOpen} sections={sections} looks={looks} />
        </>
    );
}

/** The actions this person may take: those whose page they may open. */
export function allowedActions(registry: ManageRegistry, sections: PanelSection[]): AddAction[] {
    const pages = new Set(sections.flatMap((s) => s.screens.map((p) => p.id)));
    return (registry.actions ?? []).filter((a) => pages.has(a.page) && registry.actionComponents?.[a.key]);
}

/** The global Add button: a menu of every plugin's items; picking one opens its drawer over the page. */
export function AddMenu({
    actions,
    onPick,
    compact,
    wide,
}: {
    actions: AddAction[];
    onPick: (key: string) => void;
    compact?: boolean;
    wide?: boolean;
}) {
    if (!actions.length) return null;
    return (
        <DropdownMenu>
            <Hint label={t("Add")}>
            <DropdownMenuTrigger asChild>
                <button
                    type="button"
                    data-wvc-admin="add-button"
                    aria-label={t("Add")}
                    className={cn(
                        "inline-flex items-center justify-center rounded-[var(--radius)] bg-primary text-primary-foreground hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                        compact ? "h-9 w-9 pointer-coarse:h-11 pointer-coarse:w-11" : wide ? "mb-2 h-10 w-full justify-start gap-3 px-3 text-sm font-medium" : "mb-2 h-10 w-10 pointer-coarse:h-11 pointer-coarse:w-11",
                    )}
                >
                    <Plus className={wide ? "h-4 w-4" : "h-5 w-5"} aria-hidden />
                    {wide ? t("Add") : null}
                </button>
            </DropdownMenuTrigger>
            </Hint>
            <DropdownMenuContent data-wvc-admin="add-menu" side={compact || wide ? "bottom" : "right"} align="start" className="min-w-52">
                <DropdownMenuLabel>{t("Add")}</DropdownMenuLabel>
                {actions.map((action) => {
                    const Icon = (action.icon && RAIL_ICONS[action.icon]) || Plus;
                    return (
                        <DropdownMenuItem key={action.key} onSelect={() => onPick(action.key)}>
                            <Icon className="h-4 w-4" aria-hidden />
                            {action.title}
                        </DropdownMenuItem>
                    );
                })}
            </DropdownMenuContent>
        </DropdownMenu>
    );
}

/** The site address a search result or notification opens, or null when its page is not on this site. */
function linkOf(feed: PluginFeed, item: FeedLink): string | null {
    const pattern = item.page ? feed.pages[item.page] : undefined;
    if (!pattern) return null;
    let missing = false;
    const used = new Set<string>();
    const path = pattern
        .split("/")
        .map((part) => {
            if (!part.startsWith(":")) return part;
            used.add(part.slice(1));
            const value = item.params?.[part.slice(1)];
            if (value === undefined || value === null || value === "") missing = true;
            return encodeURIComponent(String(value ?? ""));
        })
        .join("/");
    if (missing) return null;
    // Params the path does not name open the page on a record or part (`?deal=12`).
    const query = new URLSearchParams();
    for (const [key, value] of Object.entries(item.params ?? {})) {
        if (used.has(key) || value === undefined || value === null || value === "") continue;
        query.set(key, String(value));
    }
    const q = query.toString();
    return sectionHref("", q ? `${path}?${q}` : path);
}

interface FoundHit {
    key: string;
    title: string;
    subtitle?: string;
    to: string;
    /** "page": a page or a part of one, found here; "record": a plugin's answer. */
    kind: "page" | "record";
}

/** One entry of the dashboard's own index: a page or a part of a page. */
export interface PlaceEntry {
    key: string;
    title: string;
    subtitle?: string;
    to: string;
    /** Normalised words it is found by: its title, its page and group, its description. */
    words: string;
    /** Its title alone, normalised, to rank title hits first. */
    name: string;
}

/** Lower case, accents dropped: "Réglages" is found by "reglages". */
function normalise(text: string): string {
    return text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase();
}

/**
 * Every page this person may open, and every listed part of one (a settings
 * group, a tab, a section), as the search box finds them. Detail pages
 * (":id" addresses) need a record and are left to the plugins' search.
 */
export function placesFor(sections: PanelSection[], registry: ManageRegistry): PlaceEntry[] {
    const out: PlaceEntry[] = [];
    const entry = (key: string, title: string, subtitle: string, to: string, extra = "") =>
        out.push({ key, title, subtitle, to, words: normalise([title, subtitle, extra].join(" ")), name: normalise(title) });
    entry("overview", t("Overview"), "", MANAGE_BASE);
    for (const section of sections) {
        for (const screen of section.screens) {
            if (screen.path.includes(":")) continue;
            const to = sectionHref("", screen.path);
            const group = section.title !== screen.title ? section.title : "";
            entry(`page:${screen.id}`, screen.title, group, to);
            for (const part of registry.searchIndex?.[screen.id] ?? []) {
                const query = new URLSearchParams(part.query ?? {}).toString();
                const where = [screen.title, group].filter(Boolean).join(" · ");
                entry(`part:${screen.id}:${part.id}`, part.title, where, query ? `${to}?${query}` : to, part.description ?? "");
            }
        }
    }
    return out;
}

/** The places whose words hold every word typed, title hits first. */
function findPlaces(places: PlaceEntry[], text: string): FoundHit[] {
    const terms = normalise(text).split(/\s+/).filter(Boolean);
    if (!terms.length) return [];
    const whole = terms.join(" ");
    const rank = (p: PlaceEntry) => (p.name.startsWith(whole) ? 0 : p.name.includes(whole) ? 1 : terms.every((w) => p.name.includes(w)) ? 2 : 3);
    return places
        .filter((p) => terms.every((w) => p.words.includes(w)))
        .sort((a, b) => rank(a) - rank(b))
        .slice(0, 8)
        .map((p) => ({ key: p.key, title: p.title, subtitle: p.subtitle || undefined, to: p.to, kind: "page" as const }));
}

/**
 * The one search box: the dashboard's pages and their parts, found at once,
 * then every plugin's records (each plugin's search route, asked together).
 * onClose runs when the owner is done with it: Escape, a click outside, or a
 * result opened.
 */
export function SearchBox({
    feeds,
    places,
    autoFocus,
    onClose,
}: {
    feeds: PluginFeed[];
    places: PlaceEntry[];
    autoFocus?: boolean;
    onClose?: () => void;
}) {
    const navigate = useNavigate();
    const [q, setQ] = useState("");
    const [records, setRecords] = useState<FoundHit[]>([]);
    const [busy, setBusy] = useState(false);
    const [open, setOpen] = useState(false);
    const [active, setActive] = useState(0);
    const asked = useRef(0);
    const box = useRef<HTMLDivElement>(null);
    const text = q.trim();
    const found = useMemo(() => (text.length >= 2 ? findPlaces(places, text) : []), [places, text]);
    const hits = [...found, ...records];

    useEffect(() => {
        setActive(0);
        if (text.length < 2 || !feeds.length) {
            setRecords([]);
            setBusy(false);
            return;
        }
        const ticket = ++asked.current;
        setBusy(true);
        const timer = window.setTimeout(() => {
            void Promise.all(
                feeds.map(async (feed) => {
                    try {
                        const res = await feedGet<{ items?: SearchHit[] }>(feed.path, { q: text });
                        return (res?.items ?? []).map((hit, i) => ({
                            key: `${feed.plugin}:${hit.kind}:${i}`,
                            title: hit.title,
                            subtitle: hit.subtitle,
                            to: linkOf(feed, hit) ?? "",
                            kind: "record" as const,
                        }));
                    } catch {
                        // One plugin failing leaves the others' results.
                        return [] as FoundHit[];
                    }
                }),
            ).then((lists) => {
                if (ticket !== asked.current) return;
                setRecords(lists.flat().filter((h) => h.to));
                setBusy(false);
            });
        }, 250);
        return () => window.clearTimeout(timer);
    }, [text, feeds]);

    useEffect(() => {
        const away = (e: MouseEvent) => {
            if (box.current && !box.current.contains(e.target as Node)) {
                setOpen(false);
                onClose?.();
            }
        };
        document.addEventListener("mousedown", away);
        return () => document.removeEventListener("mousedown", away);
    }, [onClose]);

    const go = (hit: FoundHit | undefined) => {
        if (!hit?.to) return;
        navigate(hit.to);
        setOpen(false);
        setQ("");
        onClose?.();
    };

    if (!feeds.length && !places.length) return null;
    const showList = open && text.length >= 2;
    const option = (hit: FoundHit, i: number) => (
        <button
            key={hit.key}
            type="button"
            role="option"
            aria-selected={i === active}
            onMouseEnter={() => setActive(i)}
            onClick={() => go(hit)}
            className={cn("flex w-full flex-col items-start rounded-sm px-3 py-2 text-left text-sm", i === active ? "bg-muted" : "")}
        >
            <span className="font-medium">{hit.title}</span>
            {hit.subtitle ? <span className="text-xs text-muted-foreground">{hit.subtitle}</span> : null}
        </button>
    );
    const heading = (label: string) => <p className="px-3 pb-1 pt-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">{label}</p>;
    return (
        <div ref={box} data-wvc-admin="search" className="relative w-full max-w-md">
            <Search className="pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
            <input
                type="search"
                role="combobox"
                aria-expanded={showList}
                aria-controls="manage-search-results"
                aria-label={t("Search")}
                placeholder={t("Search pages, settings and records")}
                autoFocus={autoFocus}
                value={q}
                onChange={(e) => {
                    setQ(e.target.value);
                    setOpen(true);
                }}
                onFocus={() => setOpen(true)}
                onKeyDown={(e) => {
                    if (e.key === "Escape") {
                        setOpen(false);
                        onClose?.();
                    } else if (e.key === "ArrowDown") {
                        e.preventDefault();
                        setActive((i) => Math.min(i + 1, hits.length - 1));
                    } else if (e.key === "ArrowUp") {
                        e.preventDefault();
                        setActive((i) => Math.max(i - 1, 0));
                    } else if (e.key === "Enter") go(hits[active]);
                }}
                className="h-9 w-full rounded-[var(--radius)] border border-input bg-background pl-8 pr-3 text-base text-foreground md:text-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
            {showList ? (
                <div
                    id="manage-search-results"
                    data-wvc-admin="search-results"
                    role="listbox"
                    className="absolute left-0 right-0 top-full z-50 mt-1 max-h-96 overflow-y-auto rounded-[var(--radius)] border border-border bg-popover p-1 text-popover-foreground shadow-md"
                >
                    {found.length ? heading(t("Pages and settings")) : null}
                    {found.map((hit, i) => option(hit, i))}
                    {records.length ? heading(t("Records")) : null}
                    {records.map((hit, i) => option(hit, found.length + i))}
                    {hits.length ? null : <p className="px-3 py-2 text-sm text-muted-foreground">{busy ? t("Searching...") : t("Nothing found")}</p>}
                    {hits.length && busy ? <p className="px-3 py-2 text-xs text-muted-foreground">{t("Searching...")}</p> : null}
                </div>
            ) : null}
        </div>
    );
}

interface FeedState {
    items: (NotificationItem & { to: string | null; feed: string })[];
    unread: Record<string, number>;
}

/** "5 minutes ago", in the dashboard's language. */
function ago(iso: string): string {
    const then = Date.parse(iso);
    if (!Number.isFinite(then)) return "";
    const seconds = Math.round((then - Date.now()) / 1000);
    const format = new Intl.RelativeTimeFormat(adminLanguage(), { numeric: "auto" });
    const steps: [Intl.RelativeTimeFormatUnit, number][] = [
        ["day", 86400],
        ["hour", 3600],
        ["minute", 60],
    ];
    for (const [unit, size] of steps) {
        if (Math.abs(seconds) >= size) return format.format(Math.round(seconds / size), unit);
    }
    return format.format(0, "minute");
}

/** The bell: every plugin's feed, newest first; opening it marks them read. */
export function NotificationBell({ feeds }: { feeds: PluginFeed[] }) {
    const navigate = useNavigate();
    const [state, setState] = useState<FeedState>({ items: [], unread: {} });
    const [open, setOpen] = useState(false);

    useEffect(() => {
        if (!feeds.length) return;
        let alive = true;
        const read = async () => {
            const lists = await Promise.all(
                feeds.map(async (feed) => {
                    try {
                        const res = await feedGet<{ items?: NotificationItem[]; unread?: number }>(feed.path);
                        return {
                            feed,
                            items: (res?.items ?? []).map((n) => ({ ...n, to: linkOf(feed, n), feed: feed.plugin })),
                            unread: Number(res?.unread) || 0,
                        };
                    } catch {
                        return { feed, items: [], unread: 0 };
                    }
                }),
            );
            if (!alive) return;
            setState({
                items: lists
                    .flatMap((l) => l.items)
                    .sort((a, b) => Date.parse(b.at) - Date.parse(a.at))
                    .slice(0, 50),
                unread: Object.fromEntries(lists.map((l) => [l.feed.plugin, l.unread])),
            });
        };
        void read();
        const timer = window.setInterval(() => void read(), 60_000);
        return () => {
            alive = false;
            window.clearInterval(timer);
        };
    }, [feeds]);

    if (!feeds.length) return null;
    const unread = Object.values(state.unread).reduce((a, b) => a + b, 0);
    const onOpenChange = (next: boolean) => {
        setOpen(next);
        if (!next || !unread) return;
        for (const feed of feeds) {
            if (state.unread[feed.plugin] && feed.readPath) {
                void feedPost(feed.readPath, { all: true }).catch(() => undefined);
            }
        }
        setState((s) => ({ ...s, unread: {} }));
    };
    const label = unread ? t("Notifications ({count} new)", { count: unread }) : t("Notifications");
    return (
        <Popover open={open} onOpenChange={onOpenChange}>
            <Hint label={label}>
            <PopoverTrigger asChild>
                <button type="button" data-wvc-admin="bell" aria-label={label} className={cn(railButton, "h-9 w-9 pointer-coarse:h-11 pointer-coarse:w-11")}>
                    <Bell className="h-5 w-5" aria-hidden />
                    {unread ? (
                        <span className="absolute right-1 top-1 inline-flex min-w-4 items-center justify-center rounded-full bg-destructive px-1 text-[10px] font-semibold leading-4 text-white">
                            {unread > 99 ? "99+" : unread}
                        </span>
                    ) : null}
                </button>
            </PopoverTrigger>
            </Hint>
            <PopoverContent data-wvc-admin="notifications" align="end" className="w-80 p-0">
                <p className="border-b border-border px-4 py-3 text-sm font-semibold">{t("Notifications")}</p>
                <div className="max-h-96 overflow-y-auto">
                    {state.items.length ? (
                        state.items.map((n) => {
                            const body = (
                                <>
                                    <span className="text-sm font-medium">{n.title}</span>
                                    {n.body ? <span className="text-xs text-muted-foreground">{n.body}</span> : null}
                                    <span className="text-xs text-muted-foreground">{ago(n.at)}</span>
                                </>
                            );
                            return n.to ? (
                                <button
                                    key={`${n.feed}-${n.id}`}
                                    type="button"
                                    onClick={() => {
                                        setOpen(false);
                                        navigate(n.to!);
                                    }}
                                    className="flex w-full flex-col items-start gap-0.5 border-b border-border px-4 py-3 text-left last:border-b-0 hover:bg-muted"
                                >
                                    {body}
                                </button>
                            ) : (
                                <div key={`${n.feed}-${n.id}`} className="flex flex-col gap-0.5 border-b border-border px-4 py-3 last:border-b-0">
                                    {body}
                                </div>
                            );
                        })
                    ) : (
                        <p className="px-4 py-6 text-center text-sm text-muted-foreground">{t("Nothing new")}</p>
                    )}
                </div>
            </PopoverContent>
        </Popover>
    );
}

/** A language's name in itself ("Deutsch"). */
function ownName(code: string): string {
    try {
        const name = new Intl.DisplayNames([code], { type: "language" }).of(code) ?? code;
        return name.charAt(0).toLocaleUpperCase(code) + name.slice(1);
    } catch {
        return code;
    }
}

/** The account menu: who is signed in, my account, the dashboard's language, light or dark, sign out. */
export function AccountMenu({
    session,
    mode,
    onToggleMode,
    onSignOut,
}: {
    session: ManageSession;
    mode: ManageMode;
    onToggleMode: () => void;
    onSignOut: () => void;
}) {
    const { language, siteLanguages, languages, setLanguage } = useAdminLanguage();
    const user = session.user;
    const site = useMemo(() => new Set(siteLanguages.map((c) => c.toLowerCase())), [siteLanguages]);
    const more = languages.filter((l) => !site.has(l.code.toLowerCase()));
    const initials = (user?.name ?? "")
        .split(/\s+/)
        .filter(Boolean)
        .slice(0, 2)
        .map((w) => w[0]!.toLocaleUpperCase())
        .join("");
    const nextMode = mode === "dark" ? "light" : "dark";
    // The person's own name, password, email and devices: only through WVC User Management.
    const ownAccount = session.signin?.user_management === true;
    const [accountOpen, setAccountOpen] = useState(false);
    return (
        <>
        {ownAccount ? <MyAccount open={accountOpen} onOpenChange={setAccountOpen} onSignedOut={onSignOut} /> : null}
        <DropdownMenu>
            <Hint label={user?.name ?? t("Account")}>
            <DropdownMenuTrigger asChild>
                <button
                    type="button"
                    data-wvc-admin="account-button"
                    aria-label={t("Account")}
                    className="inline-flex h-9 pointer-coarse:h-11 items-center gap-2 rounded-full pl-0.5 pr-2 hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                    {user?.avatar ? (
                        <img src={user.avatar} alt="" className="h-8 w-8 rounded-full" />
                    ) : (
                        <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-muted text-xs font-semibold">{initials || <User className="h-4 w-4" aria-hidden />}</span>
                    )}
                    <span className="hidden max-w-[10rem] truncate text-sm sm:inline">{user?.name}</span>
                </button>
            </DropdownMenuTrigger>
            </Hint>
            <DropdownMenuContent data-wvc-admin="account-menu" align="end" className="w-64">
                <DropdownMenuLabel className="flex flex-col">
                    <span className="truncate">{user?.name}</span>
                    {user?.email ? <span className="truncate text-xs font-normal text-muted-foreground">{user.email}</span> : null}
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                {ownAccount ? (
                    <DropdownMenuItem onSelect={() => setAccountOpen(true)}>
                        <User className="h-4 w-4" aria-hidden />
                        {t("My account")}
                    </DropdownMenuItem>
                ) : null}
                <DropdownMenuSub>
                    <DropdownMenuSubTrigger>
                        <Languages className="h-4 w-4" aria-hidden />
                        {t("Dashboard language")}
                    </DropdownMenuSubTrigger>
                    <DropdownMenuSubContent className="max-h-80 overflow-y-auto">
                        <DropdownMenuRadioGroup value={language} onValueChange={setLanguage}>
                            {siteLanguages.length ? <DropdownMenuLabel className="text-xs text-muted-foreground">{t("Site languages")}</DropdownMenuLabel> : null}
                            {siteLanguages.map((code) => (
                                <DropdownMenuRadioItem key={code} value={code}>
                                    {ownName(code)}
                                </DropdownMenuRadioItem>
                            ))}
                            <DropdownMenuLabel className="text-xs text-muted-foreground">{t("More languages")}</DropdownMenuLabel>
                            {more.map((l) => (
                                <DropdownMenuRadioItem key={l.code} value={l.code}>
                                    {ownName(l.code)}
                                </DropdownMenuRadioItem>
                            ))}
                        </DropdownMenuRadioGroup>
                    </DropdownMenuSubContent>
                </DropdownMenuSub>
                <DropdownMenuItem onSelect={onToggleMode}>
                    {nextMode === "dark" ? <Moon className="h-4 w-4" aria-hidden /> : <Sun className="h-4 w-4" aria-hidden />}
                    {nextMode === "dark" ? t("Switch to dark mode") : t("Switch to light mode")}
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onSelect={onSignOut}>
                    <LogOut className="h-4 w-4" aria-hidden />
                    {t("Sign out")}
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
        </>
    );
}

/**
 * Search in the top bar: an icon, at every width, that opens the search box
 * across the bar, so the bar keeps its room for the site name and buttons.
 */
export function SearchButton({ feeds, places }: { feeds: PluginFeed[]; places: PlaceEntry[] }) {
    const [open, setOpen] = useState(false);
    const close = useCallback(() => setOpen(false), []);
    if (!feeds.length && !places.length) return null;
    return open ? (
        <div className="absolute inset-0 z-40 flex items-center justify-center gap-2 bg-card px-3 sm:px-4">
            <SearchBox feeds={feeds} places={places} autoFocus onClose={close} />
            <Hint label={t("Close search")}>
                <button type="button" onClick={close} aria-label={t("Close search")} className={cn(railButton, "h-9 w-9 shrink-0 pointer-coarse:h-11 pointer-coarse:w-11")}>
                    <X className="h-5 w-5" aria-hidden />
                </button>
            </Hint>
        </div>
    ) : (
        <Hint label={t("Search")}>
            <button
                type="button"
                data-wvc-admin="search-button"
                onClick={() => setOpen(true)}
                aria-label={t("Search")}
                className={cn(railButton, "h-9 w-9 pointer-coarse:h-11 pointer-coarse:w-11")}
            >
                <Search className="h-5 w-5" aria-hidden />
            </button>
        </Hint>
    );
}

