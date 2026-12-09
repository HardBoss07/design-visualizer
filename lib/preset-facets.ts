import { converter, parse } from 'culori';
import type { Category, Polarity, ThemePreset } from '@/types/theme';
import { CATEGORIES } from '@/types/theme';

/** Concrete base/surface color swatch derived from a preset palette. */
export type BaseColor =
  | 'white-light'
  | 'cream-warm'
  | 'grey-silver'
  | 'black-dark'
  | 'blue'
  | 'green'
  | 'red-warm'
  | 'purple';

/** Concrete accent color swatch derived from a preset palette. */
export type AccentColor =
  | 'red'
  | 'orange'
  | 'yellow-gold'
  | 'green'
  | 'cyan-teal'
  | 'blue'
  | 'purple-violet'
  | 'pink'
  | 'monochrome';

/** Historical era bucket derived from a preset's free-form era string. */
export type EraBucket = 'pre-1950' | '1950s-1970s' | '1980s-1990s' | '2000s-2010s' | 'modern';

/** Approachable mood tag derived from category, vibe copy, and motifs. */
export type VibeTag =
  'minimal' | 'retro' | 'industrial' | 'editorial' | 'tactile-craft' | 'futuristic' | 'brutalist';

/** Primary font family character derived from display and body stacks. */
export type FontStyle = 'sans' | 'serif' | 'mono' | 'display';

/** Headline casing and mood derived from transform and tracking. */
export type CaseMood = 'uppercase-technical' | 'mixed-editorial';

/** Corner silhouette derived from card radius and corner shape. */
export type CornerGeometry = 'sharp' | 'rounded' | 'pill' | 'cut';

/** Surface finish and depth derived from shadow, texture, and surface material. */
export type SurfaceFinish = 'flat-clean' | 'elevated-shadow' | 'textured' | 'glass-gradient';

/** Signature ornament presence derived from the authored ornament id. */
export type OrnamentPresence = 'ornamented' | 'pure';

/** All concrete facets derived from a single preset. */
export interface PresetFacets {
  mode: Polarity;
  baseColor: BaseColor;
  accentColor: AccentColor;
  category: Category;
  era: EraBucket;
  vibe: VibeTag;
  fontStyle: FontStyle;
  caseMood: CaseMood;
  corners: CornerGeometry;
  surface: SurfaceFinish;
  ornament: OrnamentPresence;
}

/** Display option pairing a filter value with its readable label. */
export interface FilterOption<T extends string> {
  value: T;
  label: string;
}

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

const ERA_SPECIALS: readonly [RegExp, number][] = [
  [/cold war/, 1950],
  [/640\s*x\s*480|16-?colou?r|vga/, 1987],
  [/iso-?7010|clinical/, 2005],
  [/foia|declassified/, 1967],
  [/mil-?std/, 1950],
  [/thermograph/, 1950],
  [/timeless|antiquity|classical/, 1000],
];

function extractEraYear(era: string): number | null {
  const text = era.toLowerCase();
  for (const [pattern, year] of ERA_SPECIALS) {
    if (pattern.test(text)) return year;
  }

  const years = [...text.matchAll(/\b(1[0-9]{3}|20[0-9]{2}|\d{3})\b/g)].map((match) =>
    Number(match[1]),
  );
  if (years.length > 0) return Math.min(...years);

  const decades = [...text.matchAll(/\b(\d{2,3})0s\b/g)].map((match) => Number(match[1]) * 10);
  if (decades.length > 0) return Math.min(...decades);

  if (/century/.test(text)) {
    const centuries = [...text.matchAll(/\b(\d{1,2})(?:st|nd|rd|th)\b/g)].map(
      (match) => Number(match[1]) * 100 - 99,
    );
    if (centuries.length > 0) return Math.min(...centuries);
  }

  if (/\b(?:bce|bc)\b/.test(text)) return -3000;
  if (/present|future|today|now|modern/.test(text)) return 2020;
  return null;
}

