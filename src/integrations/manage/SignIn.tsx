/**
 * The only things a signed-out visitor sees at /admin: a sign-in form through
 * WVC User Management (or a link to the WordPress login when it is absent),
 * "Forgot password?", and the screens a staff member's emailed links open
 * here: set a first password, choose a new one, confirm a new email, verify.
 * No menu, no screen names, no data.
 */
import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import {
    confirmEmail,
    fetchAccountConfig,
    forgotPassword,
    resetPassword,
    setFirstPassword,
    signIn,
    verifyEmail,
} from "./client";
import type { PasswordRules } from "./client";
import { t } from "./i18n";

const INPUT =
    "mt-1 w-full rounded-[var(--radius)] border border-input bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring";
const PRIMARY =
    "w-full rounded-[var(--radius)] bg-primary px-4 py-2 text-sm font-medium text-primary-foreground disabled:opacity-50";
const LINK = "text-sm text-primary underline-offset-4 hover:underline";

/** The emailed links the panel completes (the theme sends staff links here). */
export const ACCOUNT_FLOWS = ["set_password", "reset", "confirm_email", "verify"] as const;
export type AccountFlow = (typeof ACCOUNT_FLOWS)[number];

/** The flow an address asks for, with its query args, or null. */
export function accountFlowFrom(search: string): { flow: AccountFlow; params: Record<string, string> } | null {
    const query = new URLSearchParams(search);
    const flow = query.get("wvcum_flow") as AccountFlow | null;
    if (!flow || !(ACCOUNT_FLOWS as readonly string[]).includes(flow)) return null;
    const params: Record<string, string> = {};
    query.forEach((value, key) => {
        params[key] = value;
    });
    return { flow, params };
}

function Card({ title, lead, children }: { title: string; lead?: ReactNode; children: ReactNode }) {
    return (
        <div className="flex min-h-screen items-center justify-center bg-background px-4 text-foreground">
            <div className="w-full max-w-sm rounded-[var(--radius)] border border-border bg-card p-6 text-card-foreground shadow-sm">
                <h1 className="text-xl font-semibold">{title}</h1>
                {lead ? <p className="mt-1 text-sm text-muted-foreground">{lead}</p> : null}
                {children}
            </div>
        </div>
    );
}

function Problem({ text }: { text: string }) {
    return text ? (
        <p role="alert" className="text-sm text-destructive">
            {text}
        </p>
    ) : null;
}

function Notice({ text }: { text: string }) {
    return text ? (
        <p role="status" className="mt-4 rounded-[var(--radius)] bg-muted px-3 py-2 text-sm">
            {text}
        </p>
    ) : null;
}

/** "At least 8 characters", plus mixed case and a number when the site asks. */
function rulesText(rules: PasswordRules | null): string {
    if (!rules) return "";
    return rules.require_mixed
        ? t("At least {n} characters, with upper and lower case letters and a number.", { n: rules.min_length })
        : t("At least {n} characters.", { n: rules.min_length });
}

/** A sign-in refusal in words staff can act on. */
function signInProblem(code: string | undefined, message: string | undefined): string {
    switch (code) {
        case "wvcum_account_locked":
            return t("Too many failed attempts. This account is locked for a while. Use Forgot password? or ask the site owner to unlock it.");
        case "wvcum_awaiting_approval":
            return t("Your account is waiting for the site owner's approval.");
        case "wvcum_banned":
            return t("This account cannot sign in. Ask the site owner.");
    }
    return message || t("Sign-in failed.");
}

interface SignInProps {
    userManagement: boolean;
    loginUrl: string;
    onSignedIn: () => void;
    /** A line above the form ("You are signed out.", "Your password is set."). */
    notice?: string;
    /** The email to fill in. */
    initialLogin?: string;
}

