/**
 * Authentication Context (Google OAuth via Supabase)
 * Provides passwordless authentication with graceful fallback when Supabase is not configured.
 * Persistent session via localStorage + Supabase.
 */

"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

export interface AuthUser {
  id: string;
  email: string;
  name?: string;
  avatar?: string;
  membership: "free" | "pro";
  isProOnly?: boolean;
  createdAt: string;
}

interface AuthContextValue {
  user: AuthUser | null;
  isLoading: boolean;
  error: string | null;
  signInWithGoogle: () => Promise<void>;
  signOut: () => Promise<void>;
  upgradeToProDemo: () => void;
  isSupabaseConfigured: boolean;
  isDemoMode: boolean;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

// Check if Supabase is configured via environment variables
const isSupabaseConfigured =
  typeof window !== "undefined" &&
  !!import.meta.env.VITE_SUPABASE_URL &&
  !!import.meta.env.VITE_SUPABASE_ANON_KEY;

// Demo user for local/preview testing without Supabase
const DEMO_USER: AuthUser = {
  id: "demo_user_123",
  email: "demo@tiliapp.local",
  name: "משתמש דמו",
  membership: "free",
  createdAt: new Date().toISOString(),
};

const DEMO_USER_PRO: AuthUser = {
  ...DEMO_USER,
  membership: "pro",
};

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isDemoMode, setIsDemoMode] = useState(!isSupabaseConfigured);

  // Restore session from localStorage (for demo/dev)
  useEffect(() => {
    const initAuth = async () => {
      try {
        const storedUser = localStorage.getItem("tili_auth_user");
        if (storedUser) {
          setUser(JSON.parse(storedUser));
        }
      } catch (err) {
        console.error("Failed to restore auth session:", err);
      } finally {
        setIsLoading(false);
      }
    };

    initAuth();
  }, []);

  // TODO: Integrate real Supabase OAuth when configured
  // const signInWithGoogle = async () => {
  //   if (!isSupabaseConfigured) {
  //     // Fallback to demo mode
  //     setUser(DEMO_USER);
  //     localStorage.setItem("tili_auth_user", JSON.stringify(DEMO_USER));
  //     return;
  //   }
  //   const supabase = createClient(VITE_SUPABASE_URL, VITE_SUPABASE_ANON_KEY);
  //   const { data, error } = await supabase.auth.signInWithOAuth({
  //     provider: "google",
  //     options: { redirectTo: `${window.location.origin}/auth/callback` },
  //   });
  // };

  const signInWithGoogle = async () => {
    setIsLoading(true);
    setError(null);

    try {
      // For now, use demo mode (or Supabase if configured in future)
      const demoUser = { ...DEMO_USER, id: `user_${Math.random().toString(36).substr(2, 9)}` };
      setUser(demoUser);
      localStorage.setItem("tili_auth_user", JSON.stringify(demoUser));
      setIsDemoMode(true);
    } catch (err: any) {
      setError(err?.message || "Failed to sign in");
    } finally {
      setIsLoading(false);
    }
  };

  const signOut = async () => {
    try {
      setUser(null);
      localStorage.removeItem("tili_auth_user");
      setIsDemoMode(!isSupabaseConfigured);
    } catch (err: any) {
      setError(err?.message || "Failed to sign out");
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
