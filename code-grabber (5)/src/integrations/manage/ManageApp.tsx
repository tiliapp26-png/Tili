/**
 * The staff panel frame: sign-in gate, sidebar, page routing and states. It is
 * the same on every site and refreshed by the platform; pages come from the
 * generated registry (src/admin/registry.generated.tsx), built from the site's
 * dashboard: task groups (Bookings, Team), each with pages from any plugin,
 * each page at its own path under /admin.
 *
 * Routing is react-router's: the site's router hands this page every /admin/*
 * address, and the frame's own <Routes> (relative to /admin) picks the page.
 * Until the session is read the frame draws "Loading" for every address, so
 * the server-rendered HTML (always rendered at /admin) hydrates cleanly.
 *
 * What a person may open comes from the theme's session route, which filters
 * the site's screen list by their roles on the server. The registry only says
 * which component draws a screen. A screen in the code but not in the session
 * shows "No access"; the plugin's REST routes refuse its data anyway.
 */
import { Component, Suspense, useCallback, useEffect, useMemo, useState } from "react";
import type { ErrorInfo, ReactNode } from "react";
import { NavLink, Navigate, Route, Routes, useLocation, useNavigationType, useParams } from "react-router-dom";
import { fetchFeatures, fetchManageSession, signOut } from "./client";
import { ManageContext } from "./context";
import { MANAGE_BASE, RouterBridge, navigateTo, sectionHref } from "./router";
import { ManageAccountFlow, ManageSignIn, accountFlowFrom } from "./SignIn";
import { adminLanguage, applyAdminLanguage, startAdminLanguage, t } from "./i18n";
import type { AdminI18nData } from "./i18n";
import { useManageMode } from "./theme";
import type { ManageMode } from "./theme";
import { AccountMenu, AddMenu, NotificationBell, PhoneMenu, Rail, SearchButton, allowedActions, menuScreens, placesFor } from "./shell";
import { useWordedRegistry } from "./words";
import { LeaveGuardHost } from "./kit/forms";
import type { AddAction, HomeBlock, ManageRegistry, ManageScreenProps, ManageSession, PanelScreen, PanelSection, PluginFeed } from "./types";

/** The pages whose plugin switch is off: absent from the menu, Add, search, Overview and their address. */
function switchedOff(registry: ManageRegistry, features: Record<string, Record<string, boolean>>): Set<string> {
    const off = new Set<string>();
    for (const [page, need] of Object.entries(registry.pageFeatures ?? {})) {
        const switches = features[need.plugin];
        if (switches && switches[need.feature] !== true) off.add(page);
    }
    return off;
}

/** Groups and pages the person may open AND the code can draw, less those switched off. */
function visibleSections(registry: ManageRegistry, session: ManageSession, off: Set<string> = new Set()): PanelSection[] {
    const allowed = new Map((session.sections ?? []).map((s) => [s.key, new Set(s.screens.map((x) => x.id))]));
    const out: PanelSection[] = [];
    for (const section of registry.sections) {
        const ids = allowed.get(section.key);
        if (!ids) continue;
        const screens = section.screens.filter((screen) => ids.has(screen.id) && registry.components[screen.id] && !off.has(screen.id));
        if (screens.length) out.push({ ...section, screens });
    }
    return out;
}

/** A page path relative to /admin, for a <Route> inside the frame ("bookings/:id"). */
function routePath(path: string): string {
    return path.split("/").filter(Boolean).join("/");
}

class ScreenBoundary extends Component<{ children: ReactNode }, { error: Error | null }> {
    state = { error: null as Error | null };

    static getDerivedStateFromError(error: Error) {
        return { error };
    }

    componentDidCatch(error: Error, info: ErrorInfo) {
        console.error("[manage] screen failed", error, info.componentStack);
    }

    render() {
        if (this.state.error) {
            return <StateMessage title={t("This screen could not load")} text={this.state.error.message} />;
        }
        return this.props.children;
    }
}

function StateMessage({ title, text, action }: { title: string; text?: string; action?: ReactNode }) {
    return (
        <div data-wvc-admin="message" className="mx-auto max-w-lg px-4 py-16 text-center">
            <h2 className="text-lg font-semibold">{title}</h2>
            {text ? <p className="mt-2 text-sm text-muted-foreground">{text}</p> : null}
            {action ? <div className="mt-4">{action}</div> : null}
        </div>
    );
}

