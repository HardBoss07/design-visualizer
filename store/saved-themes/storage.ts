import type { SavedCustomTheme, StorageWriteResult } from './types';
import { isSavedCustomTheme, isStringArray } from './validation';

export const STARRED_PRESETS_STORAGE_KEY = 'dv:starred-presets:v1';
export const SAVED_THEMES_STORAGE_KEY = 'dv:saved-custom-themes:v1';

function canUseStorage(): boolean {
  return typeof window !== 'undefined' && typeof window.localStorage !== 'undefined';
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
