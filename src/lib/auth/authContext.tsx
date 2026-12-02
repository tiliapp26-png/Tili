/**
 * Authentication Context (Google OAuth via Supabase)
 * Provides passwordless authentication with graceful fallback when Supabase is not configured.
 * Persistent session via Supabase + localStorage fallback.
 */

"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { supabase, isSupabaseConfigured, type Database } from "@/lib/supabase/client";
import type { Session, User as SupabaseUser } from "@supabase/supabase-js";

export interface AuthUser {
  id: string;
  email: string;
  name?: string;
  avatar?: string;
  membership: "free" | "pro";
  proExpires?: string;
  createdAt: string;
}

interface AuthContextValue {
  user: AuthUser | null;
  isLoading: boolean;
  error: string | null;
  signInWithGoogle: () => Promise<void>;
  signOut: () => Promise<void>;
  upgradeToProDemo: () => void;
  refreshProfile: () => Promise<void>;
  isSupabaseConfigured: boolean;
  isDemoMode: boolean;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

// Demo user for local/preview testing without Supabase
const DEMO_USER: AuthUser = {
  id: "demo_user_123",
  email: "demo@tiliapp.local",
  name: "משתמש דמו",
  membership: "free",
  createdAt: new Date().toISOString(),
};

/**
 * Convert Supabase profile + user to AuthUser
 */
function supabaseToAuthUser(
  supabaseUser: SupabaseUser,
  profile: Database["public"]["Tables"]["profiles"]["Row"] | null
): AuthUser {
  return {
    id: supabaseUser.id,
    email: supabaseUser.email || "",
    name:
      profile?.full_name ||
      supabaseUser.user_metadata?.full_name ||
      supabaseUser.email?.split("@")[0],
    avatar:
      profile?.avatar_url ||
      supabaseUser.user_metadata?.avatar_url,
    membership: profile?.is_pro ? "pro" : "free",
    proExpires: profile?.pro_expires_at || undefined,
    createdAt: profile?.created_at || supabaseUser.created_at,
  };
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isDemoMode, setIsDemoMode] = useState(!isSupabaseConfigured);

  // Initialize auth: check if user is logged in (Supabase or demo)
  useEffect(() => {
    const initAuth = async () => {
      try {
        if (isSupabaseConfigured && supabase) {
          // Real Supabase auth
          const {
            data: { session },
          } = await supabase.auth.getSession();

          if (session?.user) {
            await fetchAndSetProfile(session.user.id);
            setIsDemoMode(false);
          }

          // Listen for auth changes
          const {
            data: { subscription },
          } = supabase.auth.onAuthStateChange(async (event, session) => {
            if (session?.user) {
              await fetchAndSetProfile(session.user.id);
              setIsDemoMode(false);
            } else {
              setUser(null);
              setIsDemoMode(!isSupabaseConfigured);
            }
          });

          return () => subscription?.unsubscribe();
        } else {
          // Demo mode: restore from localStorage
          const storedUser = localStorage.getItem("tili_auth_user");
          if (storedUser) {
            setUser(JSON.parse(storedUser));
          }
          setIsDemoMode(true);
        }
      } catch (err) {
        console.error("Failed to initialize auth:", err);
      } finally {
        setIsLoading(false);
      }
    };

    initAuth();
  }, []);

  /**
   * Fetch user profile from Supabase
   */
  const fetchAndSetProfile = async (userId: string) => {
    if (!supabase) return;

    try {
      const {
        data: { user: supabaseUser },
      } = await supabase.auth.getUser();

      if (!supabaseUser) {
        setUser(null);
        return;
      }

      const { data: profile } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", userId)
        .single();

      const authUser = supabaseToAuthUser(supabaseUser, profile);
      setUser(authUser);
      // Don't store to localStorage in real Supabase mode (session is persistent)
    } catch (err: any) {
      console.error("Failed to fetch profile:", err);
      setError(err?.message || "Failed to load profile");
    }
  };

  const signInWithGoogle = async () => {
    setIsLoading(true);
    setError(null);

    try {
      if (isSupabaseConfigured && supabase) {
        // Real OAuth flow
        const { error } = await supabase.auth.signInWithOAuth({
          provider: "google",
          options: {
            redirectTo: `${window.location.origin}`,
            queryParams: {
              access_type: "offline",
              prompt: "consent",
            },
          },
        });

        if (error) {
          setError(error.message);
        }
        // After OAuth, onAuthStateChange listener above will handle user update
      } else {
        // Demo mode
        const demoUser = {
          ...DEMO_USER,
          id: `user_${Math.random().toString(36).substr(2, 9)}`,
        };
        setUser(demoUser);
        localStorage.setItem("tili_auth_user", JSON.stringify(demoUser));
        setIsDemoMode(true);
      }
    } catch (err: any) {
      setError(err?.message || "Failed to sign in");
    } finally {
      setIsLoading(false);
    }
  };

  const signOut = async () => {
    try {
      if (isSupabaseConfigured && supabase) {
        await supabase.auth.signOut();
      } else {
        localStorage.removeItem("tili_auth_user");
      }
      setUser(null);
      setIsDemoMode(!isSupabaseConfigured);
    } catch (err: any) {
      setError(err?.message || "Failed to sign out");
    }
  };

  const refreshProfile = async () => {
    if (!user) return;
    try {
      if (isSupabaseConfigured && supabase) {
        await fetchAndSetProfile(user.id);
      }
    } catch (err: any) {
      console.error("Failed to refresh profile:", err);
    }
  };

  const upgradeToProDemo = () => {
    if (user) {
      const proUser = { ...user, membership: "pro" as const };
      setUser(proUser);
      localStorage.setItem("tili_auth_user", JSON.stringify(proUser));
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        error,
        signInWithGoogle,
        signOut,
        upgradeToProDemo,
        refreshProfile,
        isSupabaseConfigured,
        isDemoMode,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
}
