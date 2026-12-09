import type { Category, ThemePreset } from '@/types/theme';
import { CATEGORIES } from '@/types/theme';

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

/**
 * Validate preset ordering, unique IDs, category totals, and safe card geometry.
 *
 * @param presets Normalized catalog presets.
 * @param expectedCount Expected total preset count.
 * @param expectedCategoryCounts Expected preset count per category.
 * @throws Error when any invariant fails.
 */
export function assertPresetCatalog(
  presets: readonly ThemePreset[],
  expectedCount: number,
  expectedCategoryCounts: Readonly<Record<Category, number>>,
): void {
  if (presets.length !== expectedCount) {
    throw new Error(`Preset registry expected ${expectedCount} styles, found ${presets.length}.`);
  }
  const ids = new Set<string>();
  presets.forEach((preset, index) => {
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
    const actual = presets.filter((preset) => preset.category === category).length;
    const expected = expectedCategoryCounts[category];
    if (actual !== expected) {
      throw new Error(`Category ${category} expected ${expected} presets, found ${actual}.`);
    }
  }
}
