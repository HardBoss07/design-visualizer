import { ensureReadableForeground } from '@/lib/color-math';
import type {
  AiDirectives,
  ComponentStates,
  CornerRadii,
  ResponsiveTokens,
  ThemeColors,
  ThemeGeometry,
  ThemePreset,
  ThemeTokens,
} from '@/types/theme';
import { COMPONENT_KEYS } from '@/types/theme';

export const RANDOM_ID_PREFIX = 'random-';
const RANDOM_SEED_LENGTH = 10;
const BASE36_ALPHABET = '0123456789abcdefghijklmnopqrstuvwxyz';
const RANDOM_SEED_RE = /^[a-z0-9]{10}$/;

const COLOR_KEYS: readonly (keyof ThemeColors)[] = [
  'page',
  'surface',
  'surfaceAlt',
  'inset',
  'textPrimary',
  'textSecondary',
  'textInverse',
  'accentPrimary',
  'accentSecondary',
  'accentHighlight',
  'border',
  'success',
  'warning',
  'danger',
];

function hashString(input: string, seed = 2166136261): number {
  let hash = seed;
  for (let index = 0; index < input.length; index += 1) {
    hash ^= input.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function createRng(seed: string): () => number {
  let a = hashString(seed, 0x9e3779b9) || 1;
  let b = hashString(seed, 0x85ebca6b) || 2;
  let c = hashString(seed, 0xc2b2ae35) || 3;
  let d = hashString(seed, 0x27d4eb2f) || 4;

  // Scramble initial state
  for (let index = 0; index < 12; index += 1) {
    const t = (((a + b) | 0) + d) | 0;
    d = (d + 1) | 0;
    a = b ^ (b >>> 9);
    b = (c + (c << 3)) | 0;
    c = ((c << 21) | (c >>> 11)) + t;
  }

  return () => {
    const t = (((a + b) | 0) + d) | 0;
    d = (d + 1) | 0;
    a = b ^ (b >>> 9);
    b = (c + (c << 3)) | 0;
    c = ((c << 21) | (c >>> 11)) + t;
    return (t >>> 0) / 4294967296;
  };
}

function randomSeedValue(): string {
  const cryptoObj = globalThis.crypto;
  if (cryptoObj?.getRandomValues) {
    let result = '';
    const bytes = new Uint8Array(16);
    while (result.length < RANDOM_SEED_LENGTH) {
      cryptoObj.getRandomValues(bytes);
      for (let index = 0; index < bytes.length && result.length < RANDOM_SEED_LENGTH; index += 1) {
        // 252 is the largest multiple of 36 below 256, avoiding modulo bias
        if (bytes[index] < 252) {
          result += BASE36_ALPHABET[bytes[index] % 36];
        }
      }
    }
    return result;
  }
  let result = '';
  for (let index = 0; index < RANDOM_SEED_LENGTH; index += 1) {
    result += BASE36_ALPHABET[Math.floor(Math.random() * 36)];
  }
  return result;
}

export function parseRandomSeed(styleParam: string): string | null {
  if (!styleParam.startsWith(RANDOM_ID_PREFIX)) return null;
  const seed = styleParam.slice(RANDOM_ID_PREFIX.length).toLowerCase();
  return RANDOM_SEED_RE.test(seed) ? seed : null;
}

function createRandomSeed(excludeSeed?: string): string {
  for (let attempt = 0; attempt < 32; attempt += 1) {
    const seed = randomSeedValue();
    if (seed !== excludeSeed) return seed;
  }
  const fallback = hashString(excludeSeed ?? '0')
    .toString(36)
    .padStart(RANDOM_SEED_LENGTH, '0')
    .slice(-RANDOM_SEED_LENGTH);
  return fallback === excludeSeed ? `${'0'.repeat(RANDOM_SEED_LENGTH - 1)}1` : fallback;
}

function seededShuffle<T>(items: readonly T[], rng: () => number): T[] {
  const pool = [...items];
  for (let index = pool.length - 1; index > 0; index -= 1) {
    const swap = Math.floor(rng() * (index + 1));
    [pool[index], pool[swap]] = [pool[swap], pool[index]];
  }
  return pool;
}

function modalShadow(preset: ThemePreset): string {
  const tally = new Map<string, number>();
  let best = 'none';
  let bestCount = 0;
  for (const key of COMPONENT_KEYS) {
    const shadow = preset.tokens.geometry[key].shadow;
    const next = (tally.get(shadow) ?? 0) + 1;
    tally.set(shadow, next);
    if (next > bestCount) {
      best = shadow;
      bestCount = next;
    }
  }
  return best;
}

function pickSources(presets: readonly ThemePreset[], rng: () => number): ThemePreset[] {
  const pool = seededShuffle(presets, rng);
  const picks: ThemePreset[] = [];
  for (let index = 0; index < 5; index += 1) {
    picks.push(pool[index % pool.length]);
  }
  if (modalShadow(picks[2]) === 'none') {
    const used = new Set(picks.map((preset) => preset.id));
    const replacement =
      pool.find((preset) => !used.has(preset.id) && modalShadow(preset) !== 'none') ??
      pool.find((preset) => modalShadow(preset) !== 'none');
    if (replacement) picks[2] = replacement;
  }
  return picks;
}

function cloneRadius(radius: CornerRadii): CornerRadii {
  return { tl: radius.tl, tr: radius.tr, br: radius.br, bl: radius.bl };
}

function cloneResponsive(responsive: ResponsiveTokens): ResponsiveTokens {
  return { tablet: { ...responsive.tablet }, mobile: { ...responsive.mobile } };
}

function unique(items: readonly string[]): string[] {
  const seen = new Set<string>();
  const result: string[] = [];
  for (const item of items) {
    const key = item.trim();
    if (!key || seen.has(key)) continue;
    seen.add(key);
    result.push(key);
  }
  return result;
}

function titleToken(preset: ThemePreset): string {
  const stripped = preset.name.replace(/^\s*\d+\.\s*/, '');
  const words = stripped.split(/[\s,·&/|\-]+/).filter(Boolean);
  return words.slice(0, 2).join(' ') || preset.headline;
}

function isColorLike(value: string): boolean {
  return /^(#[0-9a-f]|rgba?\(|hsla?\()/i.test(value.trim());
}

interface PaletteRemap {
  pattern: RegExp;
  colors: ReadonlyMap<string, string>;
}

function buildPaletteRemap(source: ThemeColors, target: ThemeColors): PaletteRemap {
  const colors = new Map<string, string>();
  for (const key of COLOR_KEYS) {
    const value = source[key].trim().toLowerCase();
    if (!colors.has(value)) colors.set(value, target[key]);
  }
  const keys = [...colors.keys()].filter(Boolean).map(escapeRegExp);
  const pattern = keys.length > 0 ? new RegExp(keys.join('|'), 'gi') : /$^/;
  return { pattern, colors };
}

function remapLiteral(value: string, remap: PaletteRemap): string {
  return value.replace(remap.pattern, (match) => remap.colors.get(match.toLowerCase()) ?? match);
}

function remapText(
  value: string,
  background: string,
  target: ThemeColors,
  remap: PaletteRemap,
): string {
  const mapped = remapLiteral(value, remap);
  if (!isColorLike(background) || !isColorLike(mapped)) return mapped;
  return ensureReadableForeground(background, mapped, target.textInverse, target.textPrimary);
}

function remapStates(
  source: ComponentStates,
  target: ThemeColors,
  remap: PaletteRemap,
): ComponentStates {
  const defaultBg = remapLiteral(source.defaultState.bg, remap);
  const hoverBg = remapLiteral(source.hover.bg, remap);
  const activeBg = remapLiteral(source.active.bg, remap);
  const onBg = remapLiteral(source.onState.bg, remap);
  const offBg = remapLiteral(source.offState.bg, remap);

  return {
    defaultState: {
      bg: defaultBg,
      text: remapText(source.defaultState.text, defaultBg, target, remap),
      border: remapLiteral(source.defaultState.border, remap),
      indicator: remapLiteral(source.defaultState.indicator, remap),
    },
    hover: {
      bg: hoverBg,
      text: remapText(source.hover.text, hoverBg, target, remap),
      border: remapLiteral(source.hover.border, remap),
      shadow: remapLiteral(source.hover.shadow, remap),
      ...(source.hover.scaleOrOffset ? { scaleOrOffset: source.hover.scaleOrOffset } : {}),
    },
    active: {
      bg: activeBg,
      text: remapText(source.active.text, activeBg, target, remap),
      border: remapLiteral(source.active.border, remap),
      shadow: remapLiteral(source.active.shadow, remap),
    },
    focusRing: {
      color: remapLiteral(source.focusRing.color, remap),
      width: source.focusRing.width,
      offset: source.focusRing.offset,
    },
    onState: {
      bg: onBg,
      text: remapText(source.onState.text, onBg, target, remap),
      border: remapLiteral(source.onState.border, remap),
      indicator: remapLiteral(source.onState.indicator, remap),
    },
    offState: {
      bg: offBg,
      text: remapText(source.offState.text, offBg, target, remap),
      border: remapLiteral(source.offState.border, remap),
      indicator: remapLiteral(source.offState.indicator, remap),
    },
  };
}

function buildGeometry(
  geometrySource: ThemePreset,
  stateSource: ThemePreset,
  paletteSource: ThemeColors,
): ThemeGeometry {
  const remap = buildPaletteRemap(stateSource.tokens.colors, paletteSource);
  const geometry = {} as ThemeGeometry;
  for (const key of COMPONENT_KEYS) {
    const authored = geometrySource.tokens.geometry[key];
    geometry[key] = {
      radius: cloneRadius(authored.radius),
      shadow: authored.shadow,
      borderWidth: authored.borderWidth,
      borderStyle: authored.borderStyle,
      cornerShape: authored.cornerShape,
      states: remapStates(stateSource.tokens.geometry[key].states, paletteSource, remap),
    };
  }
  return geometry;
}

function buildDirectives(
  palette: ThemePreset,
  type: ThemePreset,
  geometry: ThemePreset,
  states: ThemePreset,
  texture: ThemePreset,
  description: string,
): AiDirectives {
  const icon = type.iconStyle;
  return {
    vibe: `${description} Hold ${palette.tokens.colors.accentPrimary} as the only accent wash and keep it on small interactive surfaces.`,
    layoutRules: [
      `Frame the page with ${geometry.rulesLabel}.`,
      `Set display type in ${type.tokens.typography.display} and body copy in ${type.tokens.typography.body}.`,
      `Borrow the ${states.name} hover and active choreography at ${states.tokens.typography.transitionSpeed}.`,
      'Collapse to two columns at 1024px and one column at 640px with 44px touch targets.',
    ],
    doRules: [
      `Build surfaces from the ${palette.name} palette: page ${palette.tokens.colors.page}, surface ${palette.tokens.colors.surface}.`,
      `Keep the four-corner geometry from ${geometry.name} intact across every component.`,
      `Apply the ${texture.name} texture at ${texture.tokens.texture.opacity} opacity.`,
      `Use ${type.fontsLabel} and tabular numerics for metadata.`,
    ],
    dontRules: [
      'Do not import generic SaaS gradients, glass cards or default indigo.',
      'Do not flatten asymmetric four-corner radii to a single value.',
      `Do not use ${palette.tokens.colors.accentPrimary} as a large background wash.`,
      'Do not paint the ornament globally; scope it to the preset layer.',
    ],
    iconography: `Stroke ${icon.stroke}px with ${icon.cap} caps and ${icon.join} joins; ${icon.frame} framing${
      icon.glow === 'none' ? '' : ` and a ${icon.glow} glow`
    }.`,
  };
}

function buildTokens(
  palette: ThemePreset,
  type: ThemePreset,
  geometry: ThemePreset,
  states: ThemePreset,
  texture: ThemePreset,
): ThemeTokens {
  return {
    colors: { ...palette.tokens.colors },
    geometry: buildGeometry(geometry, states, palette.tokens.colors),
    typography: { ...type.tokens.typography },
    radiusScale: { ...geometry.tokens.radiusScale },
    texture: { ...texture.tokens.texture },
    responsive: cloneResponsive(geometry.tokens.responsive),
  };
}

/**
 * Synthesise a brand-new aesthetic by remixing coherent token groups from
 * five source presets. Pure with respect to the catalog: no preset is mutated,
 * and every call returns a fully resolved ThemePreset that the preview,
 * inspector and all four exporters can consume.
 *
 * When `seed` is provided it deterministically selects the same 5 source
 * presets and produces an identical ThemePreset. When omitted a fresh 10-char
 * base36 seed is generated (different from the active random seed).
 */
export function generateRandomTheme(
  presets: readonly ThemePreset[],
  previousId?: string,
  seed?: string,
): ThemePreset {
  if (presets.length === 0) throw new Error('Cannot generate a theme without presets.');

  const previousSeed = previousId ? parseRandomSeed(previousId) : null;
  const resolvedSeed = seed ?? createRandomSeed(previousSeed ?? undefined);
  const sources = pickSources(presets, createRng(resolvedSeed));
  const [palette, type, geometry, states, texture] = sources;
  const description =
    `A generated hybrid remixing the ${palette.name} palette, ${type.name} typography, ` +
    `${geometry.name} geometry, ${states.name} interaction states, and ${texture.name} surface texture.`;

  const sourceMotifs = unique([
    ...palette.motifs,
    ...type.motifs,
    ...geometry.motifs,
    ...states.motifs,
    ...texture.motifs,
  ]);
  const motifs = sourceMotifs.slice(0, 4);
  while (motifs.length < 4) motifs.push(`${titleToken(palette)} detail ${motifs.length + 1}`);

  const headline = `${titleToken(palette)} ${titleToken(type)}`;
  const number = String((hashString(resolvedSeed) % 99) + 1).padStart(2, '0');

  return {
    id: `${RANDOM_ID_PREFIX}${resolvedSeed}`,
    number,
    name: `${titleToken(palette)} × ${titleToken(geometry)}`,
    category: palette.category,
    era: palette.era === geometry.era ? palette.era : `${palette.era} / ${geometry.era}`,
    kicker: palette.kicker,
    headline,
    subline: description,
    motifs,
    editorial: {
      kicker: palette.editorial.kicker,
      title: `${titleToken(palette)} ${titleToken(type)} Specimen`,
      excerpt: description,
    },
    fontsLabel: type.fontsLabel,
    rulesLabel: geometry.rulesLabel,
    iconStyle: { ...type.iconStyle },
    polarity: palette.polarity,
    tokens: buildTokens(palette, type, geometry, states, texture),
    imageTreatment: { ...texture.imageTreatment },
    aiDirectives: buildDirectives(palette, type, geometry, states, texture, description),
    ornament: { ...texture.ornament },
  };
}
