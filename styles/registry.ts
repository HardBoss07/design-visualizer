import { ANCIENT_PRESETS } from '@/styles/presets/ancient';
import { CONTEMPORARY_PRESETS } from '@/styles/presets/contemporary';
import { CORPORATE_PRESETS } from '@/styles/presets/corporate';
import { HARDWARE_PRESETS } from '@/styles/presets/hardware';
import { INDUSTRIAL_PRESETS } from '@/styles/presets/industrial';
import { MODERNIST_PRESETS } from '@/styles/presets/modernist';
import { RETRO_PRESETS } from '@/styles/presets/retro';
import { SPECULATIVE_PRESETS } from '@/styles/presets/speculative';
import { ORIGINAL_ORNAMENT_IDS, ornamentById } from '@/styles/presets/ornaments';
import { NO_ORNAMENT } from '@/types/theme';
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

/** Canonical category order; each barrel keeps its internal order. */
const AUTHORED: ThemePreset[] = CATEGORIES.flatMap((category) => PRESETS_BY_CATEGORY[category]);

export const EXPECTED_CATEGORY_COUNTS: Readonly<Record<Category, number>> = Object.fromEntries(
  CATEGORIES.map((category) => [category, PRESETS_BY_CATEGORY[category].length]),
) as Record<Category, number>;

export const EXPECTED_PRESET_COUNT = AUTHORED.length;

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

function normalizePresetNumber(preset: ThemePreset, number: string): ThemePreset {
  const normalizedName = preset.name.replace(/^\s*\d+\.\s*/, `${number}. `);
  if (preset.number === number && preset.name === normalizedName) return preset;
  return { ...preset, number, name: normalizedName };
}

const SEVERE_DISPLAY_CLEARANCE_IDS: ReadonlySet<string> = new Set([
  'byzantine-mosaic',
  'baroque-rococo',
  'victorian-chromolithography',
  'ukiyo-e-woodblock',
  'biometric-passport',
  'cyanotype-1842',
  'security-guilloche',
  'japanese',
  'memphis-milano',
  'vignelli',
  'teenage-op1',
  'frutiger-metro',
  'mac-os-aqua',
  'tui',
  'flat-design-metro',
  'kintsugi-urushi',
  'solarpunk',
]);

const BORDERLINE_DISPLAY_CLEARANCE_IDS: ReadonlySet<string> = new Set([
  'admiralty-chart',
  'gallery-placard',
  'herbarium',
  'medical',
  'vinyl-test-press',
  'penguin-triband',
  'frutiger',
  'ibm-corporate-design',
  'arco-tdesign',
  'salesforce-slds',
  'atlassian-design-system',
  'ant-design',
  'geocities',
]);

function withDisplayClearance(preset: ThemePreset): ThemePreset {
  if (SEVERE_DISPLAY_CLEARANCE_IDS.has(preset.id)) {
    return {
      ...preset,
      tokens: {
        ...preset.tokens,
        typography: {
          ...preset.tokens.typography,
          displayLineHeight: preset.tokens.typography.displayLineHeight ?? '1.28',
          displayPaddingBottom: preset.tokens.typography.displayPaddingBottom ?? '0.35em',
        },
      },
    };
  }
  if (BORDERLINE_DISPLAY_CLEARANCE_IDS.has(preset.id)) {
    return {
      ...preset,
      tokens: {
        ...preset.tokens,
        typography: {
          ...preset.tokens.typography,
          displayLineHeight: preset.tokens.typography.displayLineHeight ?? '1.22',
          displayPaddingBottom: preset.tokens.typography.displayPaddingBottom ?? '0.22em',
        },
      },
    };
  }
  return preset;
}

/** Grouped by category in canonical CATEGORIES order, sequentially renumbered. */
export const PRESETS: ThemePreset[] = AUTHORED.map(withAuthoredOrnament)
  .map(withDisplayClearance)
  .map((preset, index) => normalizePresetNumber(preset, String(index + 1).padStart(2, '0')));

export const PRESET_COUNT = PRESETS.length;

export type CategoryFilter = Category | 'all';

export interface CategorySummary {
  category: CategoryFilter;
  label: string;
  fullName: string;
  count: number;
}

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
