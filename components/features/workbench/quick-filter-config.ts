import {
  ACCENT_COLOR_OPTIONS,
  BASE_COLOR_OPTIONS,
  CASE_MOOD_OPTIONS,
  CATEGORY_OPTIONS,
  CORNER_OPTIONS,
  ERA_OPTIONS,
  type FilterOption,
  FONT_STYLE_OPTIONS,
  ORNAMENT_OPTIONS,
  SURFACE_OPTIONS,
  VIBE_OPTIONS,
} from '@/lib/preset-facets';

export const BASE_SWATCH_COLORS: Record<string, string> = {
  'white-light': '#f8fafc',
  'cream-warm': '#f2ead3',
  'grey-silver': '#a8b0ba',
  'black-dark': '#111318',
  blue: '#1d4e89',
  green: '#1f8a61',
  'red-warm': '#c2412d',
  purple: '#6d28d9',
};

export const ACCENT_SWATCH_COLORS: Record<string, string> = {
  red: '#e32219',
  orange: '#f97316',
  'yellow-gold': '#eab308',
  green: '#16a34a',
  'cyan-teal': '#06b6d4',
  blue: '#2563eb',
  'purple-violet': '#7c3aed',
  pink: '#ec4899',
  monochrome: '#94a3b8',
};

const MODE_OPTIONS: readonly FilterOption<'light' | 'dark'>[] = [
  { value: 'light', label: 'Light mode' },
  { value: 'dark', label: 'Dark mode' },
];

function withAny<T extends string>(
  options: readonly FilterOption<T>[],
): readonly FilterOption<T | 'any'>[] {
  return [{ value: 'any', label: 'Any' }, ...options];
}

export const MODE_ANY = withAny(MODE_OPTIONS);
export const BASE_ANY = withAny(BASE_COLOR_OPTIONS);
export const ACCENT_ANY = withAny(ACCENT_COLOR_OPTIONS);
export const CATEGORY_ANY = withAny(CATEGORY_OPTIONS);
export const ERA_ANY = withAny(ERA_OPTIONS);
export const VIBE_ANY = withAny(VIBE_OPTIONS);
export const FONT_ANY = withAny(FONT_STYLE_OPTIONS);
export const CASE_ANY = withAny(CASE_MOOD_OPTIONS);
export const CORNER_ANY = withAny(CORNER_OPTIONS);
export const SURFACE_ANY = withAny(SURFACE_OPTIONS);
export const ORNAMENT_ANY = withAny(ORNAMENT_OPTIONS);
