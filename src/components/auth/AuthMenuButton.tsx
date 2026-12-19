/**
 * Header account control. Signed out: "התחברות" (opens the sign-in dialog).
 * Signed in: avatar + a visible plan badge (gold PRO, or an "שדרוג" chip for free users) and a menu.
 */
import { useNavigate } from "react-router-dom";
import { Bookmark, Crown, LogIn, LogOut, UserRound } from "lucide-react";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useAuth } from "@/lib/auth/authContext";

export function ProBadge({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-1 rounded-full bg-gradient-to-b from-[#E2B866] to-[#C8963E] px-2 py-0.5 text-[11px] font-extrabold leading-none text-[#1A1A1A] shadow-[0_2px_6px_rgba(200,150,62,0.35)] ${className}`}>
      <Crown className="size-3" aria-hidden="true" />PRO
    </span>
  );
}

export function AuthMenuButton() {
  const { user, isPro, signOut, openLogin, openUpgrade, isDemoMode } = useAuth();
  const navigate = useNavigate();

  if (!user) {
    return (
      <button type="button" onClick={() => openLogin("general")}
        className="hdr-auth inline-flex min-h-10 items-center gap-1.5 rounded-full border border-current/20 px-3.5 text-sm font-semibold transition hover:bg-primary hover:text-primary-foreground sm:px-4">
        <LogIn className="size-4 shrink-0" aria-hidden="true" />
        <span>התחברות</span>
      </button>
    );
  }

  const initial = (user.name || user.email || "?").trim()[0]?.toUpperCase();

  return (
    <div className="flex items-center gap-2">
      {!isPro && (
        <button type="button" onClick={() => openUpgrade("menu")}
          className="hidden min-h-9 items-center gap-1 rounded-full border border-[#C8963E]/60 px-3 text-xs font-bold text-[#8A6420] transition hover:bg-[#C8963E] hover:text-[#1A1A1A] md:inline-flex hdr-upgrade">
          <Crown className="size-3.5" aria-hidden="true" />שדרוג ל-Pro
        </button>
      )}
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <button type="button" aria-label={`תפריט החשבון של ${user.name ?? "המשתמש"}${isPro ? ", מנוי Pro" : ""}`}
            className="relative inline-flex min-h-10 items-center gap-2 rounded-full border border-current/15 bg-card/80 p-1 pe-3 text-foreground backdrop-blur transition hover:border-primary">
            {user.avatar ? (
              <img src={user.avatar} alt="" referrerPolicy="no-referrer" className={`size-8 rounded-full object-cover ${isPro ? "ring-2 ring-[#C8963E]" : ""}`} />
            ) : (
              <span className={`flex size-8 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground ${isPro ? "ring-2 ring-[#C8963E]" : ""}`}>{initial}</span>
            )}
            {isPro ? <ProBadge /> : <span className="hidden text-sm font-medium sm:inline">{user.name?.split(" ")[0]}</span>}
          </button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-60 rounded-2xl border-border bg-card p-1.5 text-card-foreground">
          <DropdownMenuLabel className="px-2.5 py-2">
            <span className="block truncate text-sm font-semibold">{user.name}</span>
            <span className="block truncate text-xs font-normal text-muted-foreground" dir="ltr">{user.email}</span>
            <span className="mt-2 inline-flex">{isPro ? <ProBadge /> : <span className="rounded-full bg-muted px-2 py-0.5 text-[11px] font-semibold text-muted-foreground">מסלול חינם</span>}</span>
            {isDemoMode && <span className="mt-1 block text-[11px] font-normal text-muted-foreground">מצב תצוגה מקדימה</span>}
          </DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem className="min-h-10 cursor-pointer gap-2 rounded-xl" onSelect={() => navigate("/saved")}>
            <Bookmark className="size-4 text-primary" aria-hidden="true" />השמורים שלי
          </DropdownMenuItem>
          <DropdownMenuItem className="min-h-10 cursor-pointer gap-2 rounded-xl" onSelect={() => navigate("/account")}>
            <UserRound className="size-4 text-primary" aria-hidden="true" />החשבון והמנוי
          </DropdownMenuItem>
          {!isPro && (
            <DropdownMenuItem className="min-h-10 cursor-pointer gap-2 rounded-xl font-semibold text-[#8A6420]" onSelect={() => openUpgrade("menu")}>
              <Crown className="size-4" aria-hidden="true" />שדרוג ל-Pro
            </DropdownMenuItem>
          )}
          {isPro && user.proExpires && (
            <p className="px-2.5 py-1.5 text-xs text-muted-foreground">Pro בתוקף עד {new Date(user.proExpires).toLocaleDateString("he-IL")}</p>
          )}
          <DropdownMenuSeparator />
          <DropdownMenuItem className="min-h-10 cursor-pointer gap-2 rounded-xl text-muted-foreground focus:text-destructive" onSelect={() => void signOut()}>
            <LogOut className="size-4" aria-hidden="true" />התנתקות
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}

/** Marks a coupon anyone signed in can open, without Pro. */
export function FreeBadge({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center rounded-full bg-[#2D4A2F] px-2 py-0.5 text-[11px] font-extrabold leading-none text-[#FDFAF4] shadow-[0_2px_6px_rgba(45,74,47,0.3)] ${className}`}>
      חינם
    </span>
  );
}
