/**
 * Tuli chat window: streamed replies, starter questions, and in-reply action buttons.
 * Tuli writes [[פעולה:places]] etc. and we render those as buttons that drive the site.
 */
import { type FormEvent, useEffect, useRef, useState } from "react";
import { ArrowUp, Bookmark, Building2, Crown, Mail, MapPinned, Square, TicketPercent } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useAuth } from "@/lib/auth/authContext";
import { streamTuli } from "@/lib/services/api";
import { applyPlacesFilter } from "@/pages/Home/placesFilter";
import { openContact } from "@/components/modals/ContactDialog";

type Msg = { role: "user" | "assistant"; text: string };

/** Tuli's mark: a leaf-shaped speech bubble with a spark, in brand colours. */
export function TuliMark({ className = "size-7" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path d="M16 3.5c7.18 0 12.5 4.86 12.5 11.1 0 6.24-5.32 11.1-12.5 11.1-1.38 0-2.7-.18-3.93-.52L6.2 27.6a.7.7 0 0 1-1.03-.78l1.2-4.63C4.6 20.25 3.5 17.55 3.5 14.6 3.5 8.36 8.82 3.5 16 3.5Z" fill="currentColor" />
      <path d="M16.6 8.6c.27 2.62 1.66 4.01 4.28 4.28a.32.32 0 0 1 0 .64c-2.62.27-4.01 1.66-4.28 4.28a.32.32 0 0 1-.64 0c-.27-2.62-1.66-4.01-4.28-4.28a.32.32 0 0 1 0-.64c2.62-.27 4.01-1.66 4.28-4.28a.32.32 0 0 1 .64 0Z" fill="#EBC98A" />
      <circle cx="22.2" cy="18.6" r="1.25" fill="#EBC98A" opacity=".8" />
    </svg>
  );
}

const STARTERS = [
  "איך מקבלים קופון?",
  "מה ההבדל בין חינם ל-Pro?",
  "רעיון לבילוי משפחתי באשדוד",
  "איך מצרפים את העסק שלי?",
];

const ACTIONS: Record<string, { label: string; icon: typeof MapPinned }> = {
  places: { label: "לספריית המקומות", icon: MapPinned },
  coupons: { label: "לקופונים", icon: TicketPercent },
  pro: { label: "שדרוג ל-Pro", icon: Crown },
  business: { label: "הצטרפות עסקים", icon: Building2 },
  contact: { label: "צור קשר", icon: Mail },
  saved: { label: "השמורים שלי", icon: Bookmark },
};

const ACTION_RE = /\[\[פעולה:([a-z]+)\]\]/g;

