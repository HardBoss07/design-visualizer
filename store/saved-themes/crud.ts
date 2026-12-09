import type { DeepPartial, Polarity, ThemeTokens } from '@/types/theme';
import type { SavedCustomTheme } from './types';

/** Extract the five key swatch colors (background, surface, text, primary, accent) from resolved tokens. */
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
