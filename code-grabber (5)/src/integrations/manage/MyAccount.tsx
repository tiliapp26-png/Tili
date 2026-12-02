/**
 * "My account" in the account menu: the signed-in person's own name,
 * password, email and signed-in devices, through WVC User Management's
 * public routes (/me...). The same for every staff member on every site, so it
 * lives in the frame, not in a plugin's pages; staff never need WP admin or
 * the customer account page for it.
 */
import { useCallback, useEffect, useState } from "react";
import type { ReactNode } from "react";
import { toast } from "sonner";
import {
    cancelEmailChange,
    changeEmail,
    changePassword,
    endDevices,
    fetchAccountConfig,
    fetchDevices,
    fetchMe,
    updateProfile,
} from "./client";
import type { AccountResult, DeviceSession, PasswordRules } from "./client";
import { t } from "./i18n";
import { Button, Field, Input } from "./kit/controls";
import { Drawer } from "./kit/overlays";

function Section({ title, children }: { title: string; children: ReactNode }) {
    return (
        <section className="space-y-3 border-b border-border pb-5 last:border-b-0">
            <h3 className="text-sm font-semibold">{title}</h3>
            {children}
        </section>
    );
}

function fieldError(result: AccountResult | null, field: string): string | null {
    if (!result || result.ok) return null;
    return result.errors && result.errors[field] ? result.message || t("Check this field.") : null;
}

function generalError(result: AccountResult | null, fields: string[]): string {
    if (!result || result.ok) return "";
    const onField = result.errors && fields.some((f) => result.errors![f]);
    return onField ? "" : result.message || t("Something went wrong. Try again.");
}

function Profile({ me, onSaved }: { me: any; onSaved: (me: any) => void }) {
    const [first, setFirst] = useState<string>(me?.first_name ?? "");
    const [last, setLast] = useState<string>(me?.last_name ?? "");
    const [busy, setBusy] = useState(false);
    const [result, setResult] = useState<AccountResult | null>(null);
    const changed = first !== (me?.first_name ?? "") || last !== (me?.last_name ?? "");

    const save = async () => {
        setBusy(true);
        const res = await updateProfile({ first_name: first, last_name: last });
        setBusy(false);
        setResult(res);
        if (res.ok) {
            toast.success(t("Saved"));
            if (res.data?.user) onSaved(res.data.user);
        }
    };

    return (
        <Section title={t("Your name")}>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <Field label={t("First name")} error={fieldError(result, "first_name")}>
                    <Input value={first} onChange={(e) => setFirst(e.target.value)} autoComplete="given-name" />
                </Field>
                <Field label={t("Last name")} error={fieldError(result, "last_name")}>
                    <Input value={last} onChange={(e) => setLast(e.target.value)} autoComplete="family-name" />
                </Field>
            </div>
            {generalError(result, ["first_name", "last_name"]) ? (
                <p role="alert" className="text-xs text-destructive">
                    {generalError(result, ["first_name", "last_name"])}
                </p>
            ) : null}
            <Button variant="primary" size="sm" busy={busy} disabled={!changed} onClick={() => void save()}>
                {t("Save name")}
            </Button>
        </Section>
    );
}

function Password({ hasPassword, rules }: { hasPassword: boolean; rules: PasswordRules | null }) {
    const [current, setCurrent] = useState("");
    const [next, setNext] = useState("");
    const [again, setAgain] = useState("");
    const [busy, setBusy] = useState(false);
    const [result, setResult] = useState<AccountResult | null>(null);
    const [mismatch, setMismatch] = useState(false);

    const save = async () => {
        if (next !== again) {
            setMismatch(true);
            return;
        }
        setMismatch(false);
        setBusy(true);
        const res = await changePassword(current, next);
        setBusy(false);
        setResult(res);
        if (res.ok) {
            setCurrent("");
            setNext("");
            setAgain("");
            toast.success(t("Password changed. Your other devices are signed out."));
        }
    };

    const help = rules
        ? rules.require_mixed
            ? t("At least {n} characters, with upper and lower case letters and a number.", { n: rules.min_length })
            : t("At least {n} characters.", { n: rules.min_length })
        : undefined;

    return (
        <Section title={t("Password")}>
            {hasPassword ? (
                <Field label={t("Current password")} error={fieldError(result, "current_password")}>
                    <Input type="password" value={current} onChange={(e) => setCurrent(e.target.value)} autoComplete="current-password" />
                </Field>
            ) : null}
            <Field label={t("New password")} help={help} error={fieldError(result, "password") ?? fieldError(result, "new_password")}>
                <Input type="password" value={next} onChange={(e) => setNext(e.target.value)} autoComplete="new-password" />
            </Field>
            <Field label={t("New password again")} error={mismatch ? t("The two passwords are not the same.") : null}>
                <Input type="password" value={again} onChange={(e) => setAgain(e.target.value)} autoComplete="new-password" />
            </Field>
            {generalError(result, ["current_password", "password", "new_password"]) ? (
                <p role="alert" className="text-xs text-destructive">
                    {generalError(result, ["current_password", "password", "new_password"])}
                </p>
            ) : null}
            <Button variant="primary" size="sm" busy={busy} disabled={!next || !again || (hasPassword && !current)} onClick={() => void save()}>
                {t("Change password")}
            </Button>
        </Section>
    );
}

