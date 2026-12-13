/**
 * Saved Items Storage
 * Manage user's saved places, coupons, and favorites in localStorage
 */

export type SavedItemType = "place" | "coupon";

export interface SavedItem {
  id: string;
  type: SavedItemType;
  name: string;
  timestamp: number;
  /** Optional details captured when saving, so the saved screen can show rich cards. */
  image?: string;
  city?: string;
  subtitle?: string;
}

export type SavedItemMeta = Pick<SavedItem, "image" | "city" | "subtitle">;

const STORAGE_KEY = "tili_saved_items";
const SAVED_ITEMS_EVENT = "tili-saved-items-updated";

function notifySavedItemsUpdated() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(SAVED_ITEMS_EVENT));
  }
}

/**
 * Get all saved items from localStorage
 */
export function getSavedItems(): SavedItem[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return [];
    const parsed: unknown = JSON.parse(stored);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is SavedItem =>
        typeof item?.id === "string" &&
        (item.type === "place" || item.type === "coupon") &&
        typeof item.name === "string"
    );
  } catch {
    return [];
  }
}

/**
 * Check if item is saved
 */
export function isSaved(id: string): boolean {
  return getSavedItems().some((item) => item.id === id);
}

/**
 * Add item to saved list
 */
export function addSavedItem(id: string, type: SavedItemType, name: string, meta: SavedItemMeta = {}): void {
  const items = getSavedItems();
  if (!items.find((item) => item.id === id)) {
    items.push({
      id,
      type,
      name,
      timestamp: Date.now(),
      ...meta,
    });
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    notifySavedItemsUpdated();
  }
}

/**
 * Remove item from saved list
 */
export function removeSavedItem(id: string): void {
  const items = getSavedItems().filter((item) => item.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  notifySavedItemsUpdated();
}

/**
 * Toggle saved state
 */
export function toggleSaved(
  id: string,
  type: SavedItemType,
  name: string,
  meta: SavedItemMeta = {}
): boolean {
  if (isSaved(id)) {
    removeSavedItem(id);
    return false;
  } else {
    addSavedItem(id, type, name, meta);
    return true;
  }
}

/**
 * Get saved items of specific type
 */
export function getSavedItemsByType(type: SavedItemType): SavedItem[] {
  return getSavedItems().filter((item) => item.type === type);
}

/**
 * Clear all saved items
 */
export function clearAllSavedItems(): void {
  localStorage.removeItem(STORAGE_KEY);
  notifySavedItemsUpdated();
}

export function subscribeToSavedItems(listener: () => void): () => void {
  window.addEventListener(SAVED_ITEMS_EVENT, listener);
  window.addEventListener("storage", listener);
  return () => {
    window.removeEventListener(SAVED_ITEMS_EVENT, listener);
    window.removeEventListener("storage", listener);
  };
}

/** Puts back an item removed by mistake (undo), keeping its original details and date. */
export function restoreSavedItem(item: SavedItem): void {
  const items = getSavedItems();
  if (items.some((i) => i.id === item.id)) return;
  items.push(item);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  notifySavedItemsUpdated();
}
