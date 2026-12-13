/**
 * Authentication + entitlements (Supabase: Google OAuth and email magic link).
 * Also owns the global "sign in" and "upgrade to Pro" dialogs so any component can open them.
 * Without Supabase configured (local preview) it runs a clearly-labelled demo mode.
 */

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { supabase, isSupabaseConfigured, type Database } from "@/lib/supabase/client";
import type { User as SupabaseUser } from "@supabase/supabase-js";

export interface AuthUser {
  id: string;
  email: string;
  name?: string;
  avatar?: string;
  membership: "free" | "pro";
  proPlan?: "monthly" | "annual" | null;
  proExpires?: string;
  createdAt: string;
}

export type LoginReason = "save" | "coupon" | "tuli" | "pro" | "account" | "general";
export type UpgradeTrigger = "locked_coupon" | "tuli" | "menu" | "explicit" | "benefits";

interface AuthContextValue {
  user: AuthUser | null;
  isPro: boolean;
  isLoading: boolean;
  error: string | null;
  signInWithGoogle: () => Promise<void>;
  signInWithEmail: (email: string) => Promise<{ ok: boolean; message: string }>;
  signOut: () => Promise<void>;
  refreshProfile: () => Promise<void>;
  /** Demo mode only (no Supabase): simulates a Pro upgrade so flows can be previewed locally. */
  demoGrantPro: () => void;
  isSupabaseConfigured: boolean;
  isDemoMode: boolean;
  // Global dialogs
  loginOpen: boolean;
  loginReason: LoginReason;
  openLogin: (reason?: LoginReason) => void;
  closeLogin: () => void;
  upgradeOpen: boolean;
  upgradeTrigger: UpgradeTrigger;
  openUpgrade: (trigger?: UpgradeTrigger) => void;
  closeUpgrade: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);
const DEMO_KEY = "tili_auth_user";
const RETURN_KEY = "tili_return_to";

type ProfileRow = Database["public"]["Tables"]["profiles"]["Row"];

