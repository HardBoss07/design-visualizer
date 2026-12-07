import { HARDWARE_PRESETS } from '@/styles/presets/hardware';
import { PRINT_PRESETS } from '@/styles/presets/print';
import { RETRO_PRESETS } from '@/styles/presets/retro';
import { TACTILE_PRESETS } from '@/styles/presets/tactile';
import { ESOTERIC_PRESETS } from '@/styles/presets/esoteric';
import { ORIGINAL_ORNAMENT_IDS, ornamentById } from '@/styles/presets/ornaments';
import { NO_ORNAMENT } from '@/types/theme';
import type { Category, ThemePreset } from '@/types/theme';
import { CATEGORIES } from '@/types/theme';

export const EXPECTED_PRESET_COUNT = 100;

const AUTHORED: ThemePreset[] = [
  ...HARDWARE_PRESETS,
  ...PRINT_PRESETS,
  ...RETRO_PRESETS,
  ...TACTILE_PRESETS,
  ...ESOTERIC_PRESETS,
];

/**
 * Presets whose authored ornament was decorative clutter rather than an
 * authentic physical/OS artifact. They stay explicitly clean so exports and
 * the preview agree that trinkets are off for these styles.
 */
const CLEAN_ORNAMENT_IDS: ReadonlySet<string> = new Set([
  'art-deco-1925',
  'frutiger-metro',
  'cyberpunk-netrunner',
  'braun-functionalism',
  'teenage-op1',
  'nixie-bakelite',
  'punch-card-ibm',
  'illuminated-rubric',
  'celestial-astrolabe',
  'gallery-placard',
  'cyanotype-1842',
  'biometric-passport',
  'cdj-mixer',
  'linear-craft',
  'admiralty-chart',
  'bento-apple',
  'material-you',
  'fluent-mica',
  'memphis-milano',
  'pop-art-benday',
  'neo-brutalism',
  'dichroic-foil',
  'mediterranean-terracotta',
  'scandinavian-linen',
]);

/** Attach only an authentic ornament; strip forced or cross-assigned ones. */
function withAuthoredOrnament(preset: ThemePreset): ThemePreset {
  if (CLEAN_ORNAMENT_IDS.has(preset.id)) {
    return preset.ornament.id === 'none' ? preset : { ...preset, ornament: NO_ORNAMENT };
  }
  if (preset.ornament.id !== 'none') return preset;
  const ornamentId = ORIGINAL_ORNAMENT_IDS[preset.id];
  return ornamentId ? { ...preset, ornament: ornamentById(ornamentId) } : preset;
}

/** Exact sequential order 01 → 100 regardless of category barrel order. */
export const PRESETS: ThemePreset[] = AUTHORED.map(withAuthoredOrnament).sort((a, b) =>
  a.number.localeCompare(b.number, 'en', { numeric: true }),
);

export const PRESET_COUNT = PRESETS.length;

export type CategoryFilter = Category | 'all';

export interface CategorySummary {
  category: CategoryFilter;
  label: string;
  count: number;
}

export const CATEGORY_SUMMARIES: CategorySummary[] = [
  { category: 'all', label: 'All styles', count: PRESET_COUNT },
  ...CATEGORIES.map((category) => ({
    category,
    label: category,
    count: PRESETS.filter((preset) => preset.category === category).length,
  })),
];

export const EXPECTED_CATEGORY_COUNTS: Readonly<Record<Category, number>> = {
  'Hardware & Tech': 18,
  'Print & Editorial': 21,
  'Retro & Subculture': 25,
  'Tactile & Material': 22,
  'Esoteric & Fringe': 14,
};

const PRESET_INDEX = new Map(PRESETS.map((preset) => [preset.id, preset]));

export function getPresetById(id: string): ThemePreset {
  return PRESET_INDEX.get(id) ?? PRESETS[0];
}

export function findPresetById(id: string): ThemePreset | undefined {
  return PRESET_INDEX.get(id);
}

export function presetIndex(id: string): number {
  const index = PRESETS.findIndex((preset) => preset.id === id);
  return index < 0 ? 0 : index;
}

export function filterPresets(category: CategoryFilter, query: string): ThemePreset[] {
  const needle = query.trim().toLowerCase();
  return PRESETS.filter((preset) => {
    if (category !== 'all' && preset.category !== category) return false;
    if (!needle) return true;
    const haystack = [
      preset.name,
      preset.id,
      preset.category,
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

export function neighbouringPreset(id: string, direction: 1 | -1): ThemePreset {
  const index = presetIndex(id);
  return PRESETS[(index + direction + PRESETS.length) % PRESETS.length];
}

export function randomPresetId(excludeId?: string): string {
  if (PRESETS.length < 2) return PRESETS[0].id;
  let index = Math.floor(Math.random() * PRESETS.length);
  if (PRESETS[index].id === excludeId) index = (index + 1) % PRESETS.length;
  return PRESETS[index].id;
}

const MAX_CARD_RADIUS = 32;

function assertCardRadius(preset: ThemePreset): void {
  const { radius } = preset.tokens.geometry.card;
  for (const corner of [radius.tl, radius.tr, radius.br, radius.bl]) {
    const parsed = Number.parseFloat(corner);
    if (!Number.isFinite(parsed) || parsed < 0 || parsed > MAX_CARD_RADIUS) {
      throw new Error(
        `Preset ${preset.number} (${preset.id}) has card radius ${corner}; maximum is ${MAX_CARD_RADIUS}px.`,
      );
    }
  }
}

/** Guard against silent drops, merges, gaps, duplicates or unsafe geometry. */
export function assertPresetRegistry(): void {
  if (PRESETS.length !== EXPECTED_PRESET_COUNT) {
    throw new Error(
      `Preset registry expected ${EXPECTED_PRESET_COUNT} styles, found ${PRESETS.length}.`,
    );
  }
  const ids = new Set<string>();
  PRESETS.forEach((preset, index) => {
    const expectedNumber = String(index + 1).padStart(2, '0');
    if (preset.number !== expectedNumber) {
      throw new Error(
        `Preset sequence gap at index ${index}: expected #${expectedNumber}, found #${preset.number} (${preset.id}).`,
      );
    }
    if (ids.has(preset.id)) throw new Error(`Duplicate preset id: ${preset.id}`);
    ids.add(preset.id);
    assertCardRadius(preset);
  });
  for (const category of CATEGORIES) {
    const actual = PRESETS.filter((preset) => preset.category === category).length;
    const expected = EXPECTED_CATEGORY_COUNTS[category];
    if (actual !== expected) {
      throw new Error(`Category ${category} expected ${expected} presets, found ${actual}.`);
    }
  }
}

assertPresetRegistry();
