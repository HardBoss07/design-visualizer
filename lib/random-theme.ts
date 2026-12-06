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

/** Monotonic counter so every generated ID is unique inside the session. */
let sequence = 0;
/** Last source-group combination, so consecutive clicks never repeat it. */
let lastSignature = '';

function hashString(input: string): number {
  let hash = 2166136261;
  for (let index = 0; index < input.length; index += 1) {
    hash ^= input.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/** Deterministic Fisher-Yates over a copy; the caller owns the pool. */
function shuffle<T>(items: readonly T[]): T[] {
  const pool = [...items];
  for (let index = pool.length - 1; index > 0; index -= 1) {
    const swap = Math.floor(Math.random() * (index + 1));
    [pool[index], pool[swap]] = [pool[swap], pool[index]];
  }
  return pool;
}

/** Stable modal value used by the compacted export pipeline. */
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

/**
 * Five distinct source presets (repeats only if the catalog is tiny).
 * The geometry source must carry a non-default modal shadow so DESIGN.md's
 * shared token architecture always has a concrete shadow value to print.
 */
function pickSources(presets: readonly ThemePreset[]): ThemePreset[] {
  const pool = shuffle(presets);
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
  const words = stripped.split(/[\s,·&/|—-]+/).filter(Boolean);
  return words.slice(0, 2).join(' ') || preset.headline;
}

function isColorLike(value: string): boolean {
  return /^(#[0-9a-f]|rgba?\(|hsla?\()/i.test(value.trim());
}

interface PaletteRemap {
  pattern: RegExp;
  colors: ReadonlyMap<string, string>;
}

/**
 * Map every colour literal used by the state source onto the palette owner.
 * Unknown literals survive untouched, so unusual authored effects stay intact.
 */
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

/** Preserve the interaction choreography but re-seat its colours on Preset A. */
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
 */
export function generateRandomTheme(
  presets: readonly ThemePreset[],
  previousId?: string,
): ThemePreset {
  if (presets.length === 0) throw new Error('Cannot generate a theme without presets.');

  let sources = pickSources(presets);
  let signature = sources.map((preset) => preset.id).join('|');
  let attempts = 0;
  while (signature === lastSignature && attempts < 12) {
    sources = pickSources(presets);
    signature = sources.map((preset) => preset.id).join('|');
    attempts += 1;
  }
  lastSignature = signature;

  const [palette, type, geometry, states, texture] = sources;
  const description =
    `A generated hybrid remixing the ${palette.name} palette, ${type.name} typography, ` +
    `${geometry.name} geometry, ${states.name} interaction states, and ${texture.name} surface texture.`;

  const ownedSequence = sequence;
  sequence += 1;
  const hash = hashString(
    [palette.id, type.id, geometry.id, states.id, texture.id, ownedSequence].join('|'),
  );
  let id = `random-${ownedSequence.toString(36)}-${hash.toString(36)}`;
  while (id === previousId) id = `${id}-x`;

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
  const number = String((hash % 99) + 1).padStart(2, '0');

  return {
    id,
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