/**
 * The one refusal every screen uses, the frame's and a plugin's alike: it
 * names who can grant access and offers to write them the request.
 */
export function AccessRefused({
    title,
    owner,
    requester,
}: {
    title?: string;
    owner?: { name: string; email: string } | null;
    requester?: string;
}) {
    const what = title ?? t("this screen");
    const body = requester
        ? t("Hi {owner},\n\nCould you give me access to {screen} in the staff panel?\n{address}\n\nThanks,\n{requester}", {
              owner: owner?.name,
              screen: what,
              address: window.location.href,
              requester,
          })
        : t("Hi {owner},\n\nCould you give me access to {screen} in the staff panel?\n{address}\n\nThanks", {
              owner: owner?.name,
              screen: what,
              address: window.location.href,
          });
    const mail = owner?.email
        ? `mailto:${owner.email}?subject=${encodeURIComponent(t("Access to {screen}", { screen: what }))}&body=${encodeURIComponent(body)}`
        : "";
    return (
        <StateMessage
            title={t("No access to {screen}", { screen: what })}
            text={owner ? t("{owner} can give you access.", { owner: owner.name }) : t("Ask the site owner for access.")}
            action={
                mail ? (
                    <a
                        href={mail}
                        className="inline-flex h-9 items-center rounded-[var(--radius)] bg-primary px-4 text-sm font-medium text-primary-foreground hover:bg-primary/90"
                    >
                        {t("Ask {owner} for access", { owner: owner!.name })}
                    </a>
                ) : undefined
            }
        />
    );
}

function Loading() {
    return (
        <div data-wvc-admin="message" className="flex min-h-screen items-center justify-center bg-background text-muted-foreground">
            <span className="text-sm">{t("Loading...")}</span>
        </div>
    );
}

/** The browser tab names the page and the business, never the plugin behind it. */
function useTabTitle(page: string, session: ManageSession) {
    useEffect(() => {
        document.title = [page, session.site?.name].filter(Boolean).join(" · ") || t("Sign in");
    }, [page, session]);
}

/** What a screen (or a group of home blocks) receives. */
function screenProps(
    page: PanelScreen,
    params: Record<string, string>,
    search: URLSearchParams,
    registry: ManageRegistry,
    session: ManageSession,
    visible: PanelSection[],
    place: "page" | "home" | "action" = "page",
): ManageScreenProps {
    return {
        params,
        search,
        navigate: (to, opts) => navigateTo(sectionHref("", to), opts),
        href: (to) => sectionHref("", to),
        screen: { id: page.id, title: page.title, path: page.path },
        user: session.user!,
        owner: session.owner ?? null,
        editorUrl: session.editor_url ?? null,
        hidden: registry.pageOptions?.[page.id] ?? [],
        pages: visible.flatMap((g) => g.screens.map((p) => p.path)),
        place,
    };
}

/** The providers wrapping a page, outermost first: one per plugin it uses (a single key on older sites). */
function providerKeys(registry: ManageRegistry, pageId: string): string[] {
    const keys = registry.pageProviders?.[pageId];
    return (Array.isArray(keys) ? keys : keys ? [keys] : []).filter((key) => registry.providers[key]);
}

/** `inner` wrapped in each provider, the first key outermost. */
function withProviders(registry: ManageRegistry, keys: string[], inner: ReactNode): ReactNode {
    return keys.reduceRight<ReactNode>((child, key) => {
        const Provider = registry.providers[key];
        return <Provider key={key}>{child}</Provider>;
    }, inner);
}

/**
 * The home page: today's blocks from every function the person may open, in
 * one grid, each plugin's blocks inside that plugin's provider (one session
 * for all of them).
 * With no block to show, the groups and their pages.
 */