function Email({ me, hasPassword, onChanged }: { me: any; hasPassword: boolean; onChanged: (me: any) => void }) {
    const [email, setEmail] = useState("");
    const [current, setCurrent] = useState("");
    const [busy, setBusy] = useState(false);
    const [result, setResult] = useState<AccountResult | null>(null);
    const pending: string = me?.pending_email ?? "";

    const save = async () => {
        setBusy(true);
        const res = await changeEmail(email, current);
        setBusy(false);
        setResult(res);
        if (res.ok) {
            setEmail("");
            setCurrent("");
            if (res.data?.user) onChanged(res.data.user);
            toast.success(res.data?.immediate ? t("Email changed.") : t("Check your new address for a link to confirm it."));
        }
    };

    const cancel = async () => {
        setBusy(true);
        const res = await cancelEmailChange();
        setBusy(false);
        if (res.ok && res.data?.user) onChanged(res.data.user);
    };

    return (
        <Section title={t("Email")}>
            <p className="text-sm">
                {t("You sign in with {email}.", { email: me?.email ?? "" })}
            </p>
            {pending ? (
                <div className="flex flex-wrap items-center gap-2 rounded-md bg-muted px-3 py-2 text-sm">
                    <span className="min-w-0 flex-1">{t("Waiting for you to confirm {email} from the link we sent there.", { email: pending })}</span>
                    <Button size="sm" variant="ghost" busy={busy} onClick={() => void cancel()}>
                        {t("Cancel the change")}
                    </Button>
                </div>
            ) : null}
            <Field label={t("New email")} error={fieldError(result, "email")}>
                <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" />
            </Field>
            {hasPassword ? (
                <Field label={t("Current password")} error={fieldError(result, "current_password")}>
                    <Input type="password" value={current} onChange={(e) => setCurrent(e.target.value)} autoComplete="current-password" />
                </Field>
            ) : null}
            {generalError(result, ["email", "current_password"]) ? (
                <p role="alert" className="text-xs text-destructive">
                    {generalError(result, ["email", "current_password"])}
                </p>
            ) : null}
            <Button variant="primary" size="sm" busy={busy} disabled={!email || (hasPassword && !current)} onClick={() => void save()}>
                {t("Change email")}
            </Button>
        </Section>
    );
}

function Devices({ onSignedOut }: { onSignedOut: () => void }) {
    const [devices, setDevices] = useState<DeviceSession[] | null>(null);
    const [busy, setBusy] = useState("");

    useEffect(() => {
        void fetchDevices().then(setDevices);
    }, []);

    const end = async (body: { id?: string; all?: boolean }, key: string) => {
        setBusy(key);
        const res = await endDevices(body);
        setBusy("");
        if (!res.ok) {
            toast.error(res.message || t("Something went wrong. Try again."));
            return;
        }
        if (res.data?.signed_out) {
            onSignedOut();
            return;
        }
        setDevices(Array.isArray(res.data?.sessions) ? res.data.sessions : []);
    };

    const others = (devices ?? []).filter((d) => !d.current).length;

    return (
        <Section title={t("Signed-in devices")}>
            {devices === null ? (
                <p className="text-sm text-muted-foreground">{t("Loading...")}</p>
            ) : (
                <ul className="space-y-2">
                    {devices.map((d) => (
                        <li key={d.id} className="flex items-center justify-between gap-2 text-sm">
                            <span className="min-w-0 truncate">
                                {d.device || t("Unknown device")}
                                {d.current ? <span className="ml-2 text-xs text-muted-foreground">{t("This device")}</span> : null}
                                {d.last_seen ? (
                                    <span className="block text-xs text-muted-foreground">
                                        {t("Last seen {when}", { when: new Date(d.last_seen).toLocaleString() })}
                                    </span>
                                ) : null}
                            </span>
                            {d.current ? null : (
                                <Button size="sm" variant="ghost" busy={busy === d.id} onClick={() => void end({ id: d.id }, d.id)}>
                                    {t("Sign out")}
                                </Button>
                            )}
                        </li>
                    ))}
                </ul>
            )}
            {others > 0 ? (
                <Button size="sm" variant="secondary" busy={busy === "all"} onClick={() => void end({ all: true }, "all")}>
                    {t("Sign out everywhere else")}
                </Button>
            ) : null}
        </Section>
    );
}

/** The drawer; `onSignedOut` runs when this device was signed out from here. */
export function MyAccount({
    open,
    onOpenChange,
    onSignedOut,
}: {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onSignedOut: () => void;
}) {
    const [me, setMe] = useState<any | null>(null);
    const [rules, setRules] = useState<PasswordRules | null>(null);
    const [failed, setFailed] = useState(false);

    const read = useCallback(async () => {
        setFailed(false);
        const [found, cfg] = await Promise.all([fetchMe(), fetchAccountConfig()]);
        setRules(cfg.rules);
        if (found) setMe(found);
        else setFailed(true);
    }, []);

    useEffect(() => {
        if (open) void read();
    }, [open, read]);

    const hasPassword = me?.has_password !== false;

    return (
        <Drawer open={open} onOpenChange={onOpenChange} title={t("My account")} description={me?.email}>
            {failed ? (
                <p role="alert" className="text-sm text-destructive">
                    {t("Your account could not be loaded.")}{" "}
                    <button type="button" className="underline" onClick={() => void read()}>
                        {t("Try again")}
                    </button>
                </p>
            ) : !me ? (
                <p className="text-sm text-muted-foreground">{t("Loading...")}</p>
            ) : (
                <div className="space-y-5">
                    <Profile me={me} onSaved={setMe} />
                    <Password hasPassword={hasPassword} rules={rules} />
                    <Email me={me} hasPassword={hasPassword} onChanged={setMe} />
                    <Devices onSignedOut={onSignedOut} />
                </div>
            )}
        </Drawer>
    );
}

