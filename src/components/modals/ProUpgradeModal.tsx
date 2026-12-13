/**
 * Global "Upgrade to Tili Pro" dialog (opened via useAuth().openUpgrade()).
 * Plan choice → payer details (Grow requires full name + Israeli mobile) → Grow secure payment page.
 * Pro is granted only by the server after Grow confirms the payment.
 */
import { type FormEvent, useEffect, useId, useState } from "react";
import { Check, Crown, Loader2, Lock, ShieldCheck, X } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useAuth, type UpgradeTrigger } from "@/lib/auth/authContext";
import { PLAN_FEATURES, PRO_PRICES } from "@/lib/billing/plans";
import { startCheckout } from "@/lib/services/api";

const INTRO: Record<UpgradeTrigger, string> = {
  locked_coupon: "הקופון הזה שמור לחברי Pro. שדרגו ופתחו את כל הקודים וההטבות.",
  tuli: "עם Pro טולי מתכננת איתכם בילוי מלא, בלי מגבלת שאלות יומית.",
  benefits: "הטבות השותפים זמינות לחברי Pro.",
  menu: "כל הקופונים, ההטבות וטולי ללא הגבלה, במנוי אחד.",
  explicit: "כל הקופונים, ההטבות וטולי ללא הגבלה, במנוי אחד.",
};