export function ManageSignIn({ userManagement, loginUrl, onSignedIn, notice = "", initialLogin = "" }: SignInProps) {
    const [mode, setMode] = useState<"signin" | "forgot" | "sent">("signin");
    const [login, setLogin] = useState(initialLogin);
    const [password, setPassword] = useState("");
    const [remember, setRemember] = useState(true);
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState("");
    const [usernames, setUsernames] = useState(false);

    useEffect(() => {
        if (userManagement) void fetchAccountConfig().then((cfg) => setUsernames(cfg.usernames));
    }, [userManagement]);

    const submit = async () => {
        if (!login || !password || busy) return;
        setBusy(true);
        setError("");
        const result = await signIn(login, password, remember);
        setBusy(false);
        if (result.ok) onSignedIn();
        else setError(signInProblem(result.code, result.message));
    };

    const askForLink = async () => {
        if (!login || busy) return;
        setBusy(true);
        setError("");
        const result = await forgotPassword(login);
        setBusy(false);
        if (result.ok || result.code !== "wvcum_rate_limited") setMode("sent");
        else setError(result.message || "");
    };

    if (!userManagement) {
        return (
            <Card title={t("Sign in")} lead={t("Sign in to manage this site.")}>
                <a href={loginUrl} className={`mt-6 block text-center ${PRIMARY}`}>
                    {t("Go to sign-in")}
                </a>
            </Card>
        );
    }

    const loginField = (
        <label className="block text-sm font-medium">
            {usernames ? t("Email or username") : t("Email")}
            <input
                className={INPUT}
                type={usernames ? "text" : "email"}
                autoComplete="username"
                value={login}
                onChange={(e) => setLogin(e.target.value)}
            />
        </label>
    );

    if (mode === "sent") {
        return (
            <Card title={t("Check your email")}>
                <Notice text={t("If that address has an account, a link to choose a new password is on its way. It works once and expires soon.")} />
                <button type="button" className={`mt-6 ${LINK}`} onClick={() => setMode("signin")}>
                    {t("Back to sign in")}
                </button>
            </Card>
        );
    }

    if (mode === "forgot") {
        return (
            <Card title={t("Forgot your password?")} lead={t("We will email you a link to choose a new one.")}>
                <div
                    className="mt-6 space-y-4"
                    onKeyDown={(e) => {
                        if (e.key === "Enter") void askForLink();
                    }}
                >
                    {loginField}
                    <Problem text={error} />
                    <button type="button" onClick={() => void askForLink()} disabled={busy || !login} className={PRIMARY}>
                        {busy ? t("Sending...") : t("Send the link")}
                    </button>
                    <button type="button" className={LINK} onClick={() => setMode("signin")}>
                        {t("Back to sign in")}
                    </button>
                </div>
            </Card>
        );
    }

    return (
        <Card title={t("Sign in")} lead={t("Sign in to manage this site.")}>
            <Notice text={notice} />
            <div
                className="mt-6 space-y-4"
                onKeyDown={(e) => {
                    if (e.key === "Enter") void submit();
                }}
            >
                {loginField}
                <label className="block text-sm font-medium">
                    {t("Password")}
                    <input
                        type="password"
                        className={INPUT}
                        autoComplete="current-password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                </label>
                <div className="flex items-center justify-between gap-2">
                    <label className="flex items-center gap-2 text-sm">
                        <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} />
                        {t("Keep me signed in")}
                    </label>
                    <button
                        type="button"
                        className={LINK}
                        onClick={() => {
                            setError("");
                            setMode("forgot");
                        }}
                    >
                        {t("Forgot password?")}
                    </button>
                </div>
                <Problem text={error} />
                <button type="button" onClick={() => void submit()} disabled={busy || !login || !password} className={PRIMARY}>
                    {busy ? t("Signing in...") : t("Sign in")}
                </button>
            </div>
        </Card>
    );
}

interface FlowProps {
    flow: AccountFlow;
    params: Record<string, string>;
    /** Done (or given up): back to the panel, with a line for the sign-in screen. */
    onDone: (notice: string) => void;
}

