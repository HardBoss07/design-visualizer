/**
 * Core type system for the Design Visualizer.
 * Every aesthetic is a token object; no theme is ever stored as static CSS.
 */

import type { ComponentStates, CornerShapeOption } from './states';
import type { PresetOrnament } from './ornament';

export type { OrnamentId, OrnamentPlacement, PresetOrnament } from './ornament';
export { NO_ORNAMENT } from './ornament';

export type {
  BorderStyle,
  BorderWidthKey,
  ColorAdjust,
  ComponentStates,
  CornerShape,
  CornerShapeOption,
  FocusRingStyle,
  InspectableElementTarget,
  PreviewState,
  PressedStateStyle,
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

export type Category =
  | 'Hardware & Tech'
  | 'Print & Editorial'
  | 'Retro & Subculture'
  | 'Tactile & Material'
  | 'Esoteric & Fringe';

export const CATEGORIES: readonly Category[] = [
  'Hardware & Tech',
  'Print & Editorial',
  'Retro & Subculture',
  'Tactile & Material',
  'Esoteric & Fringe',
];

/** Explicit four-corner radii. Every component stores all four corners. */
export interface CornerRadii {
  tl: string;
  tr: string;
  br: string;
  bl: string;
}

export type CornerKey = keyof CornerRadii;
export const CORNER_KEYS: readonly CornerKey[] = ['tl', 'tr', 'br', 'bl'];

export type ComponentKey =
  'card' | 'buttonPrimary' | 'buttonSecondary' | 'badge' | 'input' | 'toggle' | 'tab' | 'alert';

export const COMPONENT_KEYS: readonly ComponentKey[] = [
  'card',
  'buttonPrimary',
  'buttonSecondary',
  'badge',
  'input',
  'toggle',
  'tab',
  'alert',
];

export interface ComponentGeometry {
  radius: CornerRadii;
  shadow: string;
  borderWidth: string;
  borderStyle: string;
  cornerShape: CornerShapeOption;
  states: ComponentStates;
}

export interface ThemeGeometry {
  card: ComponentGeometry;
  buttonPrimary: ComponentGeometry;
  buttonSecondary: ComponentGeometry;
  badge: ComponentGeometry;
  input: ComponentGeometry;
  toggle: ComponentGeometry;
  tab: ComponentGeometry;
  alert: ComponentGeometry;
}

export interface ThemeColors {
  page: string;
  surface: string;
  surfaceAlt: string;
  inset: string;
  textPrimary: string;
  textSecondary: string;
  textInverse: string;
  accentPrimary: string;
  accentSecondary: string;
  accentHighlight: string;
  border: string;
  success: string;
  warning: string;
  danger: string;
}

export interface RadiusScale {
  sm: string;
  md: string;
  lg: string;
}

export interface ThemeTypography {
  display: string;
  body: string;
  mono: string;
  headlineTransform: 'uppercase' | 'none';
  headlineTracking: string;
  headlineWeight: string;
  transitionSpeed: string;
}

/**
 * Named texture shaders. Kept as a small vocabulary so the preview,
 * style.css and theme.css compilers emit the exact same pattern.
 */
export type ShaderKind =
  | 'none'
  | 'dots'
  | 'grid'
  | 'scanlines'
  | 'halftone'
  | 'diagonal'
  | 'radial'
  | 'paper'
  | 'stripes'
  | 'rings'
  | 'crosshatch'
  | 'stipple'
  | 'hazard'
  | 'conic'
  | 'checker'
  | 'weave';

export interface TextureShader {
  kind: ShaderKind;
  opacity: number;
  /** Pattern ink. Defaults to the border / text colour when omitted. */
  color?: string;
  /** Pattern tile size, e.g. "12px". */
  scale?: string;
}

export interface ImageTreatment {
  cssFilter: string;
  mixBlendMode: string;
  overlay: ShaderKind;
  overlayOpacity: number;
  overlays?: boolean;
}

/**
 * Responsive guideline block. Explicit tablet + mobile thresholds so the
 * preview and every exporter agree on collapse behaviour.
 */
export interface BreakpointTokens {
  maxWidth: string;
  containerMaxWidth: string;
  containerPadding: string;
  gridColumns: number;
  displaySize: string;
  headingSize: string;
  bodySize: string;
  surfacePadding: string;
  touchTarget: string;
}

export interface ResponsiveTokens {
  tablet: BreakpointTokens;
  mobile: BreakpointTokens;
}

export type Polarity = 'light' | 'dark';

export interface ThemeTokens {
  colors: ThemeColors;
  geometry: ThemeGeometry;
  typography: ThemeTypography;
  radiusScale: RadiusScale;
  texture: TextureShader;
  responsive: ResponsiveTokens;
}

export interface IconStyle {
  stroke: number;
  cap: 'butt' | 'round' | 'square';
  join: 'round' | 'miter' | 'bevel';
  frame: 'bevel' | 'circle' | 'reticle' | 'dial' | 'square' | 'offset' | 'none';
  fillAccent: boolean;
  glow: string;
}

export interface EditorialContent {
  kicker: string;
  title: string;
  excerpt: string;
}

/** Structured guidance for AI coding agents, emitted into DESIGN.md. */
export interface AiDirectives {
  vibe: string;
  layoutRules: string[];
  doRules: string[];
  dontRules: string[];
  iconography: string;
}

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

export type DeepPartial<T> = {
  [K in keyof T]?: T[K] extends object ? DeepPartial<T[K]> : T[K];
};

export type ResolvedThemeTokens = ThemeTokens;
