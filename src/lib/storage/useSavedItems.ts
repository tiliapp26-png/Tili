/**
 * Saved Items Hook
 * Syncs favorites/saved coupons between localStorage (guests) and Supabase (authenticated users)
 * Merges localStorage items on sign-in and keeps in sync
 */

import { useEffect, useState } from "react";
import { useAuth } from "@/lib/auth/authContext";
import { supabase, isSupabaseConfigured } from "@/lib/supabase/client";
import type { Database } from "@/lib/supabase/client";

type SavedItemType = "place" | "coupon";

interface SavedItem {
  id: string;
  itemType: SavedItemType;
  itemId: string;
  createdAt: string;
}

const LOCAL_STORAGE_KEY = "tili_saved_items";

/**
 * Get saved items from localStorage
 */
function getLocalSavedItems(): SavedItem[] {
  if (typeof window === "undefined") return [];
  try {
    const stored = localStorage.getItem(LOCAL_STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

/**
 * Save items to localStorage
 */
function setLocalSavedItems(items: SavedItem[]): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(items));
  } catch {
    console.error("Failed to save items to localStorage");
  }
}

/**
 * Hook to manage saved items (places, coupons)
 */
export function useSavedItems() {
  const { user, isSupabaseConfigured: supabaseConfigured, isDemoMode } = useAuth();
  const [savedItems, setSavedItems] = useState<SavedItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSyncing, setIsSyncing] = useState(false);

  // Load saved items on mount or when user changes
  useEffect(() => {
    const loadItems = async () => {
      setIsLoading(true);
      try {
        if (user && !isDemoMode && supabaseConfigured && supabase) {
          // Authenticated: fetch from Supabase
          const { data, error } = await supabase
            .from("saved_items")
            .select("*")
            .eq("user_id", user.id);

          if (error) {
            console.error("Failed to load saved items:", error);
            // Fallback to localStorage
            setSavedItems(getLocalSavedItems());
          } else {
            const items: SavedItem[] = (data || []).map((row) => ({
              id: row.id,
              itemType: row.item_type as SavedItemType,
              itemId: row.item_id,
              createdAt: row.created_at,
            }));
            setSavedItems(items);
            // Keep localStorage in sync
            setLocalSavedItems(items);
          }
        } else {
          // Guest or demo: use localStorage
          setSavedItems(getLocalSavedItems());
        }
      } catch (err) {
        console.error("Failed to load saved items:", err);
        setSavedItems(getLocalSavedItems());
      } finally {
        setIsLoading(false);
      }
    };

    loadItems();
  }, [user, supabaseConfigured, isDemoMode]);

  /**
   * Toggle a saved item (add or remove)
   */
  const toggleSaved = async (itemType: SavedItemType, itemId: string) => {
    const existing = savedItems.find(
      (item) => item.itemType === itemType && item.itemId === itemId
    );

    if (existing) {
      // Remove
      await removeSavedItem(itemType, itemId);
    } else {
      // Add
      await addSavedItem(itemType, itemId);
    }
  };

  /**
   * Add a saved item
   */
  const addSavedItem = async (itemType: SavedItemType, itemId: string) => {
    try {
      setIsSyncing(true);

      if (user && !isDemoMode && supabaseConfigured && supabase) {
        // Supabase
        const { data, error } = await supabase
          .from("saved_items")
          .insert([
            {
              user_id: user.id,
              item_type: itemType,
              item_id: itemId,
            },
          ])
          .select()
          .single();

        if (error) {
          console.error("Failed to add saved item:", error);
          throw error;
        }

        const newItem: SavedItem = {
          id: data.id,
          itemType: data.item_type as SavedItemType,
          itemId: data.item_id,
          createdAt: data.created_at,
        };

        setSavedItems((prev) => [...prev, newItem]);
        setLocalSavedItems([...savedItems, newItem]);
      } else {
        // localStorage
        const newItem: SavedItem = {
          id: `local_${Date.now()}`,
          itemType,
          itemId,
          createdAt: new Date().toISOString(),
        };

        const updated = [...savedItems, newItem];
        setSavedItems(updated);
        setLocalSavedItems(updated);
      }
    } catch (err) {
      console.error("Failed to add saved item:", err);
    } finally {
      setIsSyncing(false);
    }
  };

  /**
   * Remove a saved item
   */
  const removeSavedItem = async (itemType: SavedItemType, itemId: string) => {
    try {
      setIsSyncing(true);

      if (user && !isDemoMode && supabaseConfigured && supabase) {
        // Supabase
        const { error } = await supabase
          .from("saved_items")
          .delete()
          .eq("user_id", user.id)
          .eq("item_type", itemType)
          .eq("item_id", itemId);

        if (error) {
          console.error("Failed to remove saved item:", error);
          throw error;
        }
      }

      const updated = savedItems.filter(
        (item) => !(item.itemType === itemType && item.itemId === itemId)
      );
      setSavedItems(updated);
      setLocalSavedItems(updated);
    } catch (err) {
      console.error("Failed to remove saved item:", err);
    } finally {
      setIsSyncing(false);
    }
  };

  /**
   * Check if an item is saved
   */
  const isSaved = (itemType: SavedItemType, itemId: string): boolean => {
    return savedItems.some(
      (item) => item.itemType === itemType && item.itemId === itemId
    );
  };

  /**
   * Sync localStorage items to Supabase on sign-in
   */
  const syncLocalToCloud = async () => {
    if (!user || isDemoMode || !supabaseConfigured || !supabase) return;

    try {
      setIsSyncing(true);
      const localItems = getLocalSavedItems();

      // Add local items to Supabase (upsert-like, ignore duplicates)
      for (const item of localItems) {
        try {
          await supabase
            .from("saved_items")
            .insert([
              {
                user_id: user.id,
                item_type: item.itemType,
                item_id: item.itemId,
              },
            ])
            .select()
            .single();
        } catch {
          // Likely a duplicate constraint error, which is fine
        }
      }

      // Clear localStorage since items are now in cloud
      localStorage.removeItem(LOCAL_STORAGE_KEY);
    } catch (err) {
      console.error("Failed to sync local items to cloud:", err);
    } finally {
      setIsSyncing(false);
    }
  };

  return {
    savedItems,
    isLoading,
    isSyncing,
    toggleSaved,
    addSavedItem,
    removeSavedItem,
    isSaved,
    syncLocalToCloud,
  };
}