/** A new password, twice, against the site's rules. */
function NewPassword({
    title,
    lead,
    action,
    onSave,
    onBack,
}: {
    title: string;
    lead: string;
    action: string;
    onSave: (password: string) => Promise<{ ok: boolean; message?: string; code?: string }>;
    onBack: () => void;
}) {
    const [rules, setRules] = useState<PasswordRules | null>(null);
    const [password, setPassword] = useState("");
    const [again, setAgain] = useState("");
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState("");
    const [expired, setExpired] = useState(false);

    useEffect(() => {
        void fetchAccountConfig().then((cfg) => setRules(cfg.rules));
    }, []);

    const save = async () => {
        if (!password || busy) return;
        if (password !== again) {
            setError(t("The two passwords are not the same."));
            return;
        }
        setBusy(true);
        setError("");
        const result = await onSave(password);
        setBusy(false);
        if (result.ok) return;
        setExpired(result.code === "wvcum_link_expired");
        setError(result.message || t("Something went wrong. Try again."));
    };

    return (
        <Card title={title} lead={lead}>
            <div
                className="mt-6 space-y-4"
                onKeyDown={(e) => {
                    if (e.key === "Enter") void save();
                }}
            >
                <label className="block text-sm font-medium">
                    {t("New password")}
                    <input type="password" className={INPUT} autoComplete="new-password" value={password} onChange={(e) => setPassword(e.target.value)} />
                </label>
                <label className="block text-sm font-medium">
                    {t("New password again")}
                    <input type="password" className={INPUT} autoComplete="new-password" value={again} onChange={(e) => setAgain(e.target.value)} />
                </label>
                {rulesText(rules) ? <p className="text-xs text-muted-foreground">{rulesText(rules)}</p> : null}
                <Problem text={error} />
                <button type="button" onClick={() => void save()} disabled={busy || !password || !again} className={PRIMARY}>
                    {busy ? t("Saving...") : action}
                </button>
                <button type="button" className={LINK} onClick={onBack}>
                    {expired ? t("Ask for a new link") : t("Back to sign in")}
                </button>
            </div>
        </Card>
    );
}

/** One-click links: confirm a new email, verify an email. */
function TokenLink({ run, onDone }: { run: () => Promise<{ ok: boolean; message?: string }>; onDone: FlowProps["onDone"] }) {
    const [error, setError] = useState("");

    useEffect(() => {
        let alive = true;
        void run().then((result) => {
            if (!alive) return;
            if (result.ok) onDone(t("Your email address is confirmed."));
            else setError(result.message || t("That link has expired or was already used."));
        });
        return () => {
            alive = false;
        };
        // Runs once per link.
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    return (
        <Card title={error ? t("That link did not work") : t("Confirming...")}>
            <div className="mt-6 space-y-4">
                <Problem text={error} />
                {error ? (
                    <button type="button" className={LINK} onClick={() => onDone("")}>
                        {t("Back to sign in")}
                    </button>
                ) : null}
            </div>
        </Card>
    );
}

/** The screen an emailed link opens at /admin?wvcum_flow=... */
export function ManageAccountFlow({ flow, params, onDone }: FlowProps) {
    const back = () => onDone("");
    switch (flow) {
        case "set_password":
            return (
                <NewPassword
                    title={t("Set your password")}
                    lead={t("Choose the password you will sign in with.")}
                    action={t("Set password")}
                    onBack={back}
                    onSave={async (password) => {
                        const result = await setFirstPassword(params.token ?? "", password);
                        if (result.ok) onDone(t("Your password is set. Sign in with it."));
                        return result;
                    }}
                />
            );
        case "reset":
            return (
                <NewPassword
                    title={t("Choose a new password")}
                    lead={t("Your old password stops working, and every device is signed out.")}
                    action={t("Save new password")}
                    onBack={back}
                    onSave={async (password) => {
                        const result = await resetPassword(params.login ?? "", params.key ?? "", password);
                        if (result.ok) onDone(t("Your password is changed. Sign in with the new one."));
                        return result;
                    }}
                />
            );
        case "confirm_email":
            return <TokenLink run={() => confirmEmail(params.token ?? "")} onDone={onDone} />;
        case "verify":
            return <TokenLink run={() => verifyEmail(params.token ?? "")} onDone={onDone} />;
    }
    return null;
}

