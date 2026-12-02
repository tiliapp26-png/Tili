/**
 * Supabase Client Initialization
 * Provides typed Supabase client with graceful fallback when not configured.
 * Uses @supabase/supabase-js for real-time, auth, and database operations.
 */

import { createClient, type SupabaseClient } from "@supabase/supabase-js";

/**
 * Database types (auto-generated from your Supabase schema)
 * Update these after running migrations
 */
export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          email: string;
          full_name: string | null;
          avatar_url: string | null;
          is_pro: boolean;
          pro_plan: "monthly" | "annual" | null;
          pro_expires_at: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          email: string;
          full_name?: string | null;
          avatar_url?: string | null;
          is_pro?: boolean;
          pro_plan?: "monthly" | "annual" | null;
          pro_expires_at?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          email?: string;
          full_name?: string | null;
          avatar_url?: string | null;
          is_pro?: boolean;
          pro_plan?: "monthly" | "annual" | null;
          pro_expires_at?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      saved_items: {
        Row: {
          id: string;
          user_id: string;
          item_type: "place" | "coupon";
          item_id: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          item_type: "place" | "coupon";
          item_id: string;
          created_at?: string;
        };
        Update: {
          item_type?: "place" | "coupon";
          item_id?: string;
        };
      };
      business_submissions: {
        Row: {
          id: string;
          business_name: string;
          owner_name: string;
          phone: string;
          email: string;
          city: string | null;
          category: string | null;
          kashrut: string | null;
          coupon_offer: string | null;
          tier: string | null;
          status: string;
          submitted_by: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          business_name: string;
          owner_name: string;
          phone: string;
          email: string;
          city?: string | null;
          category?: string | null;
          kashrut?: string | null;
          coupon_offer?: string | null;
          tier?: string | null;
          status?: string;
          submitted_by?: string | null;
          created_at?: string;
        };
        Update: {
          business_name?: string;
          owner_name?: string;
          phone?: string;
          email?: string;
          city?: string | null;
          category?: string | null;
          kashrut?: string | null;
          coupon_offer?: string | null;
          tier?: string | null;
          status?: string;
          submitted_by?: string | null;
        };
      };
      coupon_redemptions: {
        Row: {
          id: string;
          user_id: string;
          coupon_id: string;
          code: string;
          redeemed_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          coupon_id: string;
          code: string;
          redeemed_at?: string;
        };
        Update: {
          coupon_id?: string;
          code?: string;
        };
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
  };
}

// Get configuration from environment variables
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string;

// Check if Supabase is configured
export const isSupabaseConfigured = !!(supabaseUrl && supabaseAnonKey);

// Initialize Supabase client (or null if not configured)
export const supabase: SupabaseClient<Database> | null = isSupabaseConfigured
  ? createClient<Database>(supabaseUrl, supabaseAnonKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
        flowType: "pkce", // For better security with OAuth
      },
    })
  : null;

/**
 * Helper to safely access Supabase or throw error
 * Use this when you need Supabase to be configured
 */
export function requireSupabase(): SupabaseClient<Database> {
  if (!supabase) {
    throw new Error(
      "Supabase is not configured. Please set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY environment variables."
    );
  }
  return supabase;
}

/**
 * Get current user session (non-blocking, returns null if not configured or not logged in)
 */
export async function getCurrentSession() {
  if (!supabase) return null;
  try {
    const {
      data: { session },
      error,
    } = await supabase.auth.getSession();
    return error ? null : session;
  } catch {
    return null;
  }
}

/**
 * Get current user profile from database
 */
export async function getCurrentProfile() {
  if (!supabase) return null;
  try {
    const session = await getCurrentSession();
    if (!session?.user) return null;

    const { data, error } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", session.user.id)
      .single();

    return error ? null : data;
  } catch {
    return null;
  }
}