function ManageHome({
    registry,
    sections,
    session,
}: {
    registry: ManageRegistry;
    sections: PanelSection[];
    session: ManageSession;
}) {
    const location = useLocation();
    const search = useMemo(() => new URLSearchParams(location.search), [location.search]);
    useTabTitle(t("Overview"), session);
    if (!sections.length) {
        return <StateMessage title={t("Nothing to manage here yet")} text={t("Your account has no screens in this panel.")} />;
    }
    const pages = new Map(sections.flatMap((s) => s.screens).map((p) => [p.id, p]));
    const blocks = (registry.blocks ?? []).filter((b) => pages.has(b.page) && registry.blockComponents?.[b.key]);
    const byProvider = new Map<string, HomeBlock[]>();
    for (const block of blocks) byProvider.set(block.provider, [...(byProvider.get(block.provider) ?? []), block]);
    const today = new Date().toLocaleDateString(adminLanguage(), { weekday: "long", day: "numeric", month: "long", year: "numeric" });
    const name = session.site?.name;
    return (
        <div data-wvc-admin="overview" className="space-y-6 p-6">
            <div>
                <h1 data-wvc-admin="greeting" className="text-2xl font-semibold">{name ? t("Good day, {name}", { name }) : t("Welcome, {name}", { name: session.user?.name ?? "" })}</h1>
                <p data-wvc-admin="date" className="mt-1 text-sm text-muted-foreground">{today}</p>
            </div>
            {blocks.length ? (
                <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                    {[...byProvider.entries()].map(([providerKey, own]) => {
                        const Provider = registry.providers[providerKey];
                        const page = pages.get(own[0].page)!;
                        const props = screenProps(page, {}, search, registry, session, sections, "home");
                        // One provider per plugin, so one session for all its blocks.
                        // A plugin's own provider draws nothing around them, so they
                        // join Overview's grid (`contents`); an older provider wraps them
                        // and renders a toast area beside them, so its blocks keep a
                        // grid of their own across the row.
                        const inline = !Provider || (registry.homeInline ?? []).includes(providerKey);
                        const inner = (
                            <div className={inline ? "contents" : "grid grid-cols-1 gap-4 lg:grid-cols-2"}>
                                {own.map((block) => {
                                    const Block = registry.blockComponents![block.key];
                                    return (
                                        <section key={block.key} aria-label={block.title} className={block.width === "full" ? "lg:col-span-2" : undefined}>
                                            <ScreenBoundary>
                                                <Block />
                                            </ScreenBoundary>
                                        </section>
                                    );
                                })}
                            </div>
                        );
                        const wrapped = (
                            <ManageContext.Provider key={providerKey || "none"} value={props}>
                                {Provider ? <Provider>{inner}</Provider> : inner}
                            </ManageContext.Provider>
                        );
                        return inline ? (
                            wrapped
                        ) : (
                            <div key={providerKey} className="lg:col-span-2">
                                {wrapped}
                            </div>
                        );
                    })}
                </div>
            ) : (
                <ManageGroups sections={sections} />
            )}
        </div>
    );
}

/** The groups and their pages, for a home page with no block to show. */
function ManageGroups({ sections }: { sections: PanelSection[] }) {
    return (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {sections.map((section) => (
                <div key={section.key} data-wvc-admin="group-card" className="rounded-[var(--radius)] border border-border bg-card p-4 text-card-foreground">
                    <p data-wvc-admin="group-card-title" className="text-base font-semibold">{section.title}</p>
                    <ul className="mt-3 space-y-1">
                        {menuScreens(section).map((screen) => (
                            <li key={screen.id}>
                                <NavLink
                                    to={sectionHref("", screen.path)}
                                    className="text-sm text-muted-foreground hover:text-foreground hover:underline"
                                >
                                    {screen.title}
                                </NavLink>
                            </li>
                        ))}
                    </ul>
                </div>
            ))}
        </div>
    );
}

