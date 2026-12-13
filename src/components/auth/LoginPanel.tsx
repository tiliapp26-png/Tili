/**
 * Sign-in panel shared by the login dialog and the /login page.
 * One path for new and returning users (Google or email magic link) — there is no
 * separate "sign up": the first sign-in creates the account. Copy adapts to why the user is here.
 */
import { type FormEvent, useEffect, useId, useState } from "react";
import { ArrowRight, Bookmark, Loader2, Mail, MailCheck, Sparkles, TicketPercent } from "lucide-react";
import { Link } from "@/components/common/Link";
import { TiliLogo } from "@/components/common/TiliLogo";
import { type LoginReason, useAuth } from "@/lib/auth/authContext";

const HEADLINES: Record<LoginReason, { title: string; sub: string }> = {
  save: { title: "שומרים את המקום בשבילכם", sub: "התחברו כדי לשמור מקומות וקופונים ולמצוא אותם מכל מכשיר." },
  coupon: { title: "הקופון מחכה לכם", sub: "התחברו כדי לפתוח קודי הנחה ולממש אותם בעסק." },
  tuli: { title: "טולי כאן כדי לעזור", sub: "התחברו כדי לשאול את טולי על האתר ועל בילויים באזור." },
  pro: { title: "עוד רגע ב-Tili Pro", sub: "התחברו כדי להמשיך לשדרוג." },
  account: { title: "ברוכים הבאים ל-Tili", sub: "התחברו כדי לראות את החשבון והשמורים שלכם." },
  general: { title: "ברוכים הבאים ל-Tili", sub: "בילוי כשר ואיכותי לכל המשפחה בבית שמש, אשדוד ורחובות." },
};

export function GoogleMark({ className = "size-5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" aria-hidden="true">
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
      <path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z" />
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C36.9 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
    </svg>
  );
}

