/**
 * Core type system for the Design Visualizer.
 * Every aesthetic is a token object; no theme is ever stored as static CSS.
 */

import type { Category } from './categories';
import type { PresetOrnament } from './ornament';
import type { ImageTreatment, Polarity, ThemeTokens } from './tokens';

export type { Category } from './categories';
export { CATEGORIES, CATEGORY_FULL_NAMES } from './categories';
export type { OrnamentId, OrnamentPlacement, PresetOrnament } from './ornament';
export { NO_ORNAMENT } from './ornament';
export type {
  BorderStyle,
  BorderWidthKey,
  ColorAdjust,
  ComponentStates,
  CornerShape,
  CornerShapeOption,
  ArbitraryInspectTarget,
  FocusRingStyle,
  InspectedElementTarget,
  InspectableElementTarget,
  PressedStateStyle,
  PreviewState,
  StateStyle,
  ToggleStateStyle,
} from './states';
export {
  BORDER_STYLES,
  BORDER_WIDTHS,
  CORNER_SHAPE_KEYS,
  NEUTRAL_COLOR_ADJUST,
  PREVIEW_STATES,
} from './states';
export type {
  BreakpointTokens,
  ComponentGeometry,
  ComponentKey,
  CornerKey,
  CornerRadii,
  DeepPartial,
  ImageTreatment,
  Polarity,
  RadiusScale,
  ResolvedThemeTokens,
  ResponsiveTokens,
  ShaderKind,
  SurfaceMaterial,
  TextureShader,
  ThemeColors,
  ThemeGeometry,
  ThemeTokens,
  ThemeTypography,
} from './tokens';
export { COMPONENT_KEYS, CORNER_KEYS } from './tokens';

/** Stroke and framing configuration for specimen icons. */
export interface IconStyle {
  stroke: number;
  cap: 'butt' | 'round' | 'square';
  join: 'round' | 'miter' | 'bevel';
  frame: 'bevel' | 'circle' | 'reticle' | 'dial' | 'square' | 'offset' | 'none';
  fillAccent: boolean;
  glow: string;
}

/** Authored editorial card copy displayed in the preview stage. */
export interface EditorialContent {
  kicker: string;
  title: string;
  excerpt: string;
}

/** Structured guidance for AI coding agents emitted into DESIGN.md. */
export interface AiDirectives {
  vibe: string;
  layoutRules: string[];
  doRules: string[];
  dontRules: string[];
  iconography: string;
}

/** Complete catalog preset definition including tokens, directives, and ornament. */
export interface ThemePreset {
  id: string;
  number: string;
  name: string;
  category: Category;
  era: string;
  kicker: string;
  headline: string;
  subline: string;
  motifs: string[];
  editorial: EditorialContent;
  fontsLabel: string;
  rulesLabel: string;
  iconStyle: IconStyle;
  /** Base polarity of the authored palette. */
  polarity: Polarity;
  tokens: ThemeTokens;
  imageTreatment: ImageTreatment;
  aiDirectives: AiDirectives;
  ornament: PresetOrnament;
}
