/**
 * Supabase Auth Helpers
 * Utilities for authentication, session management, and error handling
 */

import { supabase, isSupabaseConfigured } from "@/lib/supabase/client";
import type { Session } from "@supabase/supabase-js";

/**
 * Result type for auth operations
 */
export interface AuthResult<T> {
  success: boolean;
  data?: T;
  error?: string;
}

/**
 * Check if Supabase is properly configured
 */
export function checkSupabaseConfig(): AuthResult<null> {
  if (!isSupabaseConfigured || !supabase) {
    return {
      success: false,
      error: "Supabase is not configured. Please check VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY environment variables.",
    };
  }
  return { success: true };
}

/**
 * Get current session
 */
export async function getSession(): Promise<AuthResult<Session | null>> {
  const configCheck = checkSupabaseConfig();
  if (!configCheck.success) {
    return { success: false, error: configCheck.error, data: null };
  }

  if (!supabase) {
    return {
      success: false,
      error: "Supabase client not available",
      data: null,
    };
  }

  try {
    const {
      data: { session },
      error,
    } = await supabase.auth.getSession();

    if (error) {
      return { success: false, error: error.message, data: null };
    }

    return { success: true, data: session };
  } catch (err: any) {
    return {
      success: false,
      error: err?.message || "Failed to get session",
      data: null,
    };
  }
}

/**
 * Sign in with Google OAuth
 */
export async function signInWithGoogle(): Promise<AuthResult<null>> {
  const configCheck = checkSupabaseConfig();
  if (!configCheck.success) {
    return { success: false, error: configCheck.error };
  }

  if (!supabase) {
    return { success: false, error: "Supabase client not available" };
  }

  try {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: window.location.origin,
        queryParams: {
          access_type: "offline",
          prompt: "consent",
        },
      },
    });

    if (error) {
      console.error("OAuth sign-in error:", error);
      return {
        success: false,
        error: `Google OAuth failed: ${error.message}`,
      };
    }

    // Redirect will happen automatically, return success
    return { success: true };
  } catch (err: any) {
    console.error("Sign in exception:", err);
    return {
      success: false,
      error: err?.message || "An unexpected error occurred during sign-in",
    };
  }
}

/**
 * Sign out current user
 */
export async function signOutUser(): Promise<AuthResult<null>> {
  const configCheck = checkSupabaseConfig();
  if (!configCheck.success) {
    return { success: false, error: configCheck.error };
  }

  if (!supabase) {
    return { success: false, error: "Supabase client not available" };
  }

  try {
    const { error } = await supabase.auth.signOut();

    if (error) {
      return { success: false, error: error.message };
    }

    return { success: true };
  } catch (err: any) {
    return {
      success: false,
      error: err?.message || "Failed to sign out",
    };
  }
}

/**
 * Listen to auth state changes
 */
export function onAuthStateChange(
  callback: (session: Session | null) => void
) {
  if (!supabase) {
    console.error("Supabase client not available");
    return () => {};
  }

  const {
    data: { subscription },
  } = supabase.auth.onAuthStateChange((event, session) => {
    console.log(`Auth event: ${event}`);
    callback(session);
  });

  return () => subscription?.unsubscribe();
}

/**
 * Translate Supabase error messages to Hebrew
 */
export function translateAuthError(errorMessage: string): string {
  const errorMap: Record<string, string> = {
    "Invalid login credentials": "בעיות בהתחברות. בדקו את הפרטים שלכם.",
    "Email not confirmed": "דוא״ל לא מאומת. בדקו את תיבת הדוא״ל שלכם.",
    "User already registered":
      "המשתמש כבר רשום. נסו להתחבר בשם המשתמש הקיים.",
    "One-time password expired": "קוד המעבר פג. נסו שוב.",
    "OAuth provider error": "התחברות דרך Google נכשלה. נסו שוב.",
    "Network error":
      "שגיאת רשת. בדקו את החיבור שלכם ונסו שוב.",
    offline: "אתם לא מחוברים לאינטרנט. בדקו את החיבור.",
  };

  for (const [key, hebrewMsg] of Object.entries(errorMap)) {
    if (errorMessage.toLowerCase().includes(key.toLowerCase())) {
      return hebrewMsg;
    }
  }

  // Default fallback
  return "התחברות נכשלה. אנא נסו שוב מאוחר יותר.";
}
