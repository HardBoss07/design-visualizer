import { nudgeReadableBackground, selectReadableInk } from '@/lib/color-contrast';
import { clampNumber, lightnessOf, setLightness } from '@/lib/color-oklch';
import type { Polarity, ThemeColors } from '@/types/theme';

function isOnWrongSide(color: string, target: Polarity): boolean {
  const lightness = lightnessOf(color);
  return target === 'dark' ? lightness >= 0.5 : lightness < 0.5;
}

function invertSurfaceLayer(
  original: string,
  target: Polarity,
  pageL: number,
  offset: number,
  flipped: boolean,
): string {
  if (!flipped && !isOnWrongSide(original, target)) return original;
  const lightness = target === 'dark' ? pageL + offset : pageL - offset;
  return setLightness(original, clampNumber(lightness, 0, 1));
}

function invertAccentTone(
  color: string,
  target: Polarity,
  flipped: boolean,
  darkBounds: readonly [number, number, number],
  lightBounds: readonly [number, number, number],
): string {
  if (!flipped) return color;
  const current = lightnessOf(color);
  const [darkFloor, darkMin, darkMax] = darkBounds;
  const [lightCeil, lightMin, lightMax] = lightBounds;
  const nextL =
    target === 'dark'
      ? clampNumber(Math.max(current, darkFloor), darkMin, darkMax)
      : clampNumber(Math.min(current, lightCeil), lightMin, lightMax);
  return setLightness(color, nextL);
}

export function resolvePageLightness(
  pageLightness: number,
  target: Polarity,
  flipped: boolean,
): number {
  const base = flipped ? 1 - pageLightness : pageLightness;
  return target === 'dark' ? clampNumber(base, 0.05, 0.12) : clampNumber(base, 0.9, 0.97);
}

export function buildInvertedColors(
  source: ThemeColors,
  target: Polarity,
  pageL: number,
  flipped: boolean,
): ThemeColors {
  const initial: ThemeColors = {
    ...source,
    page: setLightness(source.page, pageL),
    surface: invertSurfaceLayer(source.surface, target, pageL, 0.06, flipped),
    surfaceAlt: invertSurfaceLayer(source.surfaceAlt, target, pageL, 0.11, flipped),
    inset: flipped
      ? setLightness(source.inset, target === 'dark' ? Math.max(0.02, pageL - 0.04) : 0.14)
      : source.inset,
    textPrimary: flipped
      ? setLightness(source.textPrimary, target === 'dark' ? 0.95 : 0.13)
      : source.textPrimary,
    textSecondary: flipped
      ? setLightness(source.textSecondary, target === 'dark' ? 0.72 : 0.4)
      : source.textSecondary,
    textInverse: flipped
      ? setLightness(source.textInverse, target === 'dark' ? 0.08 : 0.96)
      : source.textInverse,
    border: flipped ? setLightness(source.border, target === 'dark' ? 0.36 : 0.24) : source.border,
    accentPrimary: invertAccentTone(
      source.accentPrimary,
      target,
      flipped,
      [0.68, 0.62, 0.9],
      [0.5, 0.28, 0.55],
    ),
    accentSecondary: invertAccentTone(
      source.accentSecondary,
      target,
      flipped,
      [0.62, 0.55, 0.86],
      [0.48, 0.24, 0.55],
    ),
    accentHighlight: invertAccentTone(
      source.accentHighlight,
      target,
      flipped,
      [0.7, 0.6, 0.92],
      [0.52, 0.28, 0.6],
    ),
    success: flipped
      ? setLightness(source.success, target === 'dark' ? 0.72 : 0.42)
      : source.success,
    warning: flipped
      ? setLightness(source.warning, target === 'dark' ? 0.78 : 0.5)
      : source.warning,
    danger: flipped ? setLightness(source.danger, target === 'dark' ? 0.7 : 0.44) : source.danger,
  };

  const ink = selectReadableInk(initial.textPrimary, [initial.page, initial.surface]);
  return {
    ...initial,
    page: nudgeReadableBackground(initial.page, ink),
    surface: nudgeReadableBackground(initial.surface, ink),
    textPrimary: ink,
  };
}
