import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { CheckCircle2, Loader2, XCircle } from "lucide-react";
import { Link } from "@/components/common/Link";
import { TiliLogo } from "@/components/common/TiliLogo";
import { useAuth } from "@/lib/auth/authContext";

/** Where Grow sends the payer back. Pro is granted by the server webhook, so we poll the profile briefly. */
export default function PaymentResultPage() {
  const { result } = useParams();
  const { user, isPro, refreshProfile } = useAuth();
  const success = result === "success";
  const [tries, setTries] = useState(0);

  useEffect(() => {
    if (!success || !user || isPro || tries >= 10) return;
    const t = window.setTimeout(() => { void refreshProfile(); setTries((n) => n + 1); }, 2500);
    return () => window.clearTimeout(t);
  }, [success, user, isPro, tries, refreshProfile]);

  const waitingForPro = success && user && !isPro && tries < 10;

  return (
    <main dir="rtl" className="flex min-h-[100dvh] items-center justify-center bg-background px-5">
      <div className="w-full max-w-md rounded-[28px] border border-border bg-card p-8 text-center shadow-[0_20px_50px_rgba(45,74,47,0.12)]">
        <div className="mb-6 flex justify-center"><TiliLogo /></div>
        {success ? (
          waitingForPro ? (
            <>
              <Loader2 className="mx-auto mb-4 size-12 animate-spin text-primary" aria-hidden="true" />
              <h1 className="font-serif text-2xl font-bold">התשלום התקבל</h1>
              <p className="mt-2 text-muted-foreground" role="status">מפעילים את המנוי, זה לוקח כמה שניות…</p>
            </>
          ) : (
            <>
              <CheckCircle2 className="mx-auto mb-4 size-14 text-primary" aria-hidden="true" />
              <h1 className="font-serif text-2xl font-bold">תודה! התשלום הושלם</h1>
              <p className="mt-2 text-muted-foreground">
                {isPro ? "Tili Pro פעיל: כל הקופונים, ההטבות וטולי פתוחים עבורכם." : "קבלה נשלחה למייל. אם המנוי לא הופעל תוך כמה דקות, פנו אלינו בטופס צור קשר."}
              </p>
            </>
          )
        ) : (
          <>
            <XCircle className="mx-auto mb-4 size-14 text-muted-foreground" aria-hidden="true" />
            <h1 className="font-serif text-2xl font-bold">התשלום בוטל</h1>
            <p className="mt-2 text-muted-foreground">לא בוצע חיוב. אפשר לנסות שוב בכל זמן.</p>
          </>
        )}
        <Link to="/" className="mt-7 inline-flex min-h-12 items-center justify-center rounded-full bg-primary px-7 font-semibold text-primary-foreground">חזרה לאתר</Link>
      </div>
    </main>
  );
}