/** Parse free-form era strings such as `"c. 1880 - 1920"` into a stable era bucket. */
export function parseEraBucket(era: string): EraBucket {
  const year = extractEraYear(era);
  if (year === null) return 'modern';
  if (year < 1950) return 'pre-1950';
  if (year < 1980) return '1950s-1970s';
  if (year < 2000) return '1980s-1990s';
  if (year < 2019) return '2000s-2010s';
  return 'modern';
}

const MONO_HINTS = [
  'mono',
  'courier',
  'consolas',
  'menlo',
  'monaco',
  'jetbrains',
  'fira code',
  'source code',
  'ibm plex mono',
  'space mono',
  'vt323',
  'share tech mono',
  'azeret mono',
  'dm mono',
  'roboto mono',
  'ubuntu mono',
];

const SERIF_HINTS = [
  'georgia',
  'times',
  'garamond',
  'playfair',
  'baskerville',
  'didot',
  'bodoni',
  'caslon',
  'cormorant',
  'merriweather',
  'lora',
  'fraunces',
  'crimson',
  'spectral',
  'libre baskerville',
  'pt serif',
  'source serif',
  'ibm plex serif',
  'noto serif',
  'young serif',
];

const DISPLAY_HINTS = [
  'display',
  'syne',
  'bebas',
  'anton',
  'oswald',
  'archivo black',
  'unbounded',
  'monoton',
  'audiowide',
  'orbitron',
  'press start',
  'cinzel',
  'abril',
  'righteous',
  'bungee',
  'clash display',
];

function hasHint(stack: string, hints: readonly string[]): boolean {
  return hints.some((hint) => stack.includes(hint));
}

function isSerifStack(stack: string): boolean {
  if (/sans-serif/.test(stack)) return false;
  return /serif/.test(stack) || hasHint(stack, SERIF_HINTS);
}

/** Classify the display/body font pair into a primary font style. */
export function classifyFontStyle(display: string, body: string): FontStyle {
  const displayStack = display.toLowerCase();
  const bodyStack = body.toLowerCase();
  if (hasHint(bodyStack, MONO_HINTS) || hasHint(displayStack, MONO_HINTS)) return 'mono';
  if (isSerifStack(bodyStack)) return 'serif';
  if (hasHint(displayStack, DISPLAY_HINTS)) return 'display';
  if (isSerifStack(displayStack)) return 'serif';
  return 'sans';
}

/** Classify headline transform and tracking into a casing/mood facet. */
export function classifyCaseMood(transform: 'uppercase' | 'none', tracking: string): CaseMood {
  const technical = transform === 'uppercase' || tracking.trim().startsWith('-');
  return technical ? 'uppercase-technical' : 'mixed-editorial';
}

function parseRadius(value: string): number | null {
  const match = value.trim().match(/^(-?\d*\.?\d+)(px|rem|em|%)?$/);
  if (!match) return null;
  const amount = Number(match[1]);
  if (!Number.isFinite(amount)) return null;
  if (match[2] === '%') return amount >= 50 ? 999 : amount;
  return amount;
}

/** Classify card corner geometry into sharp, rounded, pill, or cut silhouettes. */
export function classifyCorners(
  radius: { tl: string; tr: string; br: string; bl: string },
  cornerShape: string,
): CornerGeometry {
  if (cornerShape === 'chamfer' || cornerShape === 'notched') return 'cut';
  if (cornerShape === 'pill' || cornerShape === 'circle') return 'pill';
  const values = [radius.tl, radius.tr, radius.br, radius.bl];
  const numbers = values.map(parseRadius).filter((value): value is number => value !== null);
  if (numbers.length > 0 && numbers.every((value) => value === 0)) return 'sharp';
  if (numbers.some((value) => value >= 999) || values.some((value) => value.includes('50%'))) {
    return 'pill';
  }
  return 'rounded';
}

