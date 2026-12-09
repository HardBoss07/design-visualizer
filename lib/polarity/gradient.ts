import { converter, parse } from 'culori';
import { clampNumber, mapOklch } from '@/lib/color-oklch';
import type { Polarity, SurfaceMaterial, ThemeColors } from '@/types/theme';

const toOklch = converter('oklch');
const GRADIENT_COLOR_PATTERN = /rgba?\([^)]+\)|hsla?\([^)]+\)|#[0-9a-f]{3,8}\b/gi;

export function buildPaletteLookup(source: ThemeColors, target: ThemeColors): Map<string, string> {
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

export function invertSurfaceMaterial(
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
