import { converter, parse } from 'culori';
import type { AccentColor, BaseColor } from './types';

const toOklch = converter('oklch');

function oklchOf(color: string): { l: number; c: number; h: number } | null {
  const parsed = parse(color);
  const value = parsed ? toOklch(parsed) : undefined;
  if (!value) return null;
  return { l: value.l, c: value.c ?? 0, h: value.h ?? 0 };
}

function classifyBaseHex(color: string): BaseColor {
  const value = oklchOf(color);
  if (!value) return 'grey-silver';
  const { l, c, h } = value;

  if (l >= 0.82 && c >= 0.01 && c < 0.12 && h >= 30 && h <= 115) return 'cream-warm';
  if (l <= 0.26 && c < 0.08) return 'black-dark';
  if (c < 0.045) {
    if (l >= 0.9) return 'white-light';
    if (l >= 0.5) return 'grey-silver';
    return 'black-dark';
  }
  if (h < 45 || h >= 330) return 'red-warm';
  if (h < 110) return l >= 0.8 ? 'cream-warm' : 'red-warm';
  if (h < 200) return 'green';
  if (h < 285) return 'blue';
  return 'purple';
}

/**
 * Classify a preset's page/surface pair into a named base color swatch.
 * The page is primary; a cream or chromatic surface only overrides a neutral page.
 */
export function classifyBaseColor(page: string, surface: string): BaseColor {
  const pageSwatch = classifyBaseHex(page);
  if (pageSwatch === 'white-light') {
    return classifyBaseHex(surface) === 'cream-warm' ? 'cream-warm' : pageSwatch;
  }
  if (pageSwatch === 'grey-silver') {
    const surfaceSwatch = classifyBaseHex(surface);
    if (!['white-light', 'grey-silver', 'black-dark'].includes(surfaceSwatch)) return surfaceSwatch;
  }
  return pageSwatch;
}

/** Classify an accent color into a named visual swatch using OKLCH hue and chroma. */
export function classifyAccentColor(color: string): AccentColor {
  const value = oklchOf(color);
  if (!value) return 'monochrome';
  const { l, c, h } = value;
  if (c < 0.055 || l < 0.08 || l > 0.97) return 'monochrome';
  if (h >= 330) return 'pink';
  if (h < 32) return 'red';
  if (h < 60) return 'orange';
  if (h < 105) return 'yellow-gold';
  if (h < 170) return 'green';
  if (h < 220) return 'cyan-teal';
  if (h < 280) return 'blue';
  return 'purple-violet';
}
