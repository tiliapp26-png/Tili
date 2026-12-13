import { useNavigate } from "react-router-dom";
import { ArrowLeft, Bookmark, LogOut, Sparkles, UserRound } from "lucide-react";
import { useAuth } from "@/lib/auth/authContext";
import { Button } from "@/components/ui/button";
import { TiliLogo } from "@/components/common/TiliLogo";
import { ProBadge } from "@/components/auth/AuthMenuButton";

export default function AccountPage() {
  const { user, isPro, signOut, openUpgrade } = useAuth();
  const navigate = useNavigate();

  return (
    <main className="min-h-screen bg-background px-4 py-8 text-foreground sm:px-6" dir="rtl">
      <div className="mx-auto max-w-2xl">
        <header className="mb-8 flex items-center justify-between">
          <TiliLogo />
          <Button variant="outline" className="min-h-11 rounded-full" onClick={() => navigate("/")}>
            חזרה לאתר <ArrowLeft className="mr-2 size-4" />
          </Button>
        </header>

        <section className="rounded-3xl border border-border bg-card p-5 shadow-sm sm:p-8">
          <div className="mb-7 flex items-center gap-4">
            {user?.avatar ? (
              <img src={user.avatar} alt="" className="size-14 rounded-full object-cover" />
            ) : (
              <span className="flex size-14 items-center justify-center rounded-full bg-primary/10 text-primary">
                <UserRound className="size-7" aria-hidden="true" />
              </span>
            )}
            <div className="min-w-0">
              <h1 className="font-serif text-2xl font-bold">החשבון שלי</h1>
              <p className="mt-1 truncate text-sm text-muted-foreground">{user?.name} · {user?.email}</p>
            </div>
          </div>

          <div className="mb-6 rounded-2xl bg-muted/50 p-4">
            <p className="text-sm text-muted-foreground">המסלול שלך</p>
            <p className="mt-1 flex items-center gap-2 font-semibold">{isPro ? <>Tili Pro <ProBadge /></> : "Tili חינם"}</p>
            {isPro && user?.proExpires && (
              <p className="mt-1 text-sm text-muted-foreground">
                {user.proPlan === "annual" ? "מנוי שנתי" : "מנוי חודשי"} · בתוקף עד {new Date(user.proExpires).toLocaleDateString("he-IL")}
              </p>
            )}
            {isPro && <p className="mt-2 text-xs text-muted-foreground">לביטול או שינוי המנוי: טופס "צור קשר" בנושא "תמיכה".</p>}
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <Button variant="outline" className="min-h-12 justify-between rounded-xl" onClick={() => navigate("/saved")}>
              <span className="flex items-center gap-2"><Bookmark className="size-4 text-primary" />שמורים</span>
              <ArrowLeft className="size-4" />
            </Button>
            {!isPro && (
              <Button className="min-h-12 justify-between rounded-xl" onClick={() => openUpgrade("menu")}>
                <span className="flex items-center gap-2"><Sparkles className="size-4" />שדרוג ל־Pro</span>
                <ArrowLeft className="size-4" />
              </Button>
            )}
            <Button variant="ghost" className="min-h-12 justify-start rounded-xl text-muted-foreground sm:col-span-2" onClick={async () => { await signOut(); navigate("/"); }}>
              <LogOut className="ml-2 size-4" />התנתקות
            </Button>
          </div>
        </section>
      </div>
    </main>
  );
}