/** One page of the panel: its component with its props, or the refusal. */
function ScreenPage({
    screen,
    registry,
    session,
    visible,
}: {
    screen: PanelScreen;
    registry: ManageRegistry;
    session: ManageSession;
    visible: PanelSection[];
}) {
    const params = useParams() as Record<string, string>;
    const location = useLocation();
    const search = useMemo(() => new URLSearchParams(location.search), [location.search]);
    const open = visible.some((s) => s.screens.some((p) => p.id === screen.id));
    useTabTitle(screen.title, session);
    if (!open) {
        // A refusal is a page of the panel, not a dead end: the menu stays.
        return <AccessRefused title={screen.title} owner={session.owner} requester={session.user?.name} />;
    }
    const Screen = registry.components[screen.id];
    const props = screenProps(screen, params, search, registry, session, visible);
    const inner = (
        <ScreenBoundary key={location.pathname}>
            <Screen {...props} />
        </ScreenBoundary>
    );
    // The context wraps the section's provider too, so its own gates
    // (signed out, refused) can read the screen and the owner.
    return (
        <ManageContext.Provider value={props}>
            <Suspense fallback={<StateMessage title={t("Loading...")} />}>{withProviders(registry, providerKeys(registry, screen.id), inner)}</Suspense>
        </ManageContext.Provider>
    );
}

/** An address from before pages left plugin sections (/admin/wvc-appointments/bookings). */
function LegacyRedirect({ prefix }: { prefix: string }) {
    const location = useLocation();
    const rest = location.pathname.split("/").filter(Boolean);
    const at = rest.indexOf(prefix);
    const target = sectionHref("", "/" + rest.slice(at + 1).join("/")) + location.search;
    return <Navigate to={target} replace />;
}

function NotFound({ session }: { session: ManageSession }) {
    useTabTitle("", session);
    return <StateMessage title={t("This page does not exist")} />;
}

/**
 * The search or bell routes this person's dashboard asks: a plugin's only when
 * they may open one of its pages, and each feed's links only to pages they may
 * open (a page switched off or refused is not linked to).
 */
function feedsFor(feeds: PluginFeed[] | undefined, sections: PanelSection[]): PluginFeed[] {
    const open = new Set(sections.flatMap((s) => s.screens.map((p) => p.path)));
    return (feeds ?? [])
        .map((f) => ({ ...f, pages: Object.fromEntries(Object.entries(f.pages).filter(([, path]) => open.has(path))) }))
        .filter((f) => Object.keys(f.pages).length > 0);
}

/**
 * An item of the global Add menu, open: its drawer inside its plugin's
 * provider, over whatever page is showing. Closing it leaves the page as it
 * was; the plugin's own provider renders nothing until its session is ready.
 */
function ActionHost({
    action,
    registry,
    session,
    visible,
    onClose,
}: {
    action: AddAction;
    registry: ManageRegistry;
    session: ManageSession;
    visible: PanelSection[];
    onClose: () => void;
}) {
    const location = useLocation();
    const search = useMemo(() => new URLSearchParams(location.search), [location.search]);
    const [open, setOpen] = useState(true);
    const page = visible.flatMap((s) => s.screens).find((p) => p.id === action.page);
    const Action = registry.actionComponents?.[action.key];
    // Let the drawer play its closing animation before it leaves the tree.
    useEffect(() => {
        if (open) return;
        const timer = window.setTimeout(onClose, 200);
        return () => window.clearTimeout(timer);
    }, [open, onClose]);
    if (!page || !Action) return null;
    const props = screenProps(page, {}, search, registry, session, visible, "action");
    const Provider = action.provider ? registry.providers[action.provider] : undefined;
    const inner = (
        <ScreenBoundary>
            <Action open={open} onOpenChange={setOpen} />
        </ScreenBoundary>
    );
    return (
        <ManageContext.Provider value={props}>
            <Suspense fallback={null}>{Provider ? <Provider>{inner}</Provider> : inner}</Suspense>
        </ManageContext.Provider>
    );
}

