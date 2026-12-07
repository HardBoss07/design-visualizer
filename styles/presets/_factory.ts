import type {
  AiDirectives,
  Category,
  CornerRadii,
  ImageTreatment,
  RadiusScale,
  ResponsiveTokens,
  ThemeColors,
  ThemePreset,
  ThemeTokens,
  ThemeTypography,
  TextureShader,
  IconStyle,
  EditorialContent,
  Polarity,
  PresetOrnament,
} from '@/types/theme';
import { NO_ORNAMENT } from '@/types/theme';
import {
  DEFAULT_IMAGE_TREATMENT,
  DEFAULT_RADIUS_SCALE,
  DEFAULT_RESPONSIVE,
  normalizeGeometry,
  type ThemeGeometryInput,
} from './_defaults';

/** 4-corner helper: pass one value for all corners, or tl, tr, br, bl. */
export function corners(tl: string, tr = tl, br = tl, bl = tl): CornerRadii {
  return { tl, tr, br, bl };
}

/** Stamp a directory's taxonomy category onto every preset exported by its barrel. */
export function tagCategory(category: Category, presets: readonly ThemePreset[]): ThemePreset[] {
  return presets.map((preset) => (preset.category === category ? preset : { ...preset, category }));
}

export type PresetColorsInput = Omit<ThemeColors, 'success' | 'warning' | 'danger'> &
  Partial<Pick<ThemeColors, 'success' | 'warning' | 'danger'>>;

export { DEFAULT_IMAGE_TREATMENT, DEFAULT_RADIUS_SCALE, DEFAULT_RESPONSIVE };

export interface PresetTokensInput {
  colors: PresetColorsInput;
  geometry: ThemeGeometryInput;
  typography: ThemeTypography;
  texture: TextureShader;
  radiusScale?: RadiusScale;
  responsive?: ResponsiveTokens;
}

export interface DefinePresetInput {
  id: string;
  number: string;
  name: string;
  category?: Category;
  era: string;
  kicker: string;
  headline: string;
  subline: string;
  motifs: string[];
  editorial: EditorialContent;
  fontsLabel: string;
  rulesLabel: string;
  iconStyle: IconStyle;
  tokens: PresetTokensInput;
  polarity?: Polarity;
  imageTreatment?: ImageTreatment;
  aiDirectives?: AiDirectives;
  ornament?: PresetOrnament;
}

const FALLBACK_STATES = {
  success: '#2E9E5B',
  warning: '#D99A1B',
  danger: '#D64545',
} as const;

function resolveColors(input: PresetColorsInput): ThemeColors {
  return {
    ...input,
    success: input.success ?? FALLBACK_STATES.success,
    warning: input.warning ?? FALLBACK_STATES.warning,
    danger: input.danger ?? FALLBACK_STATES.danger,
  };
}

function defaultDirectives(input: DefinePresetInput): AiDirectives {
  const [
    material = 'the primary material',
    accent = 'the accent',
    detail = 'the signature detail',
  ] = input.motifs;
  return {
    vibe: `${input.headline} is a ${input.era} ${(input.category ?? 'Contemporary & Tactile').toLowerCase()} aesthetic. ${input.subline} Preserve ${material} above generic modern UI conventions.`,
    layoutRules: [
      `Frame the page with ${input.rulesLabel}.`,
      `Reserve ${accent} for state, emphasis and interactive affordances.`,
      `Use ${detail} as a functional detail rather than ornament.`,
      'Collapse to two columns at 1024px and one column at 640px.',
    ],
    doRules: [
      `Build surfaces from ${material}.`,
      'Respect the authored four-corner radii, corner shape and border weight.',
      'Use tabular numerics for telemetry and metadata.',
      'Keep 44px minimum touch targets on mobile controls.',
    ],
    dontRules: [
      'Do not substitute default SaaS gradients or glass cards.',
      'Do not flatten corner geometry to a single radius.',
      `Do not use ${accent} as a large background wash.`,
    ],
    iconography: `Stroke ${input.iconStyle.stroke}px with ${input.iconStyle.cap} caps and ${input.iconStyle.join} joins; ${input.iconStyle.frame} framing${input.iconStyle.glow === 'none' ? '' : ` and a ${input.iconStyle.glow} glow`}.`,
  };
}

/** Build a fully-resolved preset with safe defaults for every token group. */
export function definePreset(input: DefinePresetInput): ThemePreset {
  const colors = resolveColors(input.tokens.colors);
  const tokens: ThemeTokens = {
    colors,
    geometry: normalizeGeometry(input.tokens.geometry, colors),
    typography: input.tokens.typography,
    texture: input.tokens.texture,
    radiusScale: input.tokens.radiusScale ?? DEFAULT_RADIUS_SCALE,
    responsive: input.tokens.responsive ?? DEFAULT_RESPONSIVE,
  };

  return {
    id: input.id,
    number: input.number,
    name: input.name,
    category: input.category ?? 'Contemporary & Tactile',
    era: input.era,
    kicker: input.kicker,
    headline: input.headline,
    subline: input.subline,
    motifs: input.motifs,
    editorial: input.editorial,
    fontsLabel: input.fontsLabel,
    rulesLabel: input.rulesLabel,
    iconStyle: input.iconStyle,
    polarity: input.polarity ?? 'light',
    tokens,
    imageTreatment: input.imageTreatment ?? DEFAULT_IMAGE_TREATMENT,
    aiDirectives: input.aiDirectives ?? defaultDirectives(input),
    ornament: input.ornament ?? NO_ORNAMENT,
  };
}
