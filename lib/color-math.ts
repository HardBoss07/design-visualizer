import { converter, formatHex, formatHex8, parse, wcagContrast } from 'culori';
import type { Oklch } from 'culori';
import { COMPONENT_KEYS } from '@/types/theme';
import type {
  ColorAdjust,
  Polarity,
  ThemeColors,
  ThemeGeometry,
  ThemeTokens,
  ToggleStateStyle,
} from '@/types/theme';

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

function onWrongSide(color: string, target: Polarity): boolean {
  const lightness = lightnessOf(color);
  return target === 'dark' ? lightness >= 0.5 : lightness < 0.5;
}

function minContrast(color: string, backgrounds: readonly string[]): number {
  return backgrounds.reduce(
    (lowest, background) => Math.min(lowest, contrastRatio(color, background)),
    Number.POSITIVE_INFINITY,
  );
}

/** Pick the ink (keeping the preferred hue when possible) that reads on every layer. */
function readableInk(preferred: string, backgrounds: readonly string[]): string {
  const initial = minContrast(preferred, backgrounds);
  if (initial >= 4.5) return preferred;
  const candidates = [
    preferred,
    setLightness(preferred, 0.98),
    setLightness(preferred, 0.06),
    '#ffffff',
    '#000000',
  ];
  let best = preferred;
  let bestScore = initial;
  for (const candidate of candidates) {
    const score = minContrast(candidate, backgrounds);
    if (score > bestScore) {
      best = candidate;
      bestScore = score;
    }
  }
  return best;
}

/** Nudge a background until it clears 4.5:1 against the chosen ink. */
function readableBackground(background: string, ink: string): string {
  if (contrastRatio(background, ink) >= 4.5) return background;
  const lighten = lightnessOf(ink) < 0.5;
  const start = lightnessOf(background);
  for (let step = 1; step <= 100; step += 1) {
    const ratio = step / 100;
    const lightness = lighten ? start + (1 - start) * ratio : start * (1 - ratio);
    const candidate = setLightness(background, clamp(lightness, 0, 1));
    if (contrastRatio(candidate, ink) >= 4.5) return candidate;
  }
  return setLightness(background, lighten ? 1 : 0);
}

function surfaceFor(
  original: string,
  target: Polarity,
  pageL: number,
  offset: number,
  flipped: boolean,
): string {
  if (!flipped && !onWrongSide(original, target)) return original;
  const lightness = target === 'dark' ? pageL + offset : pageL - offset;
  return setLightness(original, clamp(lightness, 0, 1));
}

function mappedStateColor(
  value: string,
  palette: ReadonlyMap<string, string>,
  invertUnknown: boolean,
): string {
  const direct = palette.get(value.trim().toLowerCase());
  if (direct) return direct;
  if (!invertUnknown) return value;
  const parsed = parse(value);
  if (!parsed) return value;
  const lightness = lightnessOf(value);
  return mapOklch(value, (color) => ({ ...color, l: clamp(1 - lightness, 0.04, 0.96) }));
}

function invertState(
  state: ToggleStateStyle,
  palette: ReadonlyMap<string, string>,
  invertUnknown: boolean,
): ToggleStateStyle {
  const bg = mappedStateColor(state.bg, palette, invertUnknown);
  const text = mappedStateColor(state.text, palette, invertUnknown);
  return {
    bg,
    text: ensureReadableForeground(bg, text, '#ffffff', '#0a0a0a'),
    border: mappedStateColor(state.border, palette, invertUnknown),
    indicator: mappedStateColor(state.indicator, palette, invertUnknown),
  };
}

/**
 * Invert every component state colour as well. Preset states are baked from the
 * authored palette, so leaving them untouched is what produced light beige
 * cards under inverted dark page tokens.
 */
function invertGeometry(
  geometry: ThemeGeometry,
  palette: ReadonlyMap<string, string>,
  invertUnknown: boolean,
): ThemeGeometry {
  const next = {} as ThemeGeometry;
  for (const key of COMPONENT_KEYS) {
    const component = geometry[key];
    const { states } = component;
    next[key] = {
      ...component,
      states: {
        defaultState: invertState(states.defaultState, palette, invertUnknown),
        hover: {
          ...states.hover,
          bg: mappedStateColor(states.hover.bg, palette, invertUnknown),
          text: ensureReadableForeground(
            mappedStateColor(states.hover.bg, palette, invertUnknown),
            mappedStateColor(states.hover.text, palette, invertUnknown),
            '#ffffff',
            '#0a0a0a',
          ),
          border: mappedStateColor(states.hover.border, palette, invertUnknown),
        },
        active: {
          ...states.active,
          bg: mappedStateColor(states.active.bg, palette, invertUnknown),
          text: ensureReadableForeground(
            mappedStateColor(states.active.bg, palette, invertUnknown),
            mappedStateColor(states.active.text, palette, invertUnknown),
            '#ffffff',
            '#0a0a0a',
          ),
          border: mappedStateColor(states.active.border, palette, invertUnknown),
        },
        focusRing: {
          ...states.focusRing,
          color: mappedStateColor(states.focusRing.color, palette, invertUnknown),
        },
        onState: invertState(states.onState, palette, invertUnknown),
        offState: invertState(states.offState, palette, invertUnknown),
      },
    };
  }
  return next;
}

