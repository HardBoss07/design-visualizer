import { converter, formatHex, formatHex8, parse, wcagContrast } from 'culori';
import type { Oklch } from 'culori';
import type { ColorAdjust, Polarity, ThemeColors, ThemeTokens } from '@/types/theme';

const toOklch = converter('oklch');

type OklchTransform = (color: Oklch) => Oklch;

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

/** Parse any CSS colour and rewrite it through OKLCH. Unknown syntax is untouched. */
export function mapOklch(input: string, transform: OklchTransform): string {
  const parsed = parse(input);
  if (!parsed) return input;
  const oklch = toOklch(parsed);
  if (!oklch) return input;
  const next = transform({ ...oklch, c: oklch.c ?? 0, h: oklch.h ?? 0 });
  const color = {
    ...next,
    mode: 'oklch' as const,
    l: clamp(next.l, 0, 1),
    c: clamp(next.c, 0, 0.4),
  };
  return color.alpha !== undefined && color.alpha < 1 ? formatHex8(color) : formatHex(color);
}

export function lightnessOf(color: string): number {
  const parsed = parse(color);
  if (!parsed) return 0.5;
  const oklch = toOklch(parsed);
  return oklch ? clamp(oklch.l, 0, 1) : 0.5;
}

export function contrastRatio(a: string, b: string): number {
  const first = parse(a);
  const second = parse(b);
  if (!first || !second) return 1;
  const ratio = wcagContrast(first, second);
  return Number.isFinite(ratio) ? ratio : 1;
}

/** Pick whichever candidate reads best on a given background. */
export function bestContrastText(background: string, candidates: readonly string[]): string {
  let best = candidates[0] ?? '#000000';
  let bestRatio = 0;
  for (const candidate of candidates) {
    const ratio = contrastRatio(background, candidate);
    if (ratio > bestRatio) {
      best = candidate;
      bestRatio = ratio;
    }
  }
  return best;
}

/**
 * Guarantee a foreground stays readable on a background.
 *
 * The preferred ink is kept when it already passes WCAG AA (>= 4.5:1).
 * Otherwise the stronger of the light/dark fallbacks wins, and as a final
 * safety net pure white/black is used so white-on-white and dark-on-dark text
 * can never slip through.
 */
export function ensureReadableForeground(
  bgColor: string,
  preferredFg: string,
  lightFallback: string,
  darkFallback: string,
): string {
  if (contrastRatio(bgColor, preferredFg) >= 4.5) return preferredFg;
  const fallback = bestContrastText(bgColor, [lightFallback, darkFallback]);
  if (contrastRatio(bgColor, fallback) >= 4.5) return fallback;
  return bestContrastText(bgColor, ['#ffffff', '#000000']);
}

function setLightness(color: string, target: number): string {
  return mapOklch(color, (c) => ({ ...c, l: clamp(target, 0, 1) }));
}

/**
 * Perceptual light/dark polarity inversion in OKLCH space.
 * Hues and chroma are preserved; lightness is re-seated per semantic role so
 * surfaces keep their hierarchy instead of naive channel inversion.
 */
export function invertPolarity(tokens: ThemeTokens, target: Polarity): ThemeTokens {
  const pageLightness = lightnessOf(tokens.colors.page);
  const currentlyDark = pageLightness < 0.5;
  if ((target === 'dark') === currentlyDark) return tokens;

  const pageL =
    target === 'dark' ? clamp(1 - pageLightness, 0.05, 0.12) : clamp(1 - pageLightness, 0.9, 0.97);

  const colors: ThemeColors = {
    ...tokens.colors,
    page: setLightness(tokens.colors.page, pageL),
    surface: setLightness(tokens.colors.surface, target === 'dark' ? pageL + 0.06 : pageL - 0.05),
    surfaceAlt: setLightness(
      tokens.colors.surfaceAlt,
      target === 'dark' ? pageL + 0.11 : pageL - 0.1,
    ),
    inset: setLightness(
      tokens.colors.inset,
      target === 'dark' ? Math.max(0.02, pageL - 0.04) : 0.14,
    ),
    textPrimary: setLightness(tokens.colors.textPrimary, target === 'dark' ? 0.95 : 0.13),
    textSecondary: setLightness(tokens.colors.textSecondary, target === 'dark' ? 0.72 : 0.4),
    textInverse: setLightness(tokens.colors.textInverse, target === 'dark' ? 0.08 : 0.96),
    border: setLightness(tokens.colors.border, target === 'dark' ? 0.36 : 0.24),
    accentPrimary: setLightness(
      tokens.colors.accentPrimary,
      target === 'dark'
        ? clamp(Math.max(lightnessOf(tokens.colors.accentPrimary), 0.68), 0.62, 0.9)
        : clamp(Math.min(lightnessOf(tokens.colors.accentPrimary), 0.5), 0.28, 0.55),
    ),
    accentSecondary: setLightness(
      tokens.colors.accentSecondary,
      target === 'dark'
        ? clamp(Math.max(lightnessOf(tokens.colors.accentSecondary), 0.62), 0.55, 0.86)
        : clamp(Math.min(lightnessOf(tokens.colors.accentSecondary), 0.48), 0.24, 0.55),
    ),
    accentHighlight: setLightness(
      tokens.colors.accentHighlight,
      target === 'dark'
        ? clamp(Math.max(lightnessOf(tokens.colors.accentHighlight), 0.7), 0.6, 0.92)
        : clamp(Math.min(lightnessOf(tokens.colors.accentHighlight), 0.52), 0.28, 0.6),
    ),
    success: setLightness(tokens.colors.success, target === 'dark' ? 0.72 : 0.42),
    warning: setLightness(tokens.colors.warning, target === 'dark' ? 0.78 : 0.5),
    danger: setLightness(tokens.colors.danger, target === 'dark' ? 0.7 : 0.44),
  };

  // Keep role hierarchy stable regardless of source polarity.
  return { ...tokens, colors };
}

