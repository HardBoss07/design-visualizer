import { describe, expect, it } from 'vitest';
import {
  adjustTokens,
  colorToHex,
  contrastGrade,
  contrastRatio,
  lightnessOf,
  mapOklch,
  rgbToHex,
  withAlpha,
} from '@/lib/color-math';
import { getPresetById } from '@/styles/registry';

describe('color math boundaries and fallbacks', () => {
  it.each([
    [7, 'AAA'],
    [6.99, 'AA'],
    [4.5, 'AA'],
    [4.49, 'AA Large'],
    [3, 'AA Large'],
    [2.99, 'Fail'],
  ] as const)('classifies contrast ratio %s as %s', (ratio, expected) => {
    expect(contrastGrade(ratio)).toBe(expected);
  });

  it('falls back deterministically on unparseable CSS color strings', () => {
    expect(contrastRatio('not-a-color', '#ffffff')).toBe(1);
    expect(lightnessOf('not-a-color')).toBe(0.5);
    expect(colorToHex('not-a-color')).toBe('#000000');
    expect(mapOklch('not-a-color', (oklch) => ({ ...oklch, l: 0.2 }))).toBe('not-a-color');
  });

  it('preserves alpha hex8 formatting when alpha is below 1', () => {
    expect(rgbToHex({ r: 255, g: 0, b: 128, a: 0.5 })).toMatch(/^#[0-9a-f]{8}$/i);
    expect(withAlpha('#112233', 0.25)).toMatch(/^#112233[0-9a-f]{2}$/i);
    const shifted = mapOklch('rgba(20, 40, 80, 0.4)', (oklch) => ({ ...oklch, l: 0.5 }));
    expect(shifted).toMatch(/^#[0-9a-f]{8}$/i);
  });

  it('returns original tokens on neutral adjustTokens and clamps extreme OKLCH adjustments', () => {
    const swiss = getPresetById('swiss');
    expect(adjustTokens(swiss.tokens, { hue: 0, chroma: 1, contrast: 0 })).toBe(swiss.tokens);

    const adjusted = adjustTokens(swiss.tokens, { hue: 180, chroma: 4, contrast: 50 });
    expect(lightnessOf(adjusted.colors.page)).toBeGreaterThanOrEqual(0);
    expect(lightnessOf(adjusted.colors.page)).toBeLessThanOrEqual(1);
    expect(
      contrastRatio(adjusted.colors.textPrimary, adjusted.colors.surface),
    ).toBeGreaterThanOrEqual(1);
  });
});