export function ProUpgradeModal() {
  const { user, isPro, upgradeOpen, upgradeTrigger, closeUpgrade, openLogin, isDemoMode, demoGrantPro } = useAuth();
  const [cycle, setCycle] = useState<"monthly" | "annual">("annual");
  const [step, setStep] = useState<"plans" | "details">("plans");
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const nameId = useId();
  const phoneId = useId();

  useEffect(() => {
    if (upgradeOpen) { setStep("plans"); setError(""); setFullName((n) => n || user?.name || ""); }
  }, [upgradeOpen, user?.name]);

  const monthlyOfAnnual = (PRO_PRICES.annual / 12).toFixed(2).replace(/\.00$/, "");
  const saving = Math.round((1 - PRO_PRICES.annual / (PRO_PRICES.monthly * 12)) * 100);

  const continueToDetails = () => {
    if (!user) { closeUpgrade(); openLogin("pro"); return; }
    if (isDemoMode) { demoGrantPro(); closeUpgrade(); return; }
    setStep("details");
  };

  const pay = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    if (fullName.trim().split(/\s+/).length < 2) return setError("נא להזין שם פרטי ושם משפחה.");
    const digits = phone.replace(/\D/g, "");
    if (!/^05\d{8}$/.test(digits)) return setError("נא להזין מספר נייד תקין, למשל 0501234567.");
    setBusy(true);
    const res = await startCheckout({ product: cycle === "annual" ? "pro_annual" : "pro_monthly", fullName, phone: digits, email: user?.email });
    if (res.ok) { window.location.assign(res.data.url); return; }
    setBusy(false);
    setError(res.error);
  };

  return (
    <Dialog open={upgradeOpen} onOpenChange={(o) => !o && closeUpgrade()}>
      <DialogContent dir="rtl" className="[&>button]:left-4 [&>button]:right-auto [&>button]:!top-3.5 [&>button]:!rounded-full [&>button]:!bg-white/15 [&>button]:!p-2 [&>button]:!text-[#FDFAF4] [&>button]:!opacity-100 max-h-[92dvh] max-w-[calc(100vw-1.5rem)] overflow-y-auto rounded-[28px] border-border bg-card p-0 sm:max-w-[560px]">
        <div className="bg-gradient-to-br from-[#2D4A2F] to-[#1d311f] px-6 pb-6 pt-7 text-[#FDFAF4] sm:px-8">
          <DialogHeader className="text-right">
            <span className="mb-3 inline-flex w-fit items-center gap-1.5 rounded-full bg-[#C8963E] px-3 py-1 text-xs font-bold text-[#1A1A1A]">
              <Crown className="size-3.5" aria-hidden="true" />Tili Pro
            </span>
            <DialogTitle className="font-serif text-3xl font-bold text-[#FDFAF4]">
              {isPro ? "אתם כבר חברי Pro" : "כל ההטבות, בלי הגבלה"}
            </DialogTitle>
            <DialogDescription className="text-[#FDFAF4]/80">{INTRO[upgradeTrigger]}</DialogDescription>
          </DialogHeader>
        </div>

        {step === "plans" ? (
          <div className="space-y-5 px-6 py-6 sm:px-8">
            <div role="radiogroup" aria-label="תקופת מנוי" className="grid grid-cols-2 gap-3">
              {(["annual", "monthly"] as const).map((c) => (
                <button key={c} type="button" role="radio" aria-checked={cycle === c} onClick={() => setCycle(c)}
                  className={`relative rounded-2xl border-2 p-4 text-right transition ${cycle === c ? "border-[#C8963E] bg-[#C8963E]/8" : "border-border hover:border-[#C8963E]/50"}`}>
                  {c === "annual" && <span className="absolute -top-2.5 left-3 rounded-full bg-[#2D4A2F] px-2 py-0.5 text-[11px] font-bold text-white">חוסכים {saving}%</span>}
                  <span className="block text-sm font-semibold">{c === "annual" ? "שנתי" : "חודשי"}</span>
                  <span className="mt-1 block font-serif text-3xl font-bold">₪{c === "annual" ? PRO_PRICES.annual : PRO_PRICES.monthly}</span>
                  <span className="text-xs text-muted-foreground">{c === "annual" ? `₪${monthlyOfAnnual} לחודש, חיוב אחד לשנה` : "לחודש, אפשר לבטל בכל עת"}</span>
                </button>
              ))}
            </div>

            <table className="w-full text-sm">
              <caption className="sr-only">השוואת מסלולים</caption>
              <thead>
                <tr className="text-xs text-muted-foreground">
                  <th className="pb-2 text-right font-medium">מה כלול</th>
                  <th className="w-16 pb-2 font-medium">חינם</th>
                  <th className="w-16 pb-2 font-bold text-[#8A6420]">Pro</th>
                </tr>
              </thead>
              <tbody>
                {PLAN_FEATURES.map((f) => (
                  <tr key={f.text} className="border-t border-border/60">
                    <td className="py-2.5">{f.text}</td>
                    <td className="text-center">{f.free ? <Check className="mx-auto size-4 text-primary" aria-label="כלול" /> : <X className="mx-auto size-4 text-muted-foreground/50" aria-label="לא כלול" />}</td>
                    <td className="text-center"><Check className="mx-auto size-4 text-[#8A6420]" aria-label="כלול" /></td>
                  </tr>
                ))}
              </tbody>
            </table>

            {isPro ? (
              <button type="button" onClick={closeUpgrade} className="min-h-12 w-full rounded-full bg-primary font-semibold text-primary-foreground">מעולה, תודה</button>
            ) : (
              <button type="button" onClick={continueToDetails}
                className="flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#C8963E] font-bold text-[#1A1A1A] shadow-[0_10px_30px_rgba(200,150,62,0.35)] transition hover:brightness-105">
                <Crown className="size-5" aria-hidden="true" />
                {user ? `המשך לתשלום: ₪${cycle === "annual" ? PRO_PRICES.annual : PRO_PRICES.monthly}` : "התחברות והמשך לשדרוג"}
              </button>
            )}
            <p className="flex items-center justify-center gap-1.5 text-xs text-muted-foreground">
              <ShieldCheck className="size-4 text-primary" aria-hidden="true" />תשלום מאובטח דרך Grow · אשראי או Bit · ביטול בכל עת
            </p>
          </div>
        ) : (
          <form onSubmit={pay} className="space-y-4 px-6 py-6 sm:px-8" noValidate>
            <p className="text-sm text-muted-foreground">פרטים לחשבונית ולדף התשלום. את פרטי האשראי ממלאים רק בדף המאובטח של Grow.</p>
            <div className="space-y-1.5">
              <label htmlFor={nameId} className="text-sm font-medium">שם מלא</label>
              <input id={nameId} autoComplete="name" value={fullName} onChange={(e) => setFullName(e.target.value)}
                className="h-12 w-full rounded-xl border border-input bg-background px-4 outline-none focus-visible:ring-2 focus-visible:ring-secondary" />
            </div>
            <div className="space-y-1.5">
              <label htmlFor={phoneId} className="text-sm font-medium">טלפון נייד</label>
              <input id={phoneId} type="tel" inputMode="tel" autoComplete="tel" dir="ltr" placeholder="050-1234567" value={phone} onChange={(e) => setPhone(e.target.value)}
                className="h-12 w-full rounded-xl border border-input bg-background px-4 text-right outline-none focus-visible:ring-2 focus-visible:ring-secondary" />
            </div>
            {error && <p role="alert" className="rounded-xl bg-destructive/10 px-4 py-3 text-sm text-destructive">{error}</p>}
            <button type="submit" disabled={busy}
              className="flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#C8963E] font-bold text-[#1A1A1A] disabled:opacity-60">
              {busy ? <Loader2 className="size-5 animate-spin" aria-hidden="true" /> : <Lock className="size-4" aria-hidden="true" />}
              מעבר לתשלום מאובטח
            </button>
            <button type="button" onClick={() => setStep("plans")} className="w-full text-sm text-muted-foreground hover:text-foreground">חזרה למסלולים</button>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