/** Apply hue rotation, chroma scaling and ink-vs-page contrast tuning. */
export function adjustTokens(tokens: ThemeTokens, adjust: ColorAdjust): ThemeTokens {
  if (adjust.hue === 0 && adjust.chroma === 1 && adjust.contrast === 0) return tokens;

  const pageL = lightnessOf(tokens.colors.page);
  const darkPage = pageL < 0.5;
  const contrast = clamp(adjust.contrast, -100, 100) / 100;

  const recolor = (color: string, extra?: (c: Oklch) => Oklch): string =>
    mapOklch(color, (c) => {
      const shifted = extra ? extra(c) : c;
      return {
        ...shifted,
        c: clamp(shifted.c * adjust.chroma, 0, 0.4),
        h: ((shifted.h ?? 0) + adjust.hue + 360) % 360,
      };
    });

  const inkShift = (color: string, strength: number): string =>
    mapOklch(color, (c) => {
      const current = c.l;
      const target = contrast >= 0 ? (darkPage ? 0.97 : 0.06) : pageL;
      const factor = Math.abs(contrast) * strength;
      return {
        ...c,
        l: clamp(current + (target - current) * factor, 0, 1),
        c: clamp(c.c * adjust.chroma, 0, 0.4),
        h: ((c.h ?? 0) + adjust.hue + 360) % 360,
      };
    });

  const colors: ThemeColors = {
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
  };

  return { ...tokens, colors };
}

export interface RgbColor {
  r: number;
  g: number;
  b: number;
  a: number;
}

/** Parse any CSS colour into 0–255 RGB + 0–1 alpha. */
export function hexToRgb(value: string): RgbColor {
  const parsed = parse(value);
  const rgb = parsed ? converter('rgb')(parsed) : undefined;
  if (!rgb) return { r: 0, g: 0, b: 0, a: 1 };
  return {
    r: Math.round(clamp(rgb.r, 0, 1) * 255),
    g: Math.round(clamp(rgb.g, 0, 1) * 255),
    b: Math.round(clamp(rgb.b, 0, 1) * 255),
    a: rgb.alpha ?? 1,
  };
}

export function rgbToHex(color: RgbColor): string {
  const value = {
    mode: 'rgb' as const,
    r: clamp(color.r, 0, 255) / 255,
    g: clamp(color.g, 0, 255) / 255,
    b: clamp(color.b, 0, 255) / 255,
    alpha: clamp(color.a, 0, 1),
  };
  return value.alpha < 1 ? formatHex8(value) : formatHex(value);
}

/** Safely convert any CSS colour to a hex string for native color inputs. */
export function colorToHex(value: string): string {
  const parsed = parse(value);
  return parsed ? formatHex(parsed) : '#000000';
}

export function alphaOf(value: string): number {
  return parse(value)?.alpha ?? 1;
}

export function withAlpha(hex: string, alpha: number): string {
  return rgbToHex({ ...hexToRgb(hex), a: clamp(alpha, 0, 1) });
}

export function isHexColor(value: string): boolean {
  return /^#([0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})$/i.test(value.trim());
}

export type ContrastGrade = 'AAA' | 'AA' | 'AA Large' | 'Fail';

export function contrastGrade(ratio: number): ContrastGrade {
  if (ratio >= 7) return 'AAA';
  if (ratio >= 4.5) return 'AA';
  if (ratio >= 3) return 'AA Large';
  return 'Fail';
}
