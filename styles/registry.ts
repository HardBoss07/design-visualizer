import { ANCIENT_PRESETS } from '@/styles/presets/ancient';
import { CONTEMPORARY_PRESETS } from '@/styles/presets/contemporary';
import { CORPORATE_PRESETS } from '@/styles/presets/corporate';
import { HARDWARE_PRESETS } from '@/styles/presets/hardware';
import { INDUSTRIAL_PRESETS } from '@/styles/presets/industrial';
import { MODERNIST_PRESETS } from '@/styles/presets/modernist';
import { RETRO_PRESETS } from '@/styles/presets/retro';
import { SPECULATIVE_PRESETS } from '@/styles/presets/speculative';
import { assertPresetCatalog } from '@/styles/registry-assert';
import {
  applyAuthoredOrnament,
  applyDisplayClearance,
  normalizePresetNumber,
} from '@/styles/registry-normalize';
import type { Category, ThemePreset } from '@/types/theme';
import { CATEGORIES, CATEGORY_FULL_NAMES } from '@/types/theme';

const PRESETS_BY_CATEGORY: Readonly<Record<Category, readonly ThemePreset[]>> = {
  'Ancient & Sacred': ANCIENT_PRESETS,
  'Industrial & Bureaucratic': INDUSTRIAL_PRESETS,
  'Modernist & Avant-Garde': MODERNIST_PRESETS,
  'Hardware & Instruments': HARDWARE_PRESETS,
  'Retro OS & Broadcast': RETRO_PRESETS,
  'Contemporary & Tactile': CONTEMPORARY_PRESETS,
  'Corporate & Civic': CORPORATE_PRESETS,
  'Speculative & Subcultural': SPECULATIVE_PRESETS,
};

const AUTHORED: ThemePreset[] = CATEGORIES.flatMap((category) => PRESETS_BY_CATEGORY[category]);

/** Authored preset count keyed by {@link Category}. */
export const EXPECTED_CATEGORY_COUNTS: Readonly<Record<Category, number>> = Object.fromEntries(
  CATEGORIES.map((category) => [category, PRESETS_BY_CATEGORY[category].length]),
) as Record<Category, number>;

/** Expected total number of presets across all categories. */
export const EXPECTED_PRESET_COUNT = AUTHORED.length;

/** Ordered, sequentially numbered catalog presets with resolved ornaments and clearance. */
export const PRESETS: ThemePreset[] = AUTHORED.map(applyAuthoredOrnament)
  .map(applyDisplayClearance)
  .map((preset, index) => normalizePresetNumber(preset, String(index + 1).padStart(2, '0')));

/** Total number of presets available in {@link PRESETS}. */
export const PRESET_COUNT = PRESETS.length;

/** Filter option selecting either one catalog category or all styles. */
export type CategoryFilter = Category | 'all';

/** Category summary entry displayed in the preset library filter bar. */
export interface CategorySummary {
  category: CategoryFilter;
  label: string;
  fullName: string;
  count: number;
}

/** Precomputed filter chip summaries for the all-styles view and every category. */
export const CATEGORY_SUMMARIES: CategorySummary[] = [
  {
    category: 'all',
    label: 'All styles',
    fullName: 'All Historical, Material & Digital Design Languages',
    count: PRESET_COUNT,
  },
  ...CATEGORIES.map((category) => ({
    category,
    label: category,
    fullName: CATEGORY_FULL_NAMES[category],
    count: PRESETS.filter((preset) => preset.category === category).length,
  })),
];

const PRESET_INDEX = new Map(PRESETS.map((preset) => [preset.id, preset]));

/**
 * Look up a preset by ID, falling back to the first preset when not found.
 *
 * @param id Preset identifier.
 * @returns Matching preset or `PRESETS[0]`.
 */
export function getPresetById(id: string): ThemePreset {
  return PRESET_INDEX.get(id) ?? PRESETS[0];
}

/**
 * Look up a preset by ID without falling back when absent.
 *
 * @param id Preset identifier.
 * @returns Matching preset or `undefined`.
 */
export function findPresetById(id: string): ThemePreset | undefined {
  return PRESET_INDEX.get(id);
}

/**
 * Find the zero-based catalog index of a preset ID, defaulting to `0` when absent.
 *
 * @param id Preset identifier.
 * @returns Zero-based index in {@link PRESETS}.
 */
export function presetIndex(id: string): number {
  return Math.max(
    0,
    PRESETS.findIndex((preset) => preset.id === id),
  );
}

/**
 * Filter catalog presets by category and free-text query across names, fonts, eras, and motifs.
 *
 * @param category Selected category filter or `'all'`.
 * @param query Search query text.
 * @returns Matching presets in catalog order.
 */
export function filterPresets(category: CategoryFilter, query: string): ThemePreset[] {
  const needle = query.trim().toLowerCase();
  return PRESETS.filter((preset) => {
    if (category !== 'all' && preset.category !== category) return false;
    if (!needle) return true;
    const haystack = [
      preset.name,
      preset.id,
      preset.category,
      CATEGORY_FULL_NAMES[preset.category],
      preset.era,
      preset.headline,
      preset.fontsLabel,
      ...preset.motifs,
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(needle);
  });
}

/**
 * Step forward or backward from a preset ID with wrap-around across the catalog.
 *
 * @param id Current preset identifier.
 * @param direction Step delta (`1` for next, `-1` for previous).
 * @returns Neighboring {@link ThemePreset}.
 */
export function neighbouringPreset(id: string, direction: 1 | -1): ThemePreset {
  const index = presetIndex(id);
  return PRESETS[(index + direction + PRESETS.length) % PRESETS.length];
}

/**
 * Pick a random catalog preset ID different from `excludeId`.
 *
 * @param excludeId Optional preset ID to avoid repeating.
 * @returns Selected preset ID.
 */
export function randomPresetId(excludeId?: string): string {
  if (PRESETS.length < 2) return PRESETS[0].id;
  let index = Math.floor(Math.random() * PRESETS.length);
  if (PRESETS[index].id === excludeId) index = (index + 1) % PRESETS.length;
  return PRESETS[index].id;
}

/**
 * Validate the live preset catalog invariants against expected counts and geometry bounds.
 *
 * @throws Error when any invariant fails.
 */
export function assertPresetRegistry(): void {
  assertPresetCatalog(PRESETS, EXPECTED_PRESET_COUNT, EXPECTED_CATEGORY_COUNTS);
}

assertPresetRegistry();
