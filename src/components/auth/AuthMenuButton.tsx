/**
 * Header Auth Menu Button
 * Displays user name/avatar when signed in, sign-in button otherwise
 * Opens user menu with membership badge, saved favorites, and sign-out
 */

"use client";

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/lib/auth/authContext";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
  DropdownMenuLabel,
} from "@/components/ui/dropdown-menu";
import { LogOut, User, Heart, Sparkles, LogIn } from "lucide-react";
import { ProUpgradeModal } from "@/components/modals/ProUpgradeModal";

export function AuthMenuButton() {
  const { user, signInWithGoogle, signOut, isDemoMode } = useAuth();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const [upgradeOpen, setUpgradeOpen] = useState(false);

  if (!user) {
    return (
      <Button
        onClick={signInWithGoogle}
        variant="outline"
        size="sm"
        className="rounded-full border-border text-xs sm:text-sm font-medium gap-1.5 px-3 sm:px-5 hover:bg-primary hover:text-primary-foreground hover:border-primary"
      >
        <LogIn className="size-4 shrink-0" aria-hidden="true" />
        <span>התחברות עם Google</span>
      </Button>
    );
  }

  return (
    <>
    <DropdownMenu open={isOpen} onOpenChange={setIsOpen}>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          size="sm"
          className="rounded-full border-border text-xs sm:text-sm font-medium gap-2 px-2 sm:px-4 hover:border-primary hover:bg-muted"
        >
          {user.avatar ? (
            <img
              src={user.avatar}
              alt={user.name || "User"}
              className="size-6 rounded-full object-cover"
            />
          ) : (
            <div className="size-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-bold">
              {user.name?.[0] || "👤"}
            </div>
          )}
          <span className="hidden sm:inline">{user.name || "משתמש"}</span>
          {user.membership === "pro" && (
            <span className="inline-flex items-center gap-0.5 ml-1 px-1.5 py-0 rounded-full bg-secondary/20 text-secondary-foreground text-xs font-bold">
              <Sparkles className="size-3" aria-hidden="true" />
              Pro
            </span>
          )}
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="bg-card text-card-foreground border-border w-48" dir="rtl">
        <DropdownMenuLabel className="text-xs text-muted-foreground font-medium">
          {isDemoMode ? "מצב דמו (חישוב אופציונלי)" : "החשבון שלך"}
        </DropdownMenuLabel>

        <DropdownMenuSeparator className="bg-border/50" />

        <DropdownMenuItem
          className="cursor-pointer text-sm p-2.5 rounded-md hover:bg-muted"
          onClick={() => { setIsOpen(false); navigate("/account"); }}
        >
          <User className="size-4 ml-2 text-primary" aria-hidden="true" />
          <span>{user.name}</span>
        </DropdownMenuItem>

        <DropdownMenuItem
          className="cursor-pointer text-sm p-2.5 rounded-md hover:bg-muted"
          onClick={() => {
            setIsOpen(false);
            navigate("/saved");
          }}
        >
          <Heart className="size-4 ml-2 text-secondary" aria-hidden="true" />
          <span>הפריטים השמורים שלי</span>
        </DropdownMenuItem>

        {user.membership === "free" && (
          <DropdownMenuItem
            className="cursor-pointer text-sm p-2.5 rounded-md hover:bg-muted text-primary font-semibold"
            onClick={() => {
              setIsOpen(false);
              setUpgradeOpen(true);
            }}
          >
            <Sparkles className="size-4 ml-2 text-secondary" aria-hidden="true" />
            <span>עדכון ל-Pro</span>
          </DropdownMenuItem>
        )}

        {user.membership === "pro" && user.proExpires && (
          <DropdownMenuItem disabled className="text-xs p-2.5 text-muted-foreground">
            <span>Tili Pro עד: {new Date(user.proExpires).toLocaleDateString("he-IL")}</span>
          </DropdownMenuItem>
        )}

        <DropdownMenuSeparator className="bg-border/50" />

        <DropdownMenuItem
          onClick={() => {
            void signOut();
            setIsOpen(false);
          }}
          className="cursor-pointer text-xs text-muted-foreground p-2.5 rounded-md hover:bg-destructive/10 hover:text-destructive"
        >
          <LogOut className="size-4 ml-2" aria-hidden="true" />
          <span>התנתקות</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
    <ProUpgradeModal open={upgradeOpen} onOpenChange={setUpgradeOpen} triggeredBy="menu" />
    </>
  );
}
