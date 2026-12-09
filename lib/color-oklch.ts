import type { Oklch } from 'culori';
import { converter, formatHex, formatHex8, parse, wcagContrast } from 'culori';

const toOklch = converter('oklch');

/** Transformation callback operating on a normalized OKLCH color record. */
export type OklchTransform = (color: Oklch) => Oklch;

/** Red, green, blue (0-255) and alpha (0-1) channels of a parsed CSS color. */
export interface RgbColor {
  r: number;
  g: number;
  b: number;
  a: number;
}

/** WCAG contrast conformance tier label. */
export type ContrastGrade = 'AAA' | 'AA' | 'AA Large' | 'Fail';

/**
 * Clamp a numeric value to an inclusive `[min, max]` interval.
 *
 * @param value Input number.
 * @param min Lower bound.
 * @param max Upper bound.
 * @returns Clamped value.
 */
export function clampNumber(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

/**
 * Parse any CSS color and rewrite it through OKLCH space.
 * Unrecognized color syntax is returned untouched.
 *
 * @param input CSS color string.
 * @param transform Pure OKLCH transformation callback.
 * @returns Hex or 8-digit hex string preserving alpha below 1.
 */
export function mapOklch(input: string, transform: OklchTransform): string {
  const parsed = parse(input);
  if (!parsed) return input;
  const oklch = toOklch(parsed);
  if (!oklch) return input;
  const next = transform({ ...oklch, c: oklch.c ?? 0, h: oklch.h ?? 0 });
  const color = {
    ...next,
    mode: 'oklch' as const,
    l: clampNumber(next.l, 0, 1),
    c: clampNumber(next.c, 0, 0.4),
  };
  return color.alpha !== undefined && color.alpha < 1 ? formatHex8(color) : formatHex(color);
}

/**
 * Compute normalized OKLCH lightness in `[0, 1]`, falling back to `0.5` on invalid input.
 *
 * @param color CSS color string.
 * @returns Perceptual lightness between 0 and 1.
 */
export function lightnessOf(color: string): number {
  const parsed = parse(color);
  if (!parsed) return 0.5;
  const oklch = toOklch(parsed);
  return oklch ? clampNumber(oklch.l, 0, 1) : 0.5;
}

/**
 * Rewrite a CSS color to a target OKLCH lightness while preserving hue and chroma.
 *
 * @param color CSS color string.
 * @param target Target lightness between 0 and 1.
 * @returns Adjusted hex color string.
 */
export function setLightness(color: string, target: number): string {
  return mapOklch(color, (current) => ({ ...current, l: clampNumber(target, 0, 1) }));
}

/**
 * Measure WCAG relative luminance contrast ratio between two CSS colors.
 *
 * @param first First CSS color string.
 * @param second Second CSS color string.
 * @returns Contrast ratio (`1` to `21`), or `1` if either color cannot be parsed.
 */
export function contrastRatio(first: string, second: string): number {
  const parsedFirst = parse(first);
  const parsedSecond = parse(second);
  if (!parsedFirst || !parsedSecond) return 1;
  const ratio = wcagContrast(parsedFirst, parsedSecond);
  return Number.isFinite(ratio) ? ratio : 1;
}

/**
 * Select whichever candidate color achieves the highest contrast ratio on `background`.
 *
 * @param background Background CSS color string.
 * @param candidates Candidate foreground CSS color strings.
 * @returns Highest-contrast candidate or `#000000` when candidates is empty.
 */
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
 * Guarantee a foreground stays readable on a background at WCAG AA (`>= 4.5:1`).
 * Keeps `preferredFg` when compliant, otherwise tries fallbacks and pure white/black.
 *
 * @param bgColor Background CSS color.
 * @param preferredFg Preferred foreground CSS color.
 * @param lightFallback Preferred light fallback foreground.
 * @param darkFallback Preferred dark fallback foreground.
 * @returns AA-compliant foreground CSS color.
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

/**
 * Parse any CSS color into 0-255 RGB channels and 0-1 alpha.
 *
 * @param value CSS color string.
 * @returns Normalized RGB color object.
 */
export function hexToRgb(value: string): RgbColor {
  const parsed = parse(value);
  const rgb = parsed ? converter('rgb')(parsed) : undefined;
  if (!rgb) return { r: 0, g: 0, b: 0, a: 1 };
  return {
    r: Math.round(clampNumber(rgb.r, 0, 1) * 255),
    g: Math.round(clampNumber(rgb.g, 0, 1) * 255),
    b: Math.round(clampNumber(rgb.b, 0, 1) * 255),
    a: rgb.alpha ?? 1,
  };
}

/**
 * Serialize an {@link RgbColor} into 6-digit hex or 8-digit hex when alpha `< 1`.
 *
 * @param color RGB color channels.
 * @returns Hex or hex8 string.
 */
export function rgbToHex(color: RgbColor): string {
  const value = {
    mode: 'rgb' as const,
    r: clampNumber(color.r, 0, 255) / 255,
    g: clampNumber(color.g, 0, 255) / 255,
    b: clampNumber(color.b, 0, 255) / 255,
    alpha: clampNumber(color.a, 0, 1),
  };
  return value.alpha < 1 ? formatHex8(value) : formatHex(value);
}

/**
 * Convert any valid CSS color to an opaque 6-digit hex string for native color inputs.
 *
 * @param value CSS color string.
 * @returns 6-digit hex color or `#000000` when unparseable.
 */
export function colorToHex(value: string): string {
  const parsed = parse(value);
  return parsed ? formatHex(parsed) : '#000000';
}

/**
 * Extract normalized alpha opacity (`0..1`) from a CSS color string.
 *
 * @param value CSS color string.
 * @returns Alpha value in `[0, 1]`.
 */
export function alphaOf(value: string): number {
  return parse(value)?.alpha ?? 1;
}

/**
 * Return a hex color string with its alpha channel replaced.
 *
 * @param hex Source CSS color string.
 * @param alpha Target opacity in `[0, 1]`.
 * @returns Hex or hex8 string with applied alpha.
 */
export function withAlpha(hex: string, alpha: number): string {
  return rgbToHex({ ...hexToRgb(hex), a: clampNumber(alpha, 0, 1) });
}

/**
 * Check whether a string is a 3-, 6-, or 8-digit CSS hex literal.
 *
 * @param value Candidate string.
 * @returns True when `value` matches hex color syntax.
 */
export function isHexColor(value: string): boolean {
  return /^#([0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})$/i.test(value.trim());
}

/**
 * Classify a WCAG contrast ratio into a conformance grade label.
 *
 * @param ratio Contrast ratio between foreground and background.
 * @returns Contrast grade (`AAA`, `AA`, `AA Large`, or `Fail`).
 */
export function contrastGrade(ratio: number): ContrastGrade {
  if (ratio >= 7) return 'AAA';
  if (ratio >= 4.5) return 'AA';
  if (ratio >= 3) return 'AA Large';
  return 'Fail';
}
