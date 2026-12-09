import { converter, parse } from 'culori';
import { nudgeReadableBackground, selectReadableInk } from '@/lib/color-contrast';
import {
  clampNumber,
  ensureReadableForeground,
  lightnessOf,
  mapOklch,
  setLightness,
} from '@/lib/color-oklch';
import type {
  ComponentGeometry,
  Polarity,
  SurfaceMaterial,
  ThemeColors,
  ThemeGeometry,
  ThemeTokens,
  ToggleStateStyle,
} from '@/types/theme';
import { COMPONENT_KEYS } from '@/types/theme';

const toOklch = converter('oklch');
const GRADIENT_COLOR_PATTERN = /rgba?\([^)]+\)|hsla?\([^)]+\)|#[0-9a-f]{3,8}\b/gi;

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

function mapStateColor(
  value: string,
  palette: ReadonlyMap<string, string>,
  invertUnknown: boolean,
): string {
  const direct = palette.get(value.trim().toLowerCase());
  if (direct) return direct;
  if (!invertUnknown || !parse(value)) return value;
  const lightness = lightnessOf(value);
  return mapOklch(value, (color) => ({ ...color, l: clampNumber(1 - lightness, 0.04, 0.96) }));
}

function invertToggleState(
  state: ToggleStateStyle,
  palette: ReadonlyMap<string, string>,
  invertUnknown: boolean,
): ToggleStateStyle {
  const bg = mapStateColor(state.bg, palette, invertUnknown);
  const text = mapStateColor(state.text, palette, invertUnknown);
  return {
    bg,
    text: ensureReadableForeground(bg, text, '#ffffff', '#0a0a0a'),
    border: mapStateColor(state.border, palette, invertUnknown),
    indicator: mapStateColor(state.indicator, palette, invertUnknown),
  };
}

function invertComponentGeometry(
  component: ComponentGeometry,
  palette: ReadonlyMap<string, string>,
  invertUnknown: boolean,
): ComponentGeometry {
  const { states } = component;
  const hoverBg = mapStateColor(states.hover.bg, palette, invertUnknown);
  const activeBg = mapStateColor(states.active.bg, palette, invertUnknown);
  return {
    ...component,
    states: {
      defaultState: invertToggleState(states.defaultState, palette, invertUnknown),
      hover: {
        ...states.hover,
        bg: hoverBg,
        text: ensureReadableForeground(
          hoverBg,
          mapStateColor(states.hover.text, palette, invertUnknown),
          '#ffffff',
          '#0a0a0a',
        ),
        border: mapStateColor(states.hover.border, palette, invertUnknown),
      },
      active: {
        ...states.active,
        bg: activeBg,
        text: ensureReadableForeground(
          activeBg,
          mapStateColor(states.active.text, palette, invertUnknown),
          '#ffffff',
          '#0a0a0a',
        ),
        border: mapStateColor(states.active.border, palette, invertUnknown),
      },
      focusRing: {
        ...states.focusRing,
        color: mapStateColor(states.focusRing.color, palette, invertUnknown),
      },
      onState: invertToggleState(states.onState, palette, invertUnknown),
      offState: invertToggleState(states.offState, palette, invertUnknown),
    },
  };
}

function resolvePageLightness(pageLightness: number, target: Polarity, flipped: boolean): number {
  const base = flipped ? 1 - pageLightness : pageLightness;
  return target === 'dark' ? clampNumber(base, 0.05, 0.12) : clampNumber(base, 0.9, 0.97);
}

function buildInvertedColors(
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

function buildPaletteLookup(source: ThemeColors, target: ThemeColors): Map<string, string> {
  const palette = new Map<string, string>();
  const originals = source as unknown as Record<string, string>;
  const resolved = target as unknown as Record<string, string>;
  for (const key of Object.keys(originals)) {
    const from = originals[key]?.trim().toLowerCase();
    if (from && !palette.has(from)) palette.set(from, resolved[key]);
  }
  return palette;
}

function invertGradientString(
  gradient: string,
  palette: ReadonlyMap<string, string>,
  target: Polarity,
  flipped: boolean,
): string {
  if (!flipped || !gradient || gradient === 'none') return gradient;
  return gradient.replace(GRADIENT_COLOR_PATTERN, (match) => {
    const direct = palette.get(match.trim().toLowerCase());
    if (direct) return direct;
    const parsed = parse(match);
    if (!parsed) return match;
    const oklch = toOklch(parsed);
    const currentL = oklch ? clampNumber(oklch.l, 0, 1) : 0.5;
    const chroma = oklch?.c ?? 0;
    const nextL =
      chroma > 0.08
        ? target === 'dark'
          ? clampNumber(currentL, 0.48, 0.78)
          : clampNumber(currentL, 0.42, 0.72)
        : target === 'dark'
          ? clampNumber(1 - currentL, 0.06, 0.24)
          : clampNumber(1 - currentL, 0.82, 0.96);
    return mapOklch(match, (color) => ({ ...color, l: nextL }));
  });
}

function invertSurfaceMaterial(
  material: SurfaceMaterial | undefined,
  palette: ReadonlyMap<string, string>,
  target: Polarity,
  flipped: boolean,
): SurfaceMaterial | undefined {
  if (!material) return undefined;
  return {
    backdropBlur: material.backdropBlur,
    stageGradient: invertGradientString(material.stageGradient, palette, target, flipped),
    surfaceGradient: invertGradientString(material.surfaceGradient, palette, target, flipped),
  };
}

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
