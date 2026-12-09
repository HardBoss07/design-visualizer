/**
 * Interactive state, corner-shape and inspection types.
 * Kept separate from theme.ts so every type file stays focused and compact.
 */

/** Named corner silhouette presets applied to component geometry. */
export type CornerShape =
  'sharp' | 'subtle' | 'rounded' | 'pill' | 'circle' | 'squircle' | 'chamfer' | 'notched';

/** Corner shape selection where `"custom"` keeps the authored four-corner radii. */
export type CornerShapeOption = CornerShape | 'custom';

/** CSS border-style values supported by component controls. */
export type BorderStyle =
  'solid' | 'dashed' | 'dotted' | 'double' | 'groove' | 'ridge' | 'inset' | 'outset' | 'none';

/** Named border width preset key. */
export type BorderWidthKey = 'none' | 'hairline' | 'medium' | 'thick' | 'heavy';

/** Hover interaction style tokens for a component family. */
export interface StateStyle {
  bg: string;
  text: string;
  border: string;
  shadow: string;
  /** Optional CSS transform applied on hover, such as `"translateY(-1px)"`. */
  scaleOrOffset?: string;
}

/** Active/pressed interaction style tokens for a component family. */
export interface PressedStateStyle {
  bg: string;
  text: string;
  border: string;
  shadow: string;
}

/** Fill, ink, border, and indicator colors for default/on/off states. */
export interface ToggleStateStyle {
  bg: string;
  text: string;
  border: string;
  indicator: string;
}

/** Focus-visible outline specification for keyboard accessibility. */
export interface FocusRingStyle {
  color: string;
  width: string;
  offset: string;
}

/** Full state machine token bundle attached to each component geometry block. */
export interface ComponentStates {
  defaultState: ToggleStateStyle;
  hover: StateStyle;
  active: PressedStateStyle;
  focusRing: FocusRingStyle;
  onState: ToggleStateStyle;
  offState: ToggleStateStyle;
}

/** Contextual inspector targets exposed by the preview stage. */
export type InspectableElementTarget =
  | 'heroHeader'
  | 'buttonPrimary'
  | 'buttonSecondary'
  | 'cardSurface'
  | 'badge'
  | 'textInput'
  | 'toggleSwitch'
  | 'checkbox'
  | 'radio'
  | 'rangeSlider'
  | 'select'
  | 'navigationTab'
  | 'tableRow'
  | 'alertBanner'
  | 'toast'
  | 'modal'
  | 'iconFrame'
  | 'typographyHeading'
  | 'mediaFrame';

/** Runtime-registered arbitrary preview element selected outside the curated targets. */
export type ArbitraryInspectTarget = `inspect-${string}`;

/** Any element currently selectable in inspect mode. */
export type InspectedElementTarget = InspectableElementTarget | ArbitraryInspectTarget;

/** Forced preview interaction state selectable from the element inspector. */
export type PreviewState = 'default' | 'hover' | 'active' | 'on' | 'off';

/** OKLCH color adjustment sliders applied on top of resolved preset tokens. */
export interface ColorAdjust {
  /** Hue rotation in degrees applied in OKLCH space. */
  hue: number;
  /** Multiplier applied to OKLCH chroma. */
  chroma: number;
  /** Contrast push between ink and page in the range -100 to 100. */
  contrast: number;
}

/** Neutral zero-adjustment baseline for {@link ColorAdjust}. */
export const NEUTRAL_COLOR_ADJUST: ColorAdjust = { hue: 0, chroma: 1, contrast: 0 };

/** Ordered list of selectable named corner shapes. */
export const CORNER_SHAPE_KEYS: readonly CornerShape[] = [
  'sharp',
  'subtle',
  'rounded',
  'pill',
  'circle',
  'squircle',
  'chamfer',
  'notched',
];

/** Ordered list of supported CSS border styles. */
export const BORDER_STYLES: readonly BorderStyle[] = [
  'solid',
  'dashed',
  'dotted',
  'double',
  'groove',
  'ridge',
  'inset',
  'outset',
  'none',
];

/** Standard border width presets with display labels and pixel lengths. */
export const BORDER_WIDTHS: readonly { key: BorderWidthKey; label: string; value: string }[] = [
  { key: 'none', label: 'None', value: '0px' },
  { key: 'hairline', label: 'Hairline', value: '1px' },
  { key: 'medium', label: 'Medium', value: '2px' },
  { key: 'thick', label: 'Thick', value: '3px' },
  { key: 'heavy', label: 'Heavy', value: '4px' },
];

/** All selectable preview states in inspector order. */
export const PREVIEW_STATES: readonly PreviewState[] = ['default', 'hover', 'active', 'on', 'off'];
