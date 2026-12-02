/**
 * The staff panel's calls. Every one goes through the injected wvcClient,
 * which sends the cookie and the REST nonce; nothing here holds a credential.
 */
import { t } from "./i18n";
import type { ManageSession } from "./types";

declare const wvcClient: any;
const getWvcClient = (): any =>
    typeof wvcClient !== "undefined" ? wvcClient : (globalThis as any).wvcClient;

/** Who is signed in, and the screens their roles may open (theme route). */
export async function fetchManageSession(returnPath: string): Promise<ManageSession> {
    const client = getWvcClient();
    if (!client) throw new Error(t("The site client is not loaded yet."));
    const res = await client.pluginRequest("wvc/v1/manage/session", {
        params: { return: returnPath },
    });
    return (res ?? { signed_in: false }) as ManageSession;
}

export interface SignInResult {
    ok: boolean;
    message?: string;
    /** WVC User Management's code (wvcum_account_locked, wvcum_awaiting_approval, ...). */
    code?: string;
}

/** Whether User Management accepts usernames, or only email addresses (kept for older callers). */
export async function fetchUsernamesAllowed(): Promise<boolean> {
    try {
        const res = await getWvcClient()?.pluginRequest("wvc-user-management/v1/config");
        return !!res?.username_mode && res.username_mode !== "off";
    } catch {
        return false;
    }
}

/** Sign in through WVC User Management (its nonce lifecycle, event 1). */
export async function signIn(login: string, password: string, remember: boolean): Promise<SignInResult> {
    const client = getWvcClient();
    if (!client) return { ok: false, message: t("The site client is not loaded yet.") };
    try {
        const res = await client.pluginRequest("wvc-user-management/v1/signin", {
            method: "POST",
            data: { login, password, remember },
        });
        if (res?.success && res.rest_nonce) {
            client.set_rest_nonce?.(res.rest_nonce);
            return { ok: true };
        }
        return { ok: false, code: res?.code, message: res?.message || t("Sign-in failed.") };
    } catch (error: any) {
        if (error?.code === "wvcum_rate_limited") {
            return { ok: false, message: t("Too many attempts. Please wait a moment and try again.") };
        }
        return { ok: false, message: error?.message || t("Sign-in failed.") };
    }
}

/** Sign out through WVC User Management (nonce lifecycle, event 3). */
export async function signOut(): Promise<void> {
    const client = getWvcClient();
    const res = await client?.pluginRequest("wvc-user-management/v1/signout", { method: "POST" });
    if (res?.rest_nonce) client?.set_rest_nonce?.(res.rest_nonce);
}

/* ------------------------------------------------ The person's own account */

const UM = "wvc-user-management/v1";

/** A WVC User Management answer: refusals are HTTP 200 with success false. */
export interface AccountResult {
    ok: boolean;
    message?: string;
    code?: string;
    /** Field-level problems (field -> rule). */
    errors?: Record<string, string>;
    data?: any;
}

async function accountCall(route: string, data?: Record<string, unknown>): Promise<AccountResult> {
    const client = getWvcClient();
    if (!client) return { ok: false, message: t("The site client is not loaded yet.") };
    try {
        const res = await client.pluginRequest(`${UM}${route}`, data ? { method: "POST", data } : {});
        if (data && res?.rest_nonce) client.set_rest_nonce?.(res.rest_nonce);
        if (data && res?.success === false) {
            return { ok: false, message: res.message, code: res.code, errors: res.errors, data: res };
        }
        return { ok: true, data: res };
    } catch (error: any) {
        if (error?.code === "wvcum_rate_limited") {
            return { ok: false, code: error.code, message: t("Too many attempts. Please wait a moment and try again.") };
        }
        return { ok: false, code: error?.code, message: error?.message || t("Something went wrong. Try again.") };
    }
}

export interface PasswordRules {
    min_length: number;
    max_length: number;
    require_mixed: boolean;
}