export function LoginPanel({ reason = "general", compact = false }: { reason?: LoginReason; compact?: boolean }) {
  const { signInWithGoogle, signInWithEmail, error, isDemoMode } = useAuth();
  const [busy, setBusy] = useState<"google" | "email" | null>(null);
  const [showEmail, setShowEmail] = useState(false);
  const [email, setEmail] = useState("");
  const [sentTo, setSentTo] = useState<string | null>(null);
  const [message, setMessage] = useState<{ ok: boolean; text: string } | null>(null);
  const [cooldown, setCooldown] = useState(0);
  const emailId = useId();
  const head = HEADLINES[reason];

  useEffect(() => {
    if (cooldown <= 0) return;
    const t = window.setTimeout(() => setCooldown((c) => c - 1), 1000);
    return () => window.clearTimeout(t);
  }, [cooldown]);

  const google = async () => {
    setBusy("google");
    setMessage(null);
    await signInWithGoogle(); // navigates away on success
    setBusy(null);
  };

  const sendLink = async (e?: FormEvent) => {
    e?.preventDefault();
    if (cooldown > 0) return;
    setBusy("email");
    const res = await signInWithEmail(email);
    setBusy(null);
    setMessage({ ok: res.ok, text: res.message });
    if (res.ok) {
      setSentTo(email.trim().toLowerCase());
      setCooldown(45);
    }
  };

  if (sentTo) {
    return (
      <div className="text-center" dir="rtl">
        <span className="mx-auto mb-4 flex size-14 items-center justify-center rounded-full bg-primary/10 text-primary">
          <MailCheck className="size-7" aria-hidden="true" />
        </span>
        <h2 className="font-serif text-2xl font-bold">בדקו את תיבת המייל</h2>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          שלחנו קישור כניסה אל <span dir="ltr" className="font-semibold text-foreground">{sentTo}</span>.
          <br />הקישור תקף לשעה. לא מוצאים? בדקו בתיקיית הספאם.
        </p>
        <div className="mt-6 flex flex-col gap-2">
          <button type="button" onClick={() => void sendLink()} disabled={cooldown > 0 || busy !== null}
            className="min-h-11 rounded-full border border-border px-5 text-sm font-semibold hover:bg-muted disabled:opacity-50">
            {cooldown > 0 ? `שליחה חוזרת בעוד ${cooldown} שניות` : "שליחת הקישור שוב"}
          </button>
          <button type="button" onClick={() => { setSentTo(null); setMessage(null); }}
            className="min-h-11 rounded-full px-5 text-sm text-muted-foreground hover:text-foreground">
            שינוי כתובת המייל
          </button>
        </div>
      </div>
    );
  }

  return (
    <div dir="rtl">
      {!compact && (
        <div className="mb-6 flex justify-center">
          <TiliLogo iconClassName="size-12" textClassName="font-serif text-3xl font-bold text-foreground" />
        </div>
      )}
      <h2 className="text-center font-serif text-2xl font-bold leading-tight sm:text-3xl">{head.title}</h2>
      <p className="mx-auto mt-2 max-w-xs text-center text-sm leading-relaxed text-muted-foreground">{head.sub}</p>

      <div className="mt-7 space-y-3">
        <button type="button" onClick={() => void google()} disabled={busy !== null}
          className="flex min-h-12 w-full items-center justify-center gap-3 rounded-full border border-[#dadce0] bg-white px-6 text-[15px] font-semibold text-[#1f1f1f] shadow-[0_1px_2px_rgba(45,74,47,0.08)] transition hover:bg-[#f8faf8] hover:shadow-[0_4px_14px_rgba(45,74,47,0.12)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary disabled:opacity-60">
          {busy === "google" ? <Loader2 className="size-5 animate-spin" aria-hidden="true" /> : <GoogleMark />}
          <span>{busy === "google" ? "מעבירים ל-Google…" : "המשך עם Google"}</span>
        </button>

        <div className="flex items-center gap-3 py-1 text-xs text-muted-foreground">
          <span className="h-px flex-1 bg-border" />או<span className="h-px flex-1 bg-border" />
        </div>

        {showEmail ? (
          <form onSubmit={sendLink} className="space-y-2" noValidate>
            <label htmlFor={emailId} className="block text-sm font-medium">כתובת אימייל</label>
            <input id={emailId} type="email" inputMode="email" autoComplete="email" dir="ltr" required autoFocus
              value={email} onChange={(e) => setEmail(e.target.value)} placeholder="name@example.com"
              aria-invalid={message ? !message.ok : undefined}
              className="h-12 w-full rounded-full border border-input bg-background px-5 text-right text-base outline-none focus-visible:ring-2 focus-visible:ring-secondary" />
            <button type="submit" disabled={busy !== null || !email.trim()}
              className="flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-primary px-6 font-semibold text-primary-foreground transition hover:bg-primary/90 disabled:opacity-60">
              {busy === "email" ? <Loader2 className="size-5 animate-spin" aria-hidden="true" /> : <Mail className="size-5" aria-hidden="true" />}
              שליחת קישור כניסה
            </button>
            <p className="text-center text-xs text-muted-foreground">בלי סיסמה: נשלח אליכם קישור שמכניס אתכם בלחיצה.</p>
          </form>
        ) : (
          <button type="button" onClick={() => setShowEmail(true)}
            className="flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-border bg-transparent px-6 font-semibold text-foreground transition hover:bg-muted">
            <Mail className="size-5 text-primary" aria-hidden="true" />
            המשך עם אימייל
          </button>
        )}

        {(message && !message.ok) || error ? (
          <p role="alert" className="rounded-2xl border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive">
            {message && !message.ok ? message.text : error}
          </p>
        ) : null}
        {isDemoMode && (
          <p className="rounded-2xl bg-muted px-4 py-3 text-xs text-muted-foreground">
            מצב תצוגה מקדימה: Supabase לא מחובר, ההתחברות מדומה.
          </p>
        )}
      </div>

      {!compact && (
        <ul className="mt-7 grid gap-2.5 text-sm text-muted-foreground" aria-label="מה מקבלים עם חשבון">
          <li className="flex items-center gap-2.5"><Bookmark className="size-4 shrink-0 text-primary" aria-hidden="true" />שמירת מקומות וקופונים בכל המכשירים</li>
          <li className="flex items-center gap-2.5"><TicketPercent className="size-4 shrink-0 text-primary" aria-hidden="true" />קופונים והטבות לחברי הקהילה</li>
          <li className="flex items-center gap-2.5"><Sparkles className="size-4 shrink-0 text-primary" aria-hidden="true" />טולי, העוזרת החכמה שלנו</li>
        </ul>
      )}

      <p className="mt-6 text-center text-xs leading-relaxed text-muted-foreground">
        פעם ראשונה כאן? החשבון נפתח אוטומטית.
        <br />בהמשך אתם מסכימים ל<Link to="/terms" className="underline underline-offset-2 hover:text-primary">תנאי השימוש</Link> ול<Link to="/privacy" className="underline underline-offset-2 hover:text-primary">מדיניות הפרטיות</Link>.
      </p>
      {compact ? null : (
        <p className="mt-4 text-center">
          <Link to="/" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-primary">
            <ArrowRight className="size-4" aria-hidden="true" />חזרה לאתר
          </Link>
        </p>
      )}
    </div>
  );
}