function Shell({
    registry,
    sections,
    session,
    onSignOut,
    mode,
    onToggleMode,
    children,
}: {
    registry: ManageRegistry;
    sections: PanelSection[];
    session: ManageSession;
    onSignOut: () => void;
    mode: ManageMode;
    onToggleMode: () => void;
    children: ReactNode;
}) {
    const looks = registry.groupLooks ?? {};
    const actions = useMemo(() => allowedActions(registry, sections), [registry, sections]);
    const searchFeeds = useMemo(() => feedsFor(registry.search, sections), [registry, sections]);
    const places = useMemo(() => placesFor(sections, registry), [sections, registry]);
    const noticeFeeds = useMemo(() => feedsFor(registry.notifications, sections), [registry, sections]);
    const [picked, setPicked] = useState<string | null>(null);
    const action = picked ? actions.find((a) => a.key === picked) : undefined;
    const closeAction = useCallback(() => setPicked(null), []);
    return (
        <div data-wvc-admin="frame" className="min-h-screen bg-background text-foreground md:flex">
            <Rail sections={sections} looks={looks} addMenu={(wide) => <AddMenu actions={actions} onPick={setPicked} wide={wide} />} />
            <div className="flex min-w-0 flex-1 flex-col">
                {/* The top bar stays at the top while the page scrolls (UX rule TB1). */}
                <header data-wvc-admin="topbar" className="sticky top-0 z-30 flex h-14 items-center gap-2 border-b border-border bg-card px-3 sm:gap-3 sm:px-4">
                    <PhoneMenu sections={sections} looks={looks} />
                    <span data-wvc-admin="site-name" className="min-w-0 shrink truncate font-semibold">{session.site?.name || t("Admin")}</span>
                    <div className="ml-auto flex shrink-0 items-center gap-1 pointer-coarse:gap-2">
                        <SearchButton feeds={searchFeeds} places={places} />
                        <span className="md:hidden">
                            <AddMenu actions={actions} onPick={setPicked} compact />
                        </span>
                        <NotificationBell feeds={noticeFeeds} />
                        <AccountMenu session={session} mode={mode} onToggleMode={onToggleMode} onSignOut={onSignOut} />
                    </div>
                </header>
                {/* Pages switch their layout by the admin's own width, not the window's (UX rule L1). */}
                <main data-wvc-admin="main" className="@container min-w-0 flex-1">{children}</main>
            </div>
            {action ? <ActionHost key={action.key} action={action} registry={registry} session={session} visible={sections} onClose={closeAction} /> : null}
            <LeaveGuardHost />
        </div>
    );
}

/**
 * The dashboard lives at /admin only. The editor opens every page at its
 * /ComponentName (/WvcAdminDashboard), so any other address goes on to /admin
 * before anything renders. The live site and its server render are at /admin.
 * Rendered by the generated dashboard entry only; pages never render it.
 */
export function ManageApp({ registry, i18n }: { registry: ManageRegistry; i18n?: AdminI18nData }) {
    const location = useLocation();
    const path = location.pathname.replace(/\/+$/, "");
    if (path !== MANAGE_BASE && !path.startsWith(MANAGE_BASE + "/")) {
        return <Navigate to={MANAGE_BASE + location.search} replace />;
    }
    return <ManageFrame registry={registry} i18n={i18n} />;
}

