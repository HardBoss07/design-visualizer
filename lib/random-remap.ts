import { ensureReadableForeground } from '@/lib/color-math';
import { DEFAULT_SURFACE_MATERIAL } from '@/styles/presets/_defaults';
import type {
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

interface PaletteRemap {
  pattern: RegExp;
  colors: ReadonlyMap<string, string>;
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function cloneRadius(radius: CornerRadii): CornerRadii {
  return { tl: radius.tl, tr: radius.tr, br: radius.br, bl: radius.bl };
}

function cloneResponsive(responsive: ResponsiveTokens): ResponsiveTokens {
  return { tablet: { ...responsive.tablet }, mobile: { ...responsive.mobile } };
}

function isColorLike(value: string): boolean {
  return /^(#[0-9a-f]|rgba?\(|hsla?\()/i.test(value.trim());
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

function remapToggleFill(
  fill: ComponentStates['defaultState'],
  target: ThemeColors,
  remap: PaletteRemap,
): ComponentStates['defaultState'] {
  const bg = remapLiteral(fill.bg, remap);
  return {
    bg,
    text: remapText(fill.text, bg, target, remap),
    border: remapLiteral(fill.border, remap),
    indicator: remapLiteral(fill.indicator, remap),
  };
}

function remapStates(
  source: ComponentStates,
  target: ThemeColors,
  remap: PaletteRemap,
): ComponentStates {
  const hoverBg = remapLiteral(source.hover.bg, remap);
  const activeBg = remapLiteral(source.active.bg, remap);
  return {
    defaultState: remapToggleFill(source.defaultState, target, remap),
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
    onState: remapToggleFill(source.onState, target, remap),
    offState: remapToggleFill(source.offState, target, remap),
  };
}

/**
 * Build remixed geometry tokens combining structural geometry with remapped interaction states.
 *
 * @param geometrySource Preset supplying corner radii, borders, and shadows.
 * @param stateSource Preset supplying hover/active/focus state patterns.
 * @param paletteSource Target color palette to remap state colors onto.
 * @returns Complete theme geometry dictionary.
 */
export function buildRemixedGeometry(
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

/**
 * Assemble the complete token tree for a synthesized hybrid preset.
 *
 * @param palette Preset supplying colors.
 * @param type Preset supplying typography.
 * @param geometry Preset supplying geometry, radius scale, and responsive breakpoints.
 * @param states Preset supplying state choreography.
 * @param texture Preset supplying background texture shader.
 * @returns Fully resolved {@link ThemeTokens}.
 */
export function buildRemixedTokens(
  palette: ThemePreset,
  type: ThemePreset,
  geometry: ThemePreset,
  states: ThemePreset,
  texture: ThemePreset,
): ThemeTokens {
  return {
    colors: { ...palette.tokens.colors },
    geometry: buildRemixedGeometry(geometry, states, palette.tokens.colors),
    typography: { ...type.tokens.typography },
    radiusScale: { ...geometry.tokens.radiusScale },
    texture: { ...texture.tokens.texture },
    responsive: cloneResponsive(geometry.tokens.responsive),
    surfaceMaterial: {
      ...DEFAULT_SURFACE_MATERIAL,
      ...palette.tokens.surfaceMaterial,
    },
  };
}
