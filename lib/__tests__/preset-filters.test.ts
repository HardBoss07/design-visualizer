import { describe, expect, it } from 'vitest';
import { derivePresetFacets } from '@/lib/preset-facets';
import {
  constrainRandomTheme,
  EMPTY_QUICK_FILTERS,
  filterPresetsByFacets,
  hasActiveQuickFilters,
  pickConstrainedPreset,
  type QuickFilters,
} from '@/lib/preset-filters';
import { generateRandomTheme } from '@/lib/random-theme';
import { PRESETS } from '@/styles/registry';
import type { ThemePreset } from '@/types/theme';
import { makePreset, NO_TEXTURE } from './helpers/preset-fixture';

describe('quick filter selection and constrained random generation', () => {
  const filters: QuickFilters = {
    mode: 'dark',
    baseColor: 'black-dark',
    accentColor: 'cyan-teal',
    category: 'any',
    era: 'any',
    vibe: 'any',
    fontStyle: 'mono',
    caseMood: 'uppercase-technical',
    corners: 'cut',
    surface: 'glass-gradient',
    ornament: 'ornamented',
  };

  const matching = makePreset({
    name: 'Matching Filter Fixture',
    polarity: 'dark',
    colors: { page: '#111111', surface: '#1a1a1a', accentPrimary: '#00bcd4' },
    typography: {
      display: "'IBM Plex Mono', monospace",
      body: "'IBM Plex Mono', monospace",
      headlineTransform: 'uppercase',
      headlineTracking: '-0.02em',
    },
    card: {
      radius: { tl: '0px', tr: '0px', br: '0px', bl: '0px' },
      cornerShape: 'chamfer',
      shadow: '0 8px 24px rgba(0,0,0,0.4)',
    },
    texture: NO_TEXTURE,
    surfaceMaterial: {
      backdropBlur: 'blur(8px)',
      stageGradient: 'linear-gradient(180deg, #111 0%, #000 100%)',
      surfaceGradient: 'none',
    },
    ornamentId: 'hazard-stripe',
  });

  it('filters by every active facet and preserves empty filters', () => {
    expect(hasActiveQuickFilters(EMPTY_QUICK_FILTERS)).toBe(false);
    expect(hasActiveQuickFilters(filters)).toBe(true);
    expect(filterPresetsByFacets([matching, makePreset()], filters)).toEqual([matching]);
    expect(filterPresetsByFacets([matching, makePreset()], EMPTY_QUICK_FILTERS)).toHaveLength(2);
  });

  it('picks a different matching preset when more than one match exists', () => {
    const second: ThemePreset = { ...matching, name: 'Second Matching Fixture' };
    const firstPick = pickConstrainedPreset([matching, second], filters, matching.id, () => 0);
    expect(firstPick?.id).toBe(second.id);
    expect(pickConstrainedPreset([matching], filters, matching.id)?.id).toBe(matching.id);
    expect(
      pickConstrainedPreset([matching], { ...filters, accentColor: 'pink' }, matching.id),
    ).toBeNull();
  });

  it('clamps generated token groups so the result satisfies every active filter', () => {
    const matches = filterPresetsByFacets([matching], filters);
    const generated = generateRandomTheme(matches, undefined, 'aaaaaaaaaa');
    const constrained = constrainRandomTheme(generated, filters, matches);
    const facets = derivePresetFacets(constrained);

    expect(facets.mode).toBe(filters.mode);
    expect(facets.baseColor).toBe(filters.baseColor);
    expect(facets.accentColor).toBe(filters.accentColor);
    expect(facets.fontStyle).toBe(filters.fontStyle);
    expect(facets.caseMood).toBe(filters.caseMood);
    expect(facets.corners).toBe(filters.corners);
    expect(facets.surface).toBe(filters.surface);
    expect(facets.ornament).toBe(filters.ornament);
  });

  it('never mutates catalog presets while constraining', () => {
    const before = JSON.stringify(PRESETS);
    const matches = filterPresetsByFacets([matching], filters);
    constrainRandomTheme(generateRandomTheme(matches, undefined, 'bbbbbbbbbb'), filters, matches);
    expect(JSON.stringify(PRESETS)).toBe(before);
  });
});
