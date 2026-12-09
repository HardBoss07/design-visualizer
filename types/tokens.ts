import type { ComponentStates, CornerShapeOption } from './states';

/** Explicit four-corner CSS radius strings stored per component. */
export interface CornerRadii {
  tl: string;
  tr: string;
  br: string;
  bl: string;
}

/** Valid corner position key inside {@link CornerRadii}. */
export type CornerKey = keyof CornerRadii;

/** Ordered corner keys matching CSS clockwise shorthand order. */
export const CORNER_KEYS: readonly CornerKey[] = ['tl', 'tr', 'br', 'bl'];

/** Supported UI primitive keys exposed in theme geometry tokens. */
export type ComponentKey =
  'card' | 'buttonPrimary' | 'buttonSecondary' | 'badge' | 'input' | 'toggle' | 'tab' | 'alert';

/** Ordered list of all component token groups. */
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

/** Geometry, border, corner-shape, and state styles for a single component family. */
export interface ComponentGeometry {
  radius: CornerRadii;
  shadow: string;
  borderWidth: string;
  borderStyle: string;
  cornerShape: CornerShapeOption;
  states: ComponentStates;
}

/** Per-component geometry dictionary for a theme. */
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

/** Core color palette tokens for surfaces, text, accents, borders, and statuses. */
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

/** Shared small, medium, and large radius scale tokens. */
export interface RadiusScale {
  sm: string;
  md: string;
  lg: string;
}

/** Typography stacks and motion timing tokens for a preset. */
export interface ThemeTypography {
  display: string;
  body: string;
  mono: string;
  headlineTransform: 'uppercase' | 'none';
  headlineTracking: string;
  displayLineHeight?: string;
  displayPaddingBottom?: string;
  headlineWeight: string;
  transitionSpeed: string;
}

/** Named procedural CSS shader vocabulary shared by preview and exporters. */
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
  | 'weave'
  | 'grain'
  | 'starfield';

/** Stage background shader specification. */
export interface TextureShader {
  kind: ShaderKind;
  opacity: number;
  /** Pattern ink; defaults to the border or text color when omitted. */
  color?: string;
  /** Pattern tile size, such as `"12px"`. */
  scale?: string;
}

/** Photographic filter and overlay settings for the CC0 image studio. */
export interface ImageTreatment {
  cssFilter: string;
  mixBlendMode: string;
  overlay: ShaderKind;
  overlayOpacity: number;
  overlays?: boolean;
}

/** Responsive layout and typography rules for a single viewport breakpoint. */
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

/** Tablet and mobile responsive token configuration. */
export interface ResponsiveTokens {
  tablet: BreakpointTokens;
  mobile: BreakpointTokens;
}

/** Optical backdrop blur and multi-stop stage/surface gradients. */
export interface SurfaceMaterial {
  backdropBlur: string;
  stageGradient: string;
  surfaceGradient: string;
}

/** Color-scheme polarity mode. */
export type Polarity = 'light' | 'dark';

/** Complete design token payload authored per theme preset. */
export interface ThemeTokens {
  colors: ThemeColors;
  geometry: ThemeGeometry;
  typography: ThemeTypography;
  radiusScale: RadiusScale;
  texture: TextureShader;
  responsive: ResponsiveTokens;
  surfaceMaterial?: SurfaceMaterial;
}

/** Recursive partial patch type used for runtime token overrides. */
export type DeepPartial<T> = {
  [K in keyof T]?: T[K] extends object ? DeepPartial<T[K]> : T[K];
};

/** Fully merged theme token tree after applying overrides. */
export type ResolvedThemeTokens = ThemeTokens;