/** What the sign-in screens need from WVC User Management's config. */
export async function fetchAccountConfig(): Promise<{ usernames: boolean; rules: PasswordRules | null }> {
    const res = await accountCall("/config");
    const cfg = res.ok ? res.data : null;
    return {
        usernames: !!cfg?.username_mode && cfg.username_mode !== "off",
        rules: cfg?.password_rules ?? null,
    };
}

/** Ask for a reset link; always answers the same, whether the address has an account or not. */
export const forgotPassword = (login: string) => accountCall("/password/forgot", { login });
/** Finish a reset from an emailed link. */
export const resetPassword = (login: string, key: string, password: string) =>
    accountCall("/password/reset", { login, key, password });
/** Set a first password from an invitation link. */
export const setFirstPassword = (token: string, password: string) => accountCall("/password/set", { token, password });
/** Confirm a new email address from the link sent to it. */
export const confirmEmail = (token: string) => accountCall("/email/confirm", { token });
/** Verify an email address from the link sent to it. */
export const verifyEmail = (token: string) => accountCall("/verify", { token });

/** The signed-in person (WVC User Management's view of them), or null. */
export async function fetchMe(): Promise<any | null> {
    const res = await accountCall("/me");
    return res.ok ? res.data ?? null : null;
}
export const updateProfile = (data: { first_name?: string; last_name?: string; display_name?: string }) =>
    accountCall("/me", data);
export const changePassword = (current_password: string, new_password: string) =>
    accountCall("/me/password", { current_password, new_password });
export const changeEmail = (email: string, current_password: string) => accountCall("/me/email", { email, current_password });
export const cancelEmailChange = () => accountCall("/me/email/cancel", {});

export interface DeviceSession {
    id: string;
    device: string;
    ip: string;
    country: string;
    started_at: string | null;
    last_seen: string | null;
    current: boolean;
}
export async function fetchDevices(): Promise<DeviceSession[]> {
    const res = await accountCall("/me/sessions");
    return res.ok && Array.isArray(res.data?.sessions) ? res.data.sessions : [];
}
/** Sign out one device, or every other one ({all: true}). */
export const endDevices = (body: { id?: string; all?: boolean }) => accountCall("/me/sessions/end", body);

/**
 * Each plugin's feature switches ({plugin: {feature: on}}). A plugin whose route
 * fails is left out: its pages stay (the plugin's own screens say what is off).
 */
export async function fetchFeatures(
    sources: Record<string, { route: string; key: string }>,
): Promise<Record<string, Record<string, boolean>>> {
    const client = getWvcClient();
    const out: Record<string, Record<string, boolean>> = {};
    await Promise.all(
        Object.entries(sources).map(async ([plugin, source]) => {
            try {
                // The panel's own read: a plugin's switches are often an owner route
                // (`<ns>/v1/admin/...`), which the client refuses without `owner`.
                const res = await client?.pluginRequest(source.route, { owner: true });
                const found = source.key.split(".").reduce((v: any, k) => (v && typeof v === "object" ? v[k] : undefined), res);
                if (found && typeof found === "object") {
                    out[plugin] = Object.fromEntries(Object.entries(found).map(([k, v]) => [k, v === true || v === 1 || v === "1"]));
                }
            } catch {
                // Unknown switches hide nothing.
            }
        }),
    );
    return out;
}

/** A plugin's GET route for the top bar (search, notifications); its own errors are thrown. */
export async function feedGet<T>(route: string, params?: Record<string, string>): Promise<T> {
    const client = getWvcClient();
    if (!client) throw new Error(t("The site client is not loaded yet."));
    // Top-bar feeds are owner routes (`<ns>/v1/admin/...`): the client refuses them without `owner`.
    return (await client.pluginRequest(route, { owner: true, ...(params ? { params } : {}) })) as T;
}

/** A plugin's POST route for the top bar (marking notifications read). */
export async function feedPost<T>(route: string, data: Record<string, unknown>): Promise<T> {
    const client = getWvcClient();
    if (!client) throw new Error(t("The site client is not loaded yet."));
    return (await client.pluginRequest(route, { method: "POST", data, owner: true })) as T;
}

