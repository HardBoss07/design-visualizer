import type { ThemePreset } from '@/types/theme';
import { classifyAccentColor, classifyBaseColor } from './facets/color';
import { parseEraBucket } from './facets/era';
import { classifyCorners, classifySurface } from './facets/geometry';
import { classifyCaseMood, classifyFontStyle } from './facets/typography';
import type { PresetFacets } from './facets/types';
import { classifyVibe } from './facets/vibe';

export { classifyAccentColor, classifyBaseColor } from './facets/color';
export { parseEraBucket } from './facets/era';
export { classifyCorners, classifySurface } from './facets/geometry';
export {
  ACCENT_COLOR_OPTIONS,
  BASE_COLOR_OPTIONS,
  CASE_MOOD_OPTIONS,
  CATEGORY_OPTIONS,
  CORNER_OPTIONS,
  ERA_OPTIONS,
  FONT_STYLE_OPTIONS,
  ORNAMENT_OPTIONS,
  SURFACE_OPTIONS,
  VIBE_OPTIONS,
} from './facets/options';
export { classifyCaseMood, classifyFontStyle } from './facets/typography';
export type {
  AccentColor,
  BaseColor,
  CaseMood,
  CornerGeometry,
  EraBucket,
  FilterOption,
  FontStyle,
  OrnamentPresence,
  PresetFacets,
  SurfaceFinish,
  VibeTag,
} from './facets/types';
export { classifyVibe } from './facets/vibe';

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