function isNoneValue(value: string | undefined): boolean {
  if (!value) return true;
  const normalized = value.trim().toLowerCase();
  return normalized === '' || normalized === 'none' || normalized === '0' || normalized === '0px';
}

/** Classify surface depth into flat, elevated, textured, or glass/gradient. */
export function classifySurface(tokens: ThemePreset['tokens']): SurfaceFinish {
  const material = tokens.surfaceMaterial;
  if (
    material &&
    (!isNoneValue(material.backdropBlur) ||
      !isNoneValue(material.stageGradient) ||
      !isNoneValue(material.surfaceGradient))
  ) {
    return 'glass-gradient';
  }
  if (tokens.texture.kind !== 'none' && tokens.texture.opacity > 0) return 'textured';
  if (!isNoneValue(tokens.geometry.card.shadow)) return 'elevated-shadow';
  return 'flat-clean';
}

const TACTILE_WORDS = [
  'tactile',
  'craft',
  'artisan',
  'handmade',
  'organic',
  'paper',
  'linen',
  'clay',
  'ceramic',
  'textile',
  'woven',
  'wabi',
  'kintsugi',
  'terracotta',
  'wood',
  'brush',
  'ink wash',
];

const BRUTAL_WORDS = ['brutal', 'raw concrete', 'anti-design', 'antidesign'];

const EDITORIAL_WORDS = [
  'editorial',
  'magazine',
  'newspaper',
  'broadsheet',
  'journal',
  'book',
  'literary',
  'typograph',
  'poster',
  'publishing',
  'grid',
  'swiss',
  'masthead',
];

const MINIMAL_WORDS = [
  'minimal',
  'clean',
  'simple',
  'reduction',
  'geometric',
  'monochrome',
  'flat',
  'quiet',
  'essential',
  'functional',
];

function includesAny(text: string, words: readonly string[]): boolean {
  return words.some((word) => text.includes(word));
}

/** Classify category, vibe copy, and motifs into an approachable mood tag. */
export function classifyVibe(preset: ThemePreset): VibeTag {
  const text =
    `${preset.category} ${preset.aiDirectives.vibe} ${preset.motifs.join(' ')}`.toLowerCase();
  if (includesAny(text, BRUTAL_WORDS)) return 'brutalist';
  if (preset.category === 'Ancient & Sacred') return 'editorial';
  if (includesAny(text, TACTILE_WORDS)) return 'tactile-craft';

  switch (preset.category) {
    case 'Industrial & Bureaucratic':
    case 'Hardware & Instruments':
      return 'industrial';
    case 'Retro OS & Broadcast':
      return 'retro';
    case 'Contemporary & Tactile':
      return 'tactile-craft';
    case 'Speculative & Subcultural':
      return 'futuristic';
    case 'Corporate & Civic':
      return includesAny(text, EDITORIAL_WORDS) ? 'editorial' : 'minimal';
    case 'Modernist & Avant-Garde':
      if (includesAny(text, EDITORIAL_WORDS)) return 'editorial';
      if (includesAny(text, MINIMAL_WORDS)) return 'minimal';
      return 'minimal';
    default:
      return includesAny(text, EDITORIAL_WORDS) ? 'editorial' : 'minimal';
  }
}

/** Derive every concrete filter facet for a preset without mutating it. */
export function derivePresetFacets(preset: ThemePreset): PresetFacets {
  const { tokens } = preset;
  return {
    mode: preset.polarity,
    baseColor: classifyBaseColor(tokens.colors.page, tokens.colors.surface),
    accentColor: classifyAccentColor(tokens.colors.accentPrimary),
    category: preset.category,
    era: parseEraBucket(preset.era),
    vibe: classifyVibe(preset),
    fontStyle: classifyFontStyle(tokens.typography.display, tokens.typography.body),
    caseMood: classifyCaseMood(
      tokens.typography.headlineTransform,
      tokens.typography.headlineTracking,
    ),
    corners: classifyCorners(tokens.geometry.card.radius, tokens.geometry.card.cornerShape),
    surface: classifySurface(tokens),
    ornament: preset.ornament.id === 'none' ? 'pure' : 'ornamented',
  };
}

