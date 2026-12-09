import { isPlainObject } from '@/lib/merge-tokens';
import type { DeepPartial, Polarity, ThemeTokens } from '@/types/theme';

export const STARRED_PRESETS_STORAGE_KEY = 'dv:starred-presets:v1';
export const SAVED_THEMES_STORAGE_KEY = 'dv:saved-custom-themes:v1';

/** Named custom theme snapshot persisted in browser `localStorage`. */
export interface SavedCustomTheme {
  id: string;
  name: string;
  createdAt: string;
  updatedAt: string;
  baseStyle: string;
  polarity: Polarity;
  overrides: DeepPartial<ThemeTokens>;
  previewSwatches: [string, string, string, string, string];
}

/** Portable JSON backup envelope for starred presets and saved custom themes. */
export interface SavedThemesBackup {
  version: 1;
  exportedAt: string;
  starredPresetIds: string[];
  savedCustomThemes: SavedCustomTheme[];
}

function canUseStorage(): boolean {
  return typeof window !== 'undefined' && typeof window.localStorage !== 'undefined';
}

/** Outcome of a `localStorage` write attempt. */
export interface StorageWriteResult {
  ok: boolean;
  error: 'quota' | 'security' | 'unknown' | null;
  message: string;
}

const WRITE_OK: StorageWriteResult = { ok: true, error: null, message: '' };

function describeStorageError(error: unknown): StorageWriteResult {
  if (error instanceof DOMException) {
    if (error.name === 'QuotaExceededError' || error.name === 'NS_ERROR_DOM_QUOTA_REACHED') {
      return {
        ok: false,
        error: 'quota',
        message:
          'Browser storage is full. Export a JSON backup, then remove saved themes to free space.',
      };
    }
    if (error.name === 'SecurityError') {
      return {
        ok: false,
        error: 'security',
        message:
          'Browser storage is blocked in this context. Export a JSON backup to keep your themes.',
      };
    }
  }
  return {
    ok: false,
    error: 'unknown',
    message: 'Could not save to browser storage. Export a JSON backup to keep your work.',
  };
}

function writeStorage(key: string, value: string): StorageWriteResult {
  if (!canUseStorage()) return WRITE_OK;
  try {
    window.localStorage.setItem(key, value);
    return WRITE_OK;
  } catch (error) {
    return describeStorageError(error);
  }
}

function isStringArray(value: unknown): value is string[] {
  return Array.isArray(value) && value.every((item) => typeof item === 'string');
}

function isSwatchTuple(value: unknown): value is [string, string, string, string, string] {
  return (
    Array.isArray(value) &&
    value.length === 5 &&
    value.every((item) => typeof item === 'string' && item.length > 0)
  );
}

function isSavedCustomTheme(value: unknown): value is SavedCustomTheme {
  if (!isPlainObject(value)) return false;
  return (
    typeof value.id === 'string' &&
    value.id.length > 0 &&
    typeof value.name === 'string' &&
    value.name.trim().length > 0 &&
    typeof value.createdAt === 'string' &&
    typeof value.updatedAt === 'string' &&
    typeof value.baseStyle === 'string' &&
    value.baseStyle.length > 0 &&
    (value.polarity === 'light' || value.polarity === 'dark') &&
    isPlainObject(value.overrides) &&
    isSwatchTuple(value.previewSwatches)
  );
}

/**
 * Read starred preset IDs from `localStorage` with SSR and corruption guards.
 */
export function loadStarredPresetIds(): string[] {
  if (!canUseStorage()) return [];
  try {
    const raw = window.localStorage.getItem(STARRED_PRESETS_STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!isStringArray(parsed)) return [];
    return [...new Set(parsed)];
  } catch {
    return [];
  }
}

/**
 * Persist starred preset IDs to `localStorage`.
 *
 * @returns Write outcome, including a user-facing message on quota or security failures.
 */
export function saveStarredPresetIds(ids: readonly string[]): StorageWriteResult {
  return writeStorage(STARRED_PRESETS_STORAGE_KEY, JSON.stringify([...new Set(ids)]));
}

/**
 * Toggle a preset ID inside a starred preset list without mutating the source array.
 */
export function toggleStarredPresetId(ids: readonly string[], presetId: string): string[] {
  return ids.includes(presetId) ? ids.filter((id) => id !== presetId) : [...ids, presetId];
}

/**
 * Read saved custom theme snapshots from `localStorage` with SSR and schema guards.
 */
export function loadSavedCustomThemes(): SavedCustomTheme[] {
  if (!canUseStorage()) return [];
  try {
    const raw = window.localStorage.getItem(SAVED_THEMES_STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(isSavedCustomTheme);
  } catch {
    return [];
  }
}

/**
 * Persist saved custom theme snapshots to `localStorage`.
 *
 * @returns Write outcome, including a user-facing message on quota or security failures.
 */
export function saveSavedCustomThemes(themes: readonly SavedCustomTheme[]): StorageWriteResult {
  return writeStorage(SAVED_THEMES_STORAGE_KEY, JSON.stringify(themes));
}

/**
 * Extract the five key swatch colors (background, surface, text, primary, accent) from resolved tokens.
 */
export function extractPreviewSwatches(
  tokens: ThemeTokens,
): [string, string, string, string, string] {
  return [
    tokens.colors.page,
    tokens.colors.surface,
    tokens.colors.textPrimary,
    tokens.colors.accentPrimary,
    tokens.colors.accentSecondary,
  ];
}

function createThemeId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `custom-${crypto.randomUUID().slice(0, 8)}`;
  }
  return `custom-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
}

/**
 * Construct a new {@link SavedCustomTheme} snapshot record.
 */
export function createSavedCustomTheme(input: {
  name: string;
  baseStyle: string;
  polarity: Polarity;
  overrides: DeepPartial<ThemeTokens>;
  tokens: ThemeTokens;
}): SavedCustomTheme {
  const now = new Date().toISOString();
  const trimmedName = input.name.trim() || 'Untitled Custom Theme';
  return {
    id: createThemeId(),
    name: trimmedName,
    createdAt: now,
    updatedAt: now,
    baseStyle: input.baseStyle,
    polarity: input.polarity,
    overrides: input.overrides,
    previewSwatches: extractPreviewSwatches(input.tokens),
  };
}

/**
 * Rename an existing saved custom theme by ID.
 */
export function renameSavedCustomTheme(
  themes: readonly SavedCustomTheme[],
  id: string,
  nextName: string,
): SavedCustomTheme[] {
  const trimmed = nextName.trim();
  if (!trimmed) return [...themes];
  const now = new Date().toISOString();
  return themes.map((item) => (item.id === id ? { ...item, name: trimmed, updatedAt: now } : item));
}

/**
 * Remove a saved custom theme by ID.
 */
export function deleteSavedCustomTheme(
  themes: readonly SavedCustomTheme[],
  id: string,
): SavedCustomTheme[] {
  return themes.filter((item) => item.id !== id);
}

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
