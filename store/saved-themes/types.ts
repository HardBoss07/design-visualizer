import type { DeepPartial, Polarity, ThemeTokens } from '@/types/theme';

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

/** Outcome of a `localStorage` write attempt. */
export interface StorageWriteResult {
  ok: boolean;
  error: 'quota' | 'security' | 'unknown' | null;
  message: string;
}
