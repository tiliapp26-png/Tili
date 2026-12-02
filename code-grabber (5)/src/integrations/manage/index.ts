/**
 * The staff panel (/admin), maintained by the platform. Screens import from
 * here: useManage(), the router helpers and the types.
 */
export { AccessRefused, ManageApp } from "./ManageApp";
export { useManage } from "./context";
export {
    MANAGE_BASE,
    currentManageLocation,
    hrefInSection,
    matchScreenPath,
    navigateInSection,
    navigateTo,
    sectionHref,
    subscribeManageLocation,
    useManageLocation,
} from "./router";
export type {
    HomeBlock,
    ManageRegistry,
    ManageScreenProps,
    ManageSession,
    ManageUser,
    PanelScreen,
    PanelSection,
    ProviderComponent,
    ScreenComponent,
    WordForms,
    WordsSource,
} from "./types";
export { ph, say } from "./words";
// The dashboard's language: every text a person reads goes through t / tn / tc (i18n.tsx).
export { adminLanguage, displayLanguage, t, tc, tn, useAdminLanguage } from "./i18n";
export type { AdminI18nData } from "./i18n";
// The admin kit: the shared parts every plugin's pages are built from (kit/index.ts).
export * from "./kit";

