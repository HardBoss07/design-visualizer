import { describe, expect, it } from 'vitest';
import { PRESETS } from '@/styles/registry';
import { CATEGORIES } from '@/types/theme';

describe('preset catalog registry', () => {
  it('groups PRESETS contiguously by CATEGORIES with sequential numbers', () => {
    expect(PRESETS.length).toBeGreaterThan(0);

    const seen = new Set<string>();
    let lastCategoryIndex = -1;

    PRESETS.forEach((preset, index) => {
      const expectedNumber = String(index + 1).padStart(2, '0');
      expect(preset.number, `number mismatch at ${preset.id}`).toBe(expectedNumber);
      expect(preset.name, `name prefix mismatch at ${preset.id}`).toMatch(
        new RegExp(`^${expectedNumber}\\.\\s`),
      );

      const categoryIndex = CATEGORIES.indexOf(preset.category);
      expect(categoryIndex, `unknown category ${preset.category}`).toBeGreaterThanOrEqual(0);
      expect(categoryIndex, `category order regressed at ${preset.id}`).toBeGreaterThanOrEqual(
        lastCategoryIndex,
      );
      lastCategoryIndex = categoryIndex;

      expect(seen.has(preset.id), `duplicate id ${preset.id}`).toBe(false);
      seen.add(preset.id);
    });

    const indices = new Map<string, number[]>();
    PRESETS.forEach((preset, index) => {
      const list = indices.get(preset.category) ?? [];
      list.push(index);
      indices.set(preset.category, list);
    });
    for (const [category, list] of indices) {
      for (let i = 1; i < list.length; i += 1) {
        expect(list[i], `${category} is not contiguous`).toBe(list[i - 1] + 1);
      }
    }

    for (const category of CATEGORIES) {
      expect(indices.has(category), `missing category ${category}`).toBe(true);
    }
  });
});
