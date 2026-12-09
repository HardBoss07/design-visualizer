import { isPlainObject } from '@/lib/merge-tokens';
import type { SavedCustomTheme, SavedThemesBackup } from './types';
import { isSavedCustomTheme, isStringArray } from './validation';

/**
 * Serialize starred preset IDs and saved custom themes into a portable JSON backup string.
 */
export function serializeSavedThemesBackup(
  starredPresetIds: readonly string[],
  savedCustomThemes: readonly SavedCustomTheme[],
): string {
  const payload: SavedThemesBackup = {
    version: 1,
    exportedAt: new Date().toISOString(),
    starredPresetIds: [...new Set(starredPresetIds)],
    savedCustomThemes: [...savedCustomThemes],
  };
  return JSON.stringify(payload, null, 2);
}

/**
 * Parse and validate an imported saved-themes JSON backup payload.
 */
export function parseSavedThemesBackup(rawJson: string): {
  starredPresetIds: string[];
  savedCustomThemes: SavedCustomTheme[];
} | null {
  try {
    const parsed: unknown = JSON.parse(rawJson);
    if (!isPlainObject(parsed)) return null;
    const starred = isStringArray(parsed.starredPresetIds)
      ? [...new Set(parsed.starredPresetIds)]
      : [];
    const custom = Array.isArray(parsed.savedCustomThemes)
      ? parsed.savedCustomThemes.filter(isSavedCustomTheme)
      : [];
    if (!Array.isArray(parsed.starredPresetIds) && !Array.isArray(parsed.savedCustomThemes)) {
      return null;
    }
    return {
      starredPresetIds: starred,
      savedCustomThemes: custom,
    };
  } catch {
    return null;
  }
}

/**
 * Merge imported starred IDs and custom themes with existing local entries without duplicates.
 */
export function mergeSavedThemesBackup(
  existingStarred: readonly string[],
  existingThemes: readonly SavedCustomTheme[],
  incoming: { starredPresetIds: readonly string[]; savedCustomThemes: readonly SavedCustomTheme[] },
): { starredPresetIds: string[]; savedCustomThemes: SavedCustomTheme[] } {
  const mergedStarred = [...new Set([...existingStarred, ...incoming.starredPresetIds])];
  const byId = new Map(existingThemes.map((item) => [item.id, item]));
  for (const theme of incoming.savedCustomThemes) {
    byId.set(theme.id, theme);
  }
  return {
    starredPresetIds: mergedStarred,
    savedCustomThemes: [...byId.values()],
  };
}
