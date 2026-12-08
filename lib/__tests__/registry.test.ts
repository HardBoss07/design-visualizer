import assert from 'node:assert/strict';
import test from 'node:test';
import { PRESETS } from '@/styles/registry';
import { CATEGORIES } from '@/types/theme';

test('PRESETS are grouped contiguously by CATEGORIES with sequential numbers', () => {
  assert.ok(PRESETS.length > 0);

  const seen = new Set<string>();
  let lastCategoryIndex = -1;

  PRESETS.forEach((preset, index) => {
    const expectedNumber = String(index + 1).padStart(2, '0');
    assert.equal(preset.number, expectedNumber, `number mismatch at ${preset.id}`);
    assert.match(
      preset.name,
      new RegExp(`^${expectedNumber}\\.\\s`),
      `name prefix mismatch at ${preset.id}`,
    );

    const categoryIndex = CATEGORIES.indexOf(preset.category);
    assert.ok(categoryIndex >= 0, `unknown category ${preset.category}`);
    assert.ok(categoryIndex >= lastCategoryIndex, `category order regressed at ${preset.id}`);
    lastCategoryIndex = categoryIndex;

    assert.ok(!seen.has(preset.id), `duplicate id ${preset.id}`);
    seen.add(preset.id);
  });

  // Contiguous grouping: no category appears again after a later category started.
  const indices = new Map<string, number[]>();
  PRESETS.forEach((preset, index) => {
    const list = indices.get(preset.category) ?? [];
    list.push(index);
    indices.set(preset.category, list);
  });
  for (const [category, list] of indices) {
    for (let i = 1; i < list.length; i += 1) {
      assert.equal(list[i], list[i - 1] + 1, `${category} is not contiguous`);
    }
  }

  // Every category present.
  for (const category of CATEGORIES) {
    assert.ok(indices.has(category), `missing category ${category}`);
  }
});
