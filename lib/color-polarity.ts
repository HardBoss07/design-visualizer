import { lightnessOf } from '@/lib/color-oklch';
import { buildInvertedColors, resolvePageLightness } from '@/lib/polarity/color-layers';
import { buildPaletteLookup, invertSurfaceMaterial } from '@/lib/polarity/gradient';
import { invertComponentGeometry, mapStateColor } from '@/lib/polarity/state-colors';
import type { Polarity, ThemeGeometry, ThemeTokens } from '@/types/theme';
import { COMPONENT_KEYS } from '@/types/theme';

/**
 * Invert token colors, component states, surface gradients, and texture tint in OKLCH space while
 * enforcing WCAG AA contrast between primary text and both page and card surfaces.
 *
 * @param tokens Source theme token tree.
 * @param target Target color-scheme polarity.
 * @returns New token tree calibrated for `target` polarity.
 */
export function invertPolarity(tokens: ThemeTokens, target: Polarity): ThemeTokens {
  const pageLightness = lightnessOf(tokens.colors.page);
  const flipped = (target === 'dark') !== pageLightness < 0.5;
  const pageL = resolvePageLightness(pageLightness, target, flipped);
  const colors = buildInvertedColors(tokens.colors, target, pageL, flipped);
  const palette = buildPaletteLookup(tokens.colors, colors);

  const geometry = {} as ThemeGeometry;
  for (const key of COMPONENT_KEYS) {
    geometry[key] = invertComponentGeometry(tokens.geometry[key], palette, flipped);
  }

  const texture = tokens.texture.color
    ? { ...tokens.texture, color: mapStateColor(tokens.texture.color, palette, flipped) }
    : tokens.texture;

  const surfaceMaterial = invertSurfaceMaterial(tokens.surfaceMaterial, palette, target, flipped);

  return {
    ...tokens,
    colors,
    geometry,
    texture,
    ...(surfaceMaterial ? { surfaceMaterial } : {}),
  };
}