function toAuthUser(u: SupabaseUser, profile: ProfileRow | null): AuthUser {
  const expires = profile?.pro_expires_at ?? undefined;
  const active = !!profile?.is_pro && (!expires || new Date(expires) > new Date());
  return {
    id: u.id,
    email: u.email || "",
    name: profile?.full_name || u.user_metadata?.full_name || u.email?.split("@")[0],
    avatar: profile?.avatar_url || u.user_metadata?.avatar_url,
    membership: active ? "pro" : "free",
    proPlan: profile?.pro_plan ?? null,
    proExpires: expires,
    createdAt: profile?.created_at || u.created_at,
  };
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [loginOpen, setLoginOpen] = useState(false);
  const [loginReason, setLoginReason] = useState<LoginReason>("general");
  const [upgradeOpen, setUpgradeOpen] = useState(false);
  const [upgradeTrigger, setUpgradeTrigger] = useState<UpgradeTrigger>("menu");

  const loadProfile = useCallback(async (u: SupabaseUser) => {
    if (!supabase) return;
    const { data: profile, error: profileError } = await supabase
      .from("profiles").select("*").eq("id", u.id).maybeSingle(); // no row yet ≠ error
    if (profileError) console.error("Failed to load profile:", profileError.message);
    setUser(toAuthUser(u, profile ?? null));
  }, []);

  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) {
      try {
        const stored = localStorage.getItem(DEMO_KEY);
        if (stored) setUser(JSON.parse(stored));
      } catch { /* ignore */ }
      setIsLoading(false);
      return;
    }
    const client = supabase;
    // INITIAL_SESSION fires once on subscribe, so no separate getSession() call is needed.
    const { data: { subscription } } = client.auth.onAuthStateChange((event, session) => {
      // Never await Supabase calls inside this callback (it can deadlock the auth lock): defer.
      setTimeout(async () => {
        if (session?.user) {
          await loadProfile(session.user);
          if (event === "SIGNED_IN") {
            setLoginOpen(false);
            const back = sessionStorage.getItem(RETURN_KEY);
            if (back) {
              sessionStorage.removeItem(RETURN_KEY);
              if (back !== window.location.pathname + window.location.hash) window.history.replaceState(null, "", back);
            }
          }
        } else {
          setUser(null);
        }
        setIsLoading(false);
      }, 0);
    });
    return () => subscription.unsubscribe();
  }, [loadProfile]);

  const rememberReturn = () => {
    try { sessionStorage.setItem(RETURN_KEY, window.location.pathname + window.location.hash); } catch { /* ignore */ }
  };

  const signInWithGoogle = async () => {
    setError(null);
    if (!isSupabaseConfigured || !supabase) {
      const demo: AuthUser = {
        id: "demo_user", email: "demo@tiliapp.local", name: "משתמש לדוגמה",
        membership: "free", createdAt: new Date().toISOString(),
      };
      setUser(demo);
      localStorage.setItem(DEMO_KEY, JSON.stringify(demo));
      setLoginOpen(false);
      return;
    }
    rememberReturn();
    const { error: oauthError } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: window.location.origin + window.location.pathname,
        queryParams: { prompt: "select_account" }, // pick an account; no forced consent screen every time
      },
    });
    if (oauthError) setError("ההתחברות עם Google נכשלה. נסו שוב בעוד רגע.");
  };

  const signInWithEmail = async (email: string) => {
    const clean = email.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean)) return { ok: false, message: "כתובת האימייל אינה תקינה." };
    if (!isSupabaseConfigured || !supabase) return { ok: false, message: "כניסה במייל תפעל לאחר חיבור Supabase." };
    rememberReturn();
    const { error: otpError } = await supabase.auth.signInWithOtp({
      email: clean,
      options: { emailRedirectTo: window.location.origin + window.location.pathname, shouldCreateUser: true },
    });
    if (otpError) {
      const tooMany = /rate|seconds|limit/i.test(otpError.message);
      return { ok: false, message: tooMany ? "נשלחו כמה קישורים ברצף. נסו שוב בעוד דקה." : "לא הצלחנו לשלוח קישור. נסו שוב." };
    }
    return { ok: true, message: `שלחנו קישור כניסה אל ${clean}. פתחו אותו מהמכשיר הזה.` };
  };

  const signOut = async () => {
    if (isSupabaseConfigured && supabase) await supabase.auth.signOut();
    localStorage.removeItem(DEMO_KEY);
    setUser(null);
  };

  const refreshProfile = async () => {
    if (!supabase) return;
    const { data } = await supabase.auth.getUser();
    if (data.user) await loadProfile(data.user);
  };

  const demoGrantPro = () => {
    if (isSupabaseConfigured || !user) return; // never in production
    const pro = { ...user, membership: "pro" as const, proPlan: "monthly" as const };
    setUser(pro);
    localStorage.setItem(DEMO_KEY, JSON.stringify(pro));
  };

  const value = useMemo<AuthContextValue>(() => ({
    user,
    isPro: user?.membership === "pro",
    isLoading,
    error,
    signInWithGoogle,
    signInWithEmail,
    signOut,
    refreshProfile,
    demoGrantPro,
    isSupabaseConfigured,
    isDemoMode: !isSupabaseConfigured,
    loginOpen,
    loginReason,
    openLogin: (reason = "general") => { setLoginReason(reason); setLoginOpen(true); },
    closeLogin: () => setLoginOpen(false),
    upgradeOpen,
    upgradeTrigger,
    openUpgrade: (trigger = "menu") => { setUpgradeTrigger(trigger); setUpgradeOpen(true); },
    closeUpgrade: () => setUpgradeOpen(false),
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }), [user, isLoading, error, loginOpen, loginReason, upgradeOpen, upgradeTrigger]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
}