export const BASE_COLOR_OPTIONS: readonly FilterOption<BaseColor>[] = [
  { value: 'white-light', label: 'White / light' },
  { value: 'cream-warm', label: 'Cream / warm' },
  { value: 'grey-silver', label: 'Grey / silver' },
  { value: 'black-dark', label: 'Black / dark' },
  { value: 'blue', label: 'Blue' },
  { value: 'green', label: 'Green' },
  { value: 'red-warm', label: 'Red / warm' },
  { value: 'purple', label: 'Purple' },
];

export const ACCENT_COLOR_OPTIONS: readonly FilterOption<AccentColor>[] = [
  { value: 'red', label: 'Red' },
  { value: 'orange', label: 'Orange' },
  { value: 'yellow-gold', label: 'Yellow / gold' },
  { value: 'green', label: 'Green' },
  { value: 'cyan-teal', label: 'Cyan / teal' },
  { value: 'blue', label: 'Blue' },
  { value: 'purple-violet', label: 'Purple / violet' },
  { value: 'pink', label: 'Pink' },
  { value: 'monochrome', label: 'Monochrome' },
];

export const ERA_OPTIONS: readonly FilterOption<EraBucket>[] = [
  { value: 'pre-1950', label: 'Pre-1950' },
  { value: '1950s-1970s', label: '1950s–70s' },
  { value: '1980s-1990s', label: '1980s–90s' },
  { value: '2000s-2010s', label: '2000s–10s' },
  { value: 'modern', label: 'Modern' },
];

export const VIBE_OPTIONS: readonly FilterOption<VibeTag>[] = [
  { value: 'minimal', label: 'Minimal' },
  { value: 'retro', label: 'Retro' },
  { value: 'industrial', label: 'Industrial' },
  { value: 'editorial', label: 'Editorial' },
  { value: 'tactile-craft', label: 'Tactile craft' },
  { value: 'futuristic', label: 'Futuristic' },
  { value: 'brutalist', label: 'Brutalist' },
];

export const FONT_STYLE_OPTIONS: readonly FilterOption<FontStyle>[] = [
  { value: 'sans', label: 'Sans' },
  { value: 'serif', label: 'Serif' },
  { value: 'mono', label: 'Mono' },
  { value: 'display', label: 'Display' },
];

export const CASE_MOOD_OPTIONS: readonly FilterOption<CaseMood>[] = [
  { value: 'uppercase-technical', label: 'Uppercase / technical' },
  { value: 'mixed-editorial', label: 'Mixed / editorial' },
];

export const CORNER_OPTIONS: readonly FilterOption<CornerGeometry>[] = [
  { value: 'sharp', label: 'Sharp' },
  { value: 'rounded', label: 'Rounded' },
  { value: 'pill', label: 'Pill' },
  { value: 'cut', label: 'Cut' },
];

export const SURFACE_OPTIONS: readonly FilterOption<SurfaceFinish>[] = [
  { value: 'flat-clean', label: 'Flat / clean' },
  { value: 'elevated-shadow', label: 'Elevated shadow' },
  { value: 'textured', label: 'Textured' },
  { value: 'glass-gradient', label: 'Glass / gradient' },
];

export const ORNAMENT_OPTIONS: readonly FilterOption<OrnamentPresence>[] = [
  { value: 'ornamented', label: 'Ornamented' },
  { value: 'pure', label: 'Pure' },
];

export const CATEGORY_OPTIONS: readonly FilterOption<Category>[] = CATEGORIES.map((category) => ({
  value: category,
  label: category,
}));
