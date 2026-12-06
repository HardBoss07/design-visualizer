/**
 * Interactive state, corner-shape and inspection types.
 * Kept separate from theme.ts so both files stay focused and under the
 * repository's 250-line limit.
 */

export type CornerShape =
  'sharp' | 'subtle' | 'rounded' | 'pill' | 'circle' | 'squircle' | 'chamfer' | 'notched';

/** "custom" keeps the authored four-corner radii. */
export type CornerShapeOption = CornerShape | 'custom';

export type BorderStyle =
  'solid' | 'dashed' | 'dotted' | 'double' | 'groove' | 'ridge' | 'inset' | 'outset' | 'none';

export type BorderWidthKey = 'none' | 'hairline' | 'medium' | 'thick' | 'heavy';

export interface StateStyle {
  bg: string;
  text: string;
  border: string;
  shadow: string;
  /** Optional transform applied on hover, e.g. "translateY(-1px)". */
  scaleOrOffset?: string;
}

export interface PressedStateStyle {
  bg: string;
  text: string;
  border: string;
  shadow: string;
}

export interface ToggleStateStyle {
  bg: string;
  text: string;
  border: string;
  indicator: string;
}

export interface FocusRingStyle {
  color: string;
  width: string;
  offset: string;
}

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

export type PreviewState = 'default' | 'hover' | 'active' | 'on' | 'off';

export interface ColorAdjust {
  /** Hue rotation in degrees applied in OKLCH space. */
  hue: number;
  /** Multiplier applied to OKLCH chroma. */
  chroma: number;
  /** -100..100 contrast push between ink and page. */
  contrast: number;
}

export const NEUTRAL_COLOR_ADJUST: ColorAdjust = { hue: 0, chroma: 1, contrast: 0 };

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

export const BORDER_WIDTHS: readonly { key: BorderWidthKey; label: string; value: string }[] = [
  { key: 'none', label: 'None', value: '0px' },
  { key: 'hairline', label: 'Hairline', value: '1px' },
  { key: 'medium', label: 'Medium', value: '2px' },
  { key: 'thick', label: 'Thick', value: '3px' },
  { key: 'heavy', label: 'Heavy', value: '4px' },
];

export const PREVIEW_STATES: readonly PreviewState[] = ['default', 'hover', 'active', 'on', 'off'];
