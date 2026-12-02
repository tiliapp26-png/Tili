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
}

const STORAGE_KEY = "tili_saved_items";

/**
 * Get all saved items from localStorage
 */
export function getSavedItems(): SavedItem[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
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
export function addSavedItem(id: string, type: SavedItemType, name: string): void {
  const items = getSavedItems();
  if (!items.find((item) => item.id === id)) {
    items.push({
      id,
      type,
      name,
      timestamp: Date.now(),
    });
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }
}

/**
 * Remove item from saved list
 */
export function removeSavedItem(id: string): void {
  const items = getSavedItems().filter((item) => item.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
}

/**
 * Toggle saved state
 */
export function toggleSaved(
  id: string,
  type: SavedItemType,
  name: string
): boolean {
  if (isSaved(id)) {
    removeSavedItem(id);
    return false;
  } else {
    addSavedItem(id, type, name);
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
}