/**
 * Perceptual light/dark polarity inversion in OKLCH space.
 *
 * Hues and chroma are preserved; every surface layer (page, card, alt, inset)
 * and every baked component state colour is re-seated so a light card can never
 * survive into a dark palette. Text layers then get a WCAG AA guardrail against
 * both `bg-page` and `bg-surface`.
 */
export function invertPolarity(tokens: ThemeTokens, target: Polarity): ThemeTokens {
  const pageLightness = lightnessOf(tokens.colors.page);
  const currentlyDark = pageLightness < 0.5;
  const flipped = (target === 'dark') !== currentlyDark;

  const pageL = flipped
    ? target === 'dark'
      ? clamp(1 - pageLightness, 0.05, 0.12)
      : clamp(1 - pageLightness, 0.9, 0.97)
    : target === 'dark'
      ? clamp(pageLightness, 0.05, 0.12)
      : clamp(pageLightness, 0.9, 0.97);

  const invertedPage = setLightness(tokens.colors.page, pageL);
  const initialColors: ThemeColors = {
    ...tokens.colors,
    page: invertedPage,
    surface: surfaceFor(tokens.colors.surface, target, pageL, 0.06, flipped),
    surfaceAlt: surfaceFor(tokens.colors.surfaceAlt, target, pageL, 0.11, flipped),
    inset: flipped
      ? setLightness(tokens.colors.inset, target === 'dark' ? Math.max(0.02, pageL - 0.04) : 0.14)
      : tokens.colors.inset,
    textPrimary: flipped
      ? setLightness(tokens.colors.textPrimary, target === 'dark' ? 0.95 : 0.13)
      : tokens.colors.textPrimary,
    textSecondary: flipped
      ? setLightness(tokens.colors.textSecondary, target === 'dark' ? 0.72 : 0.4)
      : tokens.colors.textSecondary,
    textInverse: flipped
      ? setLightness(tokens.colors.textInverse, target === 'dark' ? 0.08 : 0.96)
      : tokens.colors.textInverse,
    border: flipped
      ? setLightness(tokens.colors.border, target === 'dark' ? 0.36 : 0.24)
      : tokens.colors.border,
    accentPrimary: flipped
      ? setLightness(
          tokens.colors.accentPrimary,
          target === 'dark'
            ? clamp(Math.max(lightnessOf(tokens.colors.accentPrimary), 0.68), 0.62, 0.9)
            : clamp(Math.min(lightnessOf(tokens.colors.accentPrimary), 0.5), 0.28, 0.55),
        )
      : tokens.colors.accentPrimary,
    accentSecondary: flipped
      ? setLightness(
          tokens.colors.accentSecondary,
          target === 'dark'
            ? clamp(Math.max(lightnessOf(tokens.colors.accentSecondary), 0.62), 0.55, 0.86)
            : clamp(Math.min(lightnessOf(tokens.colors.accentSecondary), 0.48), 0.24, 0.55),
        )
      : tokens.colors.accentSecondary,
    accentHighlight: flipped
      ? setLightness(
          tokens.colors.accentHighlight,
          target === 'dark'
            ? clamp(Math.max(lightnessOf(tokens.colors.accentHighlight), 0.7), 0.6, 0.92)
            : clamp(Math.min(lightnessOf(tokens.colors.accentHighlight), 0.52), 0.28, 0.6),
        )
      : tokens.colors.accentHighlight,
    success: flipped
      ? setLightness(tokens.colors.success, target === 'dark' ? 0.72 : 0.42)
      : tokens.colors.success,
    warning: flipped
      ? setLightness(tokens.colors.warning, target === 'dark' ? 0.78 : 0.5)
      : tokens.colors.warning,
    danger: flipped
      ? setLightness(tokens.colors.danger, target === 'dark' ? 0.7 : 0.44)
      : tokens.colors.danger,
  };

  // WCAG guardrail: primary ink must clear AA on both page and card surfaces.
  const backgrounds = [initialColors.page, initialColors.surface];
  const ink = readableInk(initialColors.textPrimary, backgrounds);
  const page = readableBackground(initialColors.page, ink);
  const surface = readableBackground(initialColors.surface, ink);
  const colors: ThemeColors = { ...initialColors, page, surface, textPrimary: ink };

  const palette = new Map<string, string>();
  const originals = tokens.colors as unknown as Record<string, string>;
  const resolved = colors as unknown as Record<string, string>;
  for (const key of Object.keys(originals)) {
    const from = originals[key]?.trim().toLowerCase();
    if (from && !palette.has(from)) palette.set(from, resolved[key]);
  }

  const texture = tokens.texture.color
    ? {
        ...tokens.texture,
        color: mappedStateColor(tokens.texture.color, palette, flipped),
      }
    : tokens.texture;

  return {
    ...tokens,
    colors,
    geometry: invertGeometry(tokens.geometry, palette, flipped),
    texture,
  };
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

/** Parse any CSS colour into 0-255 RGB + 0-1 alpha. */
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
