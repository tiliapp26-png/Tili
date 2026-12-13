/**
 * Site-wide contact form. Open from anywhere with openContact(topic?).
 * Every submission is stored and emailed to the owner with the topic in the subject.
 */
import { type FormEvent, useEffect, useId, useState } from "react";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useAuth } from "@/lib/auth/authContext";
import { CONTACT_TOPICS, type FormTopic, submitForm } from "@/lib/services/api";

const EVENT = "tili:contact";
export function openContact(topic: FormTopic = "contact", subject = "") {
  window.dispatchEvent(new CustomEvent(EVENT, { detail: { topic, subject } }));
}

export function ContactForm({ initialTopic = "feedback", initialSubject = "", onDone, compact = false }: {
  initialTopic?: FormTopic; initialSubject?: string; onDone?: () => void; compact?: boolean;
}) {
  const { user } = useAuth();
  const [topic, setTopic] = useState<FormTopic>(initialTopic);
  const [name, setName] = useState(user?.name ?? "");
  const [email, setEmail] = useState(user?.email ?? "");
  const [message, setMessage] = useState(initialSubject ? `${initialSubject}\n` : "");
  const [hp, setHp] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState("");
  const ids = { topic: useId(), name: useId(), email: useId(), msg: useId() };

  useEffect(() => { setTopic(initialTopic); }, [initialTopic]);
  useEffect(() => { if (user) { setName((n) => n || user.name || ""); setEmail((e) => e || user.email); } }, [user]);

  const send = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    if (message.trim().length < 5) return setError("כתבו כמה מילים על הפנייה.");
    if (!user && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return setError("נא להזין אימייל תקין כדי שנוכל לחזור אליכם.");
    setState("sending");
    const label = CONTACT_TOPICS.find((t) => t.value === topic)?.label ?? "";
    const res = await submitForm({ topic, name, email, subject: `${label}${initialSubject ? ` · ${initialSubject}` : ""}`, message, website_hp: hp });
    if (res.ok) { setState("sent"); setMessage(""); return; }
    setState("idle");
    setError(res.error);
  };

  if (state === "sent") {
    return (
      <div className="py-6 text-center" role="status">
        <CheckCircle2 className="mx-auto mb-3 size-12 text-primary" aria-hidden="true" />
        <p className="font-serif text-xl font-bold">הפנייה נשלחה, תודה!</p>
        <p className="mt-1 text-sm text-muted-foreground">נחזור אליכם במייל בהקדם.</p>
        <button type="button" onClick={() => { setState("idle"); onDone?.(); }} className="mt-5 min-h-11 rounded-full border border-border px-6 text-sm font-semibold hover:bg-muted">
          {onDone ? "סגירה" : "פנייה נוספת"}
        </button>
      </div>
    );
  }

  const field = "w-full rounded-xl border border-input bg-background px-4 text-[15px] outline-none focus-visible:ring-2 focus-visible:ring-secondary";
  return (
    <form onSubmit={send} className="space-y-3.5" noValidate>
      <div className="space-y-1.5">
        <label htmlFor={ids.topic} className="text-sm font-medium">נושא הפנייה</label>
        <select id={ids.topic} value={topic} onChange={(e) => setTopic(e.target.value as FormTopic)} className={`${field} h-12`}>
          {CONTACT_TOPICS.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
        </select>
      </div>
      {!compact && (
        <div className="grid gap-3.5 sm:grid-cols-2">
          <div className="space-y-1.5">
            <label htmlFor={ids.name} className="text-sm font-medium">שם <span className="text-muted-foreground">(רשות)</span></label>
            <input id={ids.name} autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} className={`${field} h-12`} />
          </div>
          <div className="space-y-1.5">
            <label htmlFor={ids.email} className="text-sm font-medium">אימייל לחזרה</label>
            <input id={ids.email} type="email" dir="ltr" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} className={`${field} h-12 text-right`} />
          </div>
        </div>
      )}
      {compact && !user && (
        <div className="space-y-1.5">
          <label htmlFor={ids.email} className="text-sm font-medium">אימייל לחזרה</label>
          <input id={ids.email} type="email" dir="ltr" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} className={`${field} h-11 text-right`} />
        </div>
      )}
      <div className="space-y-1.5">
        <label htmlFor={ids.msg} className="text-sm font-medium">ההודעה</label>
        <textarea id={ids.msg} rows={compact ? 3 : 5} value={message} onChange={(e) => setMessage(e.target.value)} maxLength={5000}
          placeholder="ספרו לנו במה מדובר…" className={`${field} resize-y py-3 leading-relaxed`} />
      </div>
      <input type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" value={hp} onChange={(e) => setHp(e.target.value)} className="hidden" name="website" />
      {error && <p role="alert" className="rounded-xl bg-destructive/10 px-4 py-2.5 text-sm text-destructive">{error}</p>}
      <button type="submit" disabled={state === "sending"}
        className="flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-primary font-semibold text-primary-foreground transition hover:bg-primary/90 disabled:opacity-60">
        {state === "sending" ? <Loader2 className="size-4 animate-spin" aria-hidden="true" /> : <Send className="size-4 -scale-x-100" aria-hidden="true" />}
        שליחה
      </button>
    </form>
  );
}

export function ContactDialog() {
  const [open, setOpen] = useState(false);
  const [topic, setTopic] = useState<FormTopic>("contact");
  const [subject, setSubject] = useState("");
  useEffect(() => {
    const onOpen = (e: Event) => {
      const d = (e as CustomEvent<{ topic: FormTopic; subject: string }>).detail;
      setTopic(d.topic); setSubject(d.subject); setOpen(true);
    };
    window.addEventListener(EVENT, onOpen);
    return () => window.removeEventListener(EVENT, onOpen);
  }, []);
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent dir="rtl" className="[&>button]:left-4 [&>button]:right-auto max-h-[92dvh] max-w-[calc(100vw-1.5rem)] overflow-y-auto rounded-[28px] border-border bg-card p-6 sm:max-w-lg sm:p-8">
        <DialogHeader className="text-right">
          <DialogTitle className="font-serif text-2xl font-bold">צור קשר</DialogTitle>
          <DialogDescription>משוב, תקלה, הצעת מקום או שאלה, אנחנו קוראים הכל.</DialogDescription>
        </DialogHeader>
        <ContactForm key={`${topic}-${subject}-${open}`} initialTopic={topic} initialSubject={subject} onDone={() => setOpen(false)} />
      </DialogContent>
    </Dialog>
  );
}
