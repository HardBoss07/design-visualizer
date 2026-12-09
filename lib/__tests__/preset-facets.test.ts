import { describe, expect, it } from 'vitest';
import {
  classifyAccentColor,
  classifyBaseColor,
  classifyCaseMood,
  classifyCorners,
  classifyFontStyle,
  derivePresetFacets,
  parseEraBucket,
} from '@/lib/preset-facets';
import { makePreset, NO_MATERIAL, NO_TEXTURE } from './helpers/preset-fixture';

describe('preset facet derivation', () => {
  it.each([
    ['#ffffff', '#ffffff', 'white-light'],
    ['#f2ead3', '#faf5e6', 'cream-warm'],
    ['#c0c0c0', '#d4d4d4', 'grey-silver'],
    ['#111111', '#1a1a1a', 'black-dark'],
    ['#1d4e89', '#2563eb', 'blue'],
    ['#1f8a61', '#22c55e', 'green'],
    ['#c2412d', '#e32219', 'red-warm'],
    ['#6d28d9', '#7c3aed', 'purple'],
  ])('classifies base color %s / %s as %s', (page, surface, expected) => {
    expect(classifyBaseColor(page, surface)).toBe(expected);
  });

  it.each([
    ['#e32219', 'red'],
    ['#ff7a00', 'orange'],
    ['#f2b705', 'yellow-gold'],
    ['#00a86b', 'green'],
    ['#00bcd4', 'cyan-teal'],
    ['#1d4e89', 'blue'],
    ['#7c3aed', 'purple-violet'],
    ['#ec4899', 'pink'],
    ['#111111', 'monochrome'],
    ['#c0c0c0', 'monochrome'],
  ])('classifies accent %s as %s', (color, expected) => {
    expect(classifyAccentColor(color)).toBe(expected);
  });

  it.each([
    ['1972-1979', '1950s-1970s'],
    ['c. 1880 - 1920', 'pre-1950'],
    ['2019-present', 'modern'],
    ['1980s-1990s', '1980s-1990s'],
    ['2001-2009', '2000s-2010s'],
    ['12th-15th Century', 'pre-1950'],
    ['2020s', 'modern'],
    ['c. 4th - 15th Century', 'pre-1950'],
    ['2030s-Future', 'modern'],
    ['Cold War-Present', '1950s-1970s'],
    ['timeless', 'pre-1950'],
  ])('parses era %s into %s', (era, expected) => {
    expect(parseEraBucket(era)).toBe(expected);
  });

  it('classifies font stacks and headline casing', () => {
    expect(classifyFontStyle("'Inter', sans-serif", "'Inter', sans-serif")).toBe('sans');
    expect(classifyFontStyle("'Georgia', serif", "'Georgia', serif")).toBe('serif');
    expect(classifyFontStyle("'IBM Plex Mono', monospace", "'IBM Plex Mono', monospace")).toBe(
      'mono',
    );
    expect(classifyFontStyle("'Bebas Neue', sans-serif", "'Inter', sans-serif")).toBe('display');
    expect(classifyCaseMood('uppercase', '-0.02em')).toBe('uppercase-technical');
    expect(classifyCaseMood('none', '0em')).toBe('mixed-editorial');
  });

  it('classifies card corner geometry', () => {
    const radius = { tl: '0px', tr: '0px', br: '0px', bl: '0px' };
    expect(classifyCorners(radius, 'custom')).toBe('sharp');
    expect(classifyCorners({ tl: '8px', tr: '8px', br: '8px', bl: '8px' }, 'custom')).toBe(
      'rounded',
    );
    expect(classifyCorners({ tl: '999px', tr: '999px', br: '999px', bl: '999px' }, 'custom')).toBe(
      'pill',
    );
    expect(classifyCorners(radius, 'chamfer')).toBe('cut');
    expect(classifyCorners(radius, 'notched')).toBe('cut');
  });

  it('classifies surface finish and ornament presence', () => {
    const flat = makePreset({
      card: { shadow: 'none' },
      texture: NO_TEXTURE,
      surfaceMaterial: NO_MATERIAL,
    });
    expect(derivePresetFacets(flat).surface).toBe('flat-clean');

    const elevated = makePreset({
      card: { shadow: '0 8px 20px rgba(0,0,0,0.25)' },
      texture: NO_TEXTURE,
      surfaceMaterial: NO_MATERIAL,
    });
    expect(derivePresetFacets(elevated).surface).toBe('elevated-shadow');

    const textured = makePreset({
      card: { shadow: 'none' },
      texture: { kind: 'paper', opacity: 0.3 },
      surfaceMaterial: NO_MATERIAL,
    });
    expect(derivePresetFacets(textured).surface).toBe('textured');

    const glass = makePreset({
      card: { shadow: 'none' },
      texture: NO_TEXTURE,
      surfaceMaterial: {
        backdropBlur: 'blur(12px)',
        stageGradient: 'linear-gradient(180deg, #fff 0%, #000 100%)',
        surfaceGradient: 'none',
      },
    });
    expect(derivePresetFacets(glass).surface).toBe('glass-gradient');

    expect(derivePresetFacets(makePreset({ ornamentId: 'none' })).ornament).toBe('pure');
    expect(derivePresetFacets(makePreset({ ornamentId: 'hazard-stripe' })).ornament).toBe(
      'ornamented',
    );
  });

  it('classifies mood from category, vibe copy, and motifs', () => {
    expect(
      derivePresetFacets(
        makePreset({ category: 'Hardware & Instruments', vibe: 'industrial control panel' }),
      ).vibe,
    ).toBe('industrial');
    expect(
      derivePresetFacets(makePreset({ category: 'Retro OS & Broadcast', vibe: 'arcade CRT' })).vibe,
    ).toBe('retro');
    expect(
      derivePresetFacets(
        makePreset({ category: 'Speculative & Subcultural', vibe: 'cyberpunk future' }),
      ).vibe,
    ).toBe('futuristic');
    expect(
      derivePresetFacets(
        makePreset({ category: 'Contemporary & Tactile', vibe: 'soft clay material' }),
      ).vibe,
    ).toBe('tactile-craft');
    expect(
      derivePresetFacets(
        makePreset({ category: 'Modernist & Avant-Garde', vibe: 'raw concrete brutalist' }),
      ).vibe,
    ).toBe('brutalist');
    expect(
      derivePresetFacets(
        makePreset({ category: 'Modernist & Avant-Garde', vibe: 'minimal geometric grid' }),
      ).vibe,
    ).toBe('editorial');
    expect(
      derivePresetFacets(
        makePreset({
          category: 'Corporate & Civic',
          vibe: 'clean functional system',
          motifs: [],
        }),
      ).vibe,
    ).toBe('minimal');
  });
});
