export const SAVED_ITEMS_KEY = "savedItems";

export type SavedItemIds = string[];

export function getSavedItemIds(): SavedItemIds {
  try {
    const saved = localStorage.getItem(SAVED_ITEMS_KEY);
    const parsed: unknown = saved ? JSON.parse(saved) : [];
    return Array.isArray(parsed)
      ? parsed.filter((id): id is string => typeof id === "string")
      : [];
  } catch {
    return [];
  }
}

export function isItemSaved(itemId: string): boolean {
  return getSavedItemIds().includes(itemId);
}

export function setItemSaved(itemId: string, saved: boolean): void {
  const ids = getSavedItemIds();
  const nextIds = saved
    ? Array.from(new Set([...ids, itemId]))
    : ids.filter((id) => id !== itemId);

  localStorage.setItem(SAVED_ITEMS_KEY, JSON.stringify(nextIds));
  window.dispatchEvent(new CustomEvent(SAVED_ITEMS_KEY));
}