function ManageFrame({ registry: raw, i18n }: { registry: ManageRegistry; i18n?: AdminI18nData }) {
    const location = useLocation();
    const navigationType = useNavigationType();
    // While the dashboard is shown, <html> carries data-wvc-admin-page: the
    // site's stylesheet for the dashboard (WvcAdminDashboard.css) scopes its
    // rules under it, which also reaches dialogs and menus outside the frame.
    useEffect(() => {
        const root = document.documentElement;
        root.setAttribute("data-wvc-admin-page", "");
        return () => root.removeAttribute("data-wvc-admin-page");
    }, []);
    const [session, setSession] = useState<ManageSession | null>(null);
    // Each plugin's switches, read once per visit; null until read (only when a page needs one).
    const needsFeatures = Object.keys(raw.featureSources ?? {}).length > 0;
    const [features, setFeatures] = useState<Record<string, Record<string, boolean>> | null>(needsFeatures ? null : {});
    const [error, setError] = useState("");
    // A line for the sign-in screen: "You are signed out.", "Your password is set."
    const [notice, setNotice] = useState("");
    // An emailed link this visit opened (set a password, reset, confirm an email).
    const flow = useMemo(() => accountFlowFrom(location.search), [location.search]);
    // The language's catalogs load beside the session; nothing translated
    // draws before both are in, so the first render matches the server's.
    const [languageReady, setLanguageReady] = useState(false);
    const registry = useWordedRegistry(raw, languageReady);

    const load = useCallback(async () => {
        setError("");
        try {
            setSession(await fetchManageSession(location.pathname + location.search));
        } catch (e: any) {
            setError(e?.message || t("The panel could not load."));
        }
        // The session is read once per sign-in, not per page.
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    useEffect(() => {
        let undo = () => {};
        void startAdminLanguage(i18n).then(() => {
            undo = applyAdminLanguage();
            setLanguageReady(true);
        });
        void load();
        return () => undo();
        // The language is chosen once per visit; a switch reloads the page.
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [load]);

    // Light or dark, as the person chose (theme.ts); each palette made
    // readable where the site's colours are not (contrast.ts).
    const { mode, toggle: toggleMode } = useManageMode();

    // A new page starts at the top; back/forward and replaced addresses keep their place.
    useEffect(() => {
        if (navigationType === "PUSH") window.scrollTo?.(0, 0);
    }, [location.pathname, navigationType]);

    useEffect(() => {
        if (!session?.signed_in || !needsFeatures) return;
        let alive = true;
        void fetchFeatures(raw.featureSources ?? {}).then((found) => alive && setFeatures(found));
        return () => {
            alive = false;
        };
    }, [session, needsFeatures, raw.featureSources]);

    const off = useMemo(() => switchedOff(registry, features ?? {}), [registry, features]);
    const visible = useMemo(() => (session?.signed_in ? visibleSections(registry, session, off) : []), [registry, session, off]);

    // The first render is the same at every address (the server renders /admin).
    if (error) {
        return (
            <div className="min-h-screen bg-background text-foreground">
                <RouterBridge />
                <StateMessage
                    title={t("The panel could not load")}
                    text={error}
                    action={
                        <button type="button" className="underline" onClick={() => void load()}>
                            {t("Try again")}
                        </button>
                    }
                />
            </div>
        );
    }
    if (!session || !languageReady) {
        return (
            <>
                <RouterBridge />
                <Loading />
            </>
        );
    }
    if (flow && session.signin?.user_management) {
        return (
            <>
                <RouterBridge />
                <ManageAccountFlow
                    flow={flow.flow}
                    params={flow.params}
                    onDone={(line) => {
                        // The link's token stays out of the address and the history.
                        navigateTo(MANAGE_BASE, { replace: true });
                        setNotice(line);
                        void load();
                    }}
                />
            </>
        );
    }
    if (!session.signed_in) {
        return (
            <>
                <RouterBridge />
                <ManageSignIn
                    userManagement={!!session.signin?.user_management}
                    loginUrl={session.signin?.login_url || "/wp-login.php"}
                    notice={notice}
                    onSignedIn={() => {
                        setNotice("");
                        void load();
                    }}
                />
            </>
        );
    }

    if (!features) {
        return (
            <>
                <RouterBridge />
                <Loading />
            </>
        );
    }

    const onSignOut = async () => {
        // A theme from before signed-in sessions carried `signin` leaves it out:
        // WVC User Management is tried then too, and refuses when it is absent.
        if (session.signin?.user_management !== false) {
            try {
                await signOut();
                setNotice(t("You are signed out."));
                await load();
                return;
            } catch {
                // Fall through to the WordPress logout link.
            }
        }
        // Older themes sent the URL HTML-escaped; WordPress needs plain "&".
        if (session.logout_url) window.location.href = session.logout_url.replace(/&amp;/g, "&");
    };

    return (
        <Shell
            registry={registry}
            sections={visible}
            session={session}
            onSignOut={() => void onSignOut()}
            mode={mode}
            onToggleMode={toggleMode}
        >
            <RouterBridge />
            <Routes>
                <Route index element={<ManageHome registry={registry} sections={visible} session={session} />} />
                {(registry.legacyPrefixes ?? []).map((prefix) => (
                    <Route key={`legacy-${prefix}`} path={`${prefix}/*`} element={<LegacyRedirect prefix={prefix} />} />
                ))}
                {registry.sections.flatMap((section) =>
                    section.screens.map((screen) => (
                        <Route
                            key={screen.id}
                            path={routePath(screen.path)}
                            element={
                                // A switched-off part is absent, by its address too: no refusal, no "switched off".
                                off.has(screen.id) ? (
                                    <NotFound session={session} />
                                ) : (
                                    <ScreenPage screen={screen} registry={registry} session={session} visible={visible} />
                                )
                            }
                        />
                    )),
                )}
                <Route path="*" element={<NotFound session={session} />} />
            </Routes>
        </Shell>
    );
}

