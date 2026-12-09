import { isPlainObject } from '@/lib/merge-tokens';
import type { SavedCustomTheme } from './types';

export function isStringArray(value: unknown): value is string[] {
  return Array.isArray(value) && value.every((item) => typeof item === 'string');
}

export function isSwatchTuple(value: unknown): value is [string, string, string, string, string] {
  return (
    Array.isArray(value) &&
    value.length === 5 &&
    value.every((item) => typeof item === 'string' && item.length > 0)
  );
}

export function isSavedCustomTheme(value: unknown): value is SavedCustomTheme {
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