export function TuliChat({ open, onOpenChange }: { open: boolean; onOpenChange: (o: boolean) => void }) {
  const { user, isPro, openLogin, openUpgrade } = useAuth();
  const navigate = useNavigate();
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [streaming, setStreaming] = useState(false);
  const [error, setError] = useState<{ text: string; code?: string } | null>(null);
  const [remaining, setRemaining] = useState<number | null>(null);
  const abortRef = useRef<AbortController | null>(null);
  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => { endRef.current?.scrollIntoView({ block: "end" }); }, [messages, streaming]);
  useEffect(() => () => abortRef.current?.abort(), []);

  const runAction = (key: string) => {
    onOpenChange(false);
    if (key === "places") applyPlacesFilter({});
    else if (key === "coupons") document.getElementById("קופונים-חמים")?.scrollIntoView({ behavior: "smooth" });
    else if (key === "pro") openUpgrade("tuli");
    else if (key === "business") document.getElementById("הצטרפות-עסקים")?.scrollIntoView({ behavior: "smooth" });
    else if (key === "contact") openContact("support");
    else if (key === "saved") navigate("/saved");
  };

  const send = async (text: string) => {
    const q = text.trim();
    if (!q || streaming) return;
    if (!user) { onOpenChange(false); openLogin("tuli"); return; }
    const history: Msg[] = [...messages, { role: "user", text: q }];
    setMessages([...history, { role: "assistant", text: "" }]);
    setInput("");
    setError(null);
    setStreaming(true);
    const ctrl = new AbortController();
    abortRef.current = ctrl;
    const res = await streamTuli(history.slice(-14), (chunk) => {
      setMessages((cur) => {
        const next = cur.slice();
        next[next.length - 1] = { role: "assistant", text: next[next.length - 1].text + chunk };
        return next;
      });
    }, ctrl.signal).catch(() => ({ ok: false as const, error: "השיחה נקטעה." }));
    setStreaming(false);
    abortRef.current = null;
    if (res.ok) { if (typeof res.remaining === "number") setRemaining(res.remaining); }
    else {
      setMessages((cur) => (cur[cur.length - 1]?.text ? cur : cur.slice(0, -1)));
      setError({ text: res.error, code: "code" in res ? res.code : undefined });
    }
    inputRef.current?.focus();
  };

  const submit = (e: FormEvent) => { e.preventDefault(); void send(input); };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent dir="rtl"
        className="[&>button]:left-4 [&>button]:right-auto [&>button]:!top-3.5 [&>button]:!rounded-full [&>button]:!bg-white/15 [&>button]:!p-2 [&>button]:!text-[#FDFAF4] [&>button]:!opacity-100 !bottom-3 !left-3 !right-3 !top-auto !max-w-none !translate-x-0 !translate-y-0 flex h-[min(40rem,calc(100dvh-1.5rem))] flex-col gap-0 overflow-hidden rounded-[28px] border-border bg-card p-0 shadow-[0_20px_50px_rgba(45,74,47,0.3)] sm:!bottom-6 sm:!left-6 sm:!right-auto sm:!w-[420px]">
        <DialogHeader className="bg-gradient-to-br from-[#2D4A2F] to-[#1d311f] px-5 py-4 text-right">
          <div className="flex items-center gap-3">
            <span className="flex size-11 items-center justify-center rounded-2xl bg-white/10 text-[#FDFAF4]"><TuliMark className="size-7" /></span>
            <div className="min-w-0">
              <DialogTitle className="flex items-center gap-2 text-lg font-bold text-[#FDFAF4]">
                טולי {isPro && <span className="rounded-full bg-[#C8963E] px-1.5 py-0.5 text-[10px] font-extrabold text-[#1A1A1A]">PRO</span>}
              </DialogTitle>
              <DialogDescription className="text-xs text-[#FDFAF4]/75">
                {isPro ? "תכנון בילויים ועזרה באתר" : "עזרה בשימוש באתר"} · עונה בדרך כלל תוך שניות
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <div className="min-h-0 flex-1 space-y-3 overflow-y-auto bg-[#FDFAF4] px-4 py-4 dark:bg-background" aria-live="polite" aria-busy={streaming}>
          <div className="max-w-[88%] rounded-2xl rounded-tr-md bg-white px-4 py-3 text-[15px] leading-relaxed shadow-[0_2px_4px_rgba(45,74,47,0.08)] dark:bg-muted">
            שלום! אני טולי. אפשר לשאול אותי איך משתמשים באתר, על קופונים ומסלולים{isPro ? ", או לתכנן יחד יום כיף כשר באזור" : ""}.
          </div>
          {messages.length === 0 && (
            <div className="flex flex-wrap gap-2 pt-1">
              {STARTERS.map((s) => (
                <button key={s} type="button" onClick={() => void send(s)}
                  className="min-h-9 rounded-full border border-[#2D4A2F]/20 bg-white px-3.5 text-sm text-[#2D4A2F] transition hover:border-[#2D4A2F] dark:bg-card dark:text-foreground">{s}</button>
              ))}
            </div>
          )}
          {messages.map((m, idx) => {
            const actions = m.role === "assistant" ? [...m.text.matchAll(ACTION_RE)].map((x) => x[1]).filter((k) => k in ACTIONS) : [];
            const clean = m.text.replace(ACTION_RE, "").trim();
            const last = idx === messages.length - 1;
            return (
              <div key={idx} className={m.role === "user" ? "flex justify-end" : ""}>
                <div className={m.role === "user"
                  ? "max-w-[85%] whitespace-pre-wrap rounded-2xl rounded-tl-md bg-[#2D4A2F] px-4 py-2.5 text-[15px] leading-relaxed text-[#FDFAF4]"
                  : "max-w-[88%] whitespace-pre-wrap rounded-2xl rounded-tr-md bg-white px-4 py-3 text-[15px] leading-relaxed shadow-[0_2px_4px_rgba(45,74,47,0.08)] dark:bg-muted"}>
                  {clean || (streaming && last ? <span className="inline-flex gap-1 py-1" aria-label="טולי כותבת"><Dot d="0ms" /><Dot d="150ms" /><Dot d="300ms" /></span> : null)}
                </div>
                {actions.length > 0 && !(streaming && last) && (
                  <div className="mt-2 flex flex-wrap gap-2">
                    {[...new Set(actions)].slice(0, 2).map((k) => {
                      const A = ACTIONS[k];
                      return (
                        <button key={k} type="button" onClick={() => runAction(k)}
                          className="inline-flex min-h-9 items-center gap-1.5 rounded-full bg-[#C8963E]/15 px-3.5 text-sm font-semibold text-[#6d4f19] transition hover:bg-[#C8963E]/30 dark:text-[#EBC98A]">
                          <A.icon className="size-4" aria-hidden="true" />{A.label}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
          {error && (
            <div role="alert" className="rounded-2xl border border-destructive/20 bg-destructive/10 p-3 text-sm text-destructive">
              {error.text}
              {error.code === "pro_required" && (
                <button type="button" onClick={() => { onOpenChange(false); openUpgrade("tuli"); }} className="mr-2 font-bold underline">שדרוג ל-Pro</button>
              )}
              {error.code === "login_required" && (
                <button type="button" onClick={() => { onOpenChange(false); openLogin("tuli"); }} className="mr-2 font-bold underline">התחברות</button>
              )}
            </div>
          )}
          <div ref={endRef} />
        </div>

        <form onSubmit={submit} className="border-t border-border bg-card p-3">
          <div className="flex items-end gap-2 rounded-3xl border border-input bg-background p-1.5 pr-4 focus-within:ring-2 focus-within:ring-secondary">
            <textarea ref={inputRef} rows={1} value={input} maxLength={1500} aria-label="הודעה לטולי"
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); void send(input); } }}
              placeholder={user ? "שאלו את טולי…" : "התחברו כדי לשאול את טולי"}
              className="max-h-28 min-h-10 flex-1 resize-none bg-transparent py-2 text-[15px] outline-none" />
            {streaming ? (
              <button type="button" onClick={() => abortRef.current?.abort()} aria-label="עצירת התשובה"
                className="flex size-10 shrink-0 items-center justify-center rounded-full bg-muted text-foreground"><Square className="size-3.5 fill-current" /></button>
            ) : (
              <button type="submit" disabled={!input.trim()} aria-label="שליחה"
                className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#2D4A2F] text-white transition disabled:opacity-40"><ArrowUp className="size-5" /></button>
            )}
          </div>
          <p className="mt-2 text-center text-[11px] text-muted-foreground">
            {!isPro && remaining !== null ? `נותרו ${remaining} שאלות היום · ` : ""}טולי עלולה לטעות, כדאי לוודא פרטים מול העסק.
          </p>
        </form>
      </DialogContent>
    </Dialog>
  );
}

function Dot({ d }: { d: string }) {
  return <span className="size-1.5 animate-bounce rounded-full bg-[#2D4A2F]/50" style={{ animationDelay: d }} />;
}
