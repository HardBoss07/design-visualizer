import type { Oklch } from 'culori';
import { clampNumber, lightnessOf, mapOklch } from '@/lib/color-oklch';
import type { ColorAdjust, ThemeTokens } from '@/types/theme';

function rotateOklchColor(color: string, adjust: ColorAdjust): string {
  return mapOklch(color, (parsed: Oklch) => ({
    ...parsed,
    c: clampNumber((parsed.c ?? 0) * adjust.chroma, 0, 0.4),
    h: ((parsed.h ?? 0) + adjust.hue + 360) % 360,
  }));
}

function shiftInkContrast(
  color: string,
  adjust: ColorAdjust,
  pageL: number,
  darkPage: boolean,
  strength: number,
): string {
  const contrast = clampNumber(adjust.contrast, -100, 100) / 100;
  return mapOklch(color, (parsed: Oklch) => {
    const target = contrast >= 0 ? (darkPage ? 0.97 : 0.06) : pageL;
    const factor = Math.abs(contrast) * strength;
    return {
      ...parsed,
      l: clampNumber(parsed.l + (target - parsed.l) * factor, 0, 1),
      c: clampNumber((parsed.c ?? 0) * adjust.chroma, 0, 0.4),
      h: ((parsed.h ?? 0) + adjust.hue + 360) % 360,
    };
  });
}

/**
 * Apply OKLCH hue rotation, chroma scaling, and ink-to-page contrast push to theme tokens.
 *
 * @param tokens Resolved theme tokens.
 * @param adjust Color tuner slider offsets.
 * @returns Adjusted theme tokens (returns input reference when neutral).
 */
export function adjustTokens(tokens: ThemeTokens, adjust: ColorAdjust): ThemeTokens {
  if (adjust.hue === 0 && adjust.chroma === 1 && adjust.contrast === 0) return tokens;

  const pageL = lightnessOf(tokens.colors.page);
  const darkPage = pageL < 0.5;
  const recolor = (value: string) => rotateOklchColor(value, adjust);
  const inkShift = (value: string, strength: number) =>
    shiftInkContrast(value, adjust, pageL, darkPage, strength);

  const recolorGradient = (gradient: string): string =>
    !gradient || gradient === 'none'
      ? gradient
      : gradient.replace(/rgba?\([^)]+\)|hsla?\([^)]+\)|#[0-9a-f]{3,8}\b/gi, recolor);

  return {
    ...tokens,
    colors: {
      page: recolor(tokens.colors.page),
      surface: recolor(tokens.colors.surface),
      surfaceAlt: recolor(tokens.colors.surfaceAlt),
      inset: recolor(tokens.colors.inset),
      textPrimary: inkShift(tokens.colors.textPrimary, 1),
      textSecondary: inkShift(tokens.colors.textSecondary, 0.75),
      textInverse: recolor(tokens.colors.textInverse),
      accentPrimary: recolor(tokens.colors.accentPrimary),
      accentSecondary: recolor(tokens.colors.accentSecondary),
      accentHighlight: recolor(tokens.colors.accentHighlight),
      border: inkShift(tokens.colors.border, 0.6),
      success: recolor(tokens.colors.success),
      warning: recolor(tokens.colors.warning),
      danger: recolor(tokens.colors.danger),
    },
    ...(tokens.surfaceMaterial
      ? {
          surfaceMaterial: {
            backdropBlur: tokens.surfaceMaterial.backdropBlur,
            stageGradient: recolorGradient(tokens.surfaceMaterial.stageGradient),
            surfaceGradient: recolorGradient(tokens.surfaceMaterial.surfaceGradient),
          },
        }
      : {}),
  };
}
