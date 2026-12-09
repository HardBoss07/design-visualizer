import type { ComponentKey, InspectableElementTarget, PreviewState } from '@/types/theme';

/**
 * Editable semantic color token path displayed in the element inspector.
 */
export interface TokenColorPath {
  /** Human-readable field label. */
  label: string;
  /** Path segments into `ThemeTokens`. */
  path: readonly string[];
}

/**
 * Inspector configuration for a clickable stage element target.
 */
export interface InspectableDefinition {
  /** Machine-readable inspectable target key. */
  target: InspectableElementTarget;
  /** Human-readable element title. */
  label: string;
  /** Short inspector hint describing what tokens the element controls. */
  description: string;
  /** Component family key when the target exposes geometry and interactive states. */
  componentKey?: ComponentKey;
  /** State tabs available for editing and preview forcing. */
  stateTabs: readonly PreviewState[];
  /** Semantic token paths for elements without component geometry. */
  tokenColors?: readonly TokenColorPath[];
}

const BASE_STATES: readonly PreviewState[] = ['default', 'hover', 'active'];
const STATEFUL: readonly PreviewState[] = ['default', 'hover', 'active', 'on', 'off'];

/** Registry mapping every stage `data-inspectable` target to its inspector schema. */
export const INSPECTABLE_ELEMENTS: Record<InspectableElementTarget, InspectableDefinition> = {
  heroHeader: {
    target: 'heroHeader',
    label: 'Hero Header',
    description: 'Page-level title, kicker and stamp surface.',
    componentKey: 'card',
    stateTabs: BASE_STATES,
    tokenColors: [{ label: 'Heading ink', path: ['colors', 'textPrimary'] }],
  },
  buttonPrimary: {
    target: 'buttonPrimary',
    label: 'Primary Button',
    description: 'High-emphasis call to action with hover, active and focus tokens.',
    componentKey: 'buttonPrimary',
    stateTabs: BASE_STATES,
  },
  buttonSecondary: {
    target: 'buttonSecondary',
    label: 'Secondary Button',
    description: 'Quiet action with its own fill, border and hover behaviour.',
    componentKey: 'buttonSecondary',
    stateTabs: BASE_STATES,
  },
  cardSurface: {
    target: 'cardSurface',
    label: 'Card Surface',
    description: 'The primary elevated surface and its border geometry.',
    componentKey: 'card',
    stateTabs: BASE_STATES,
  },
  badge: {
    target: 'badge',
    label: 'Badge',
    description: 'Metadata chip used for eras, motifs and status.',
    componentKey: 'badge',
    stateTabs: BASE_STATES,
  },
  textInput: {
    target: 'textInput',
    label: 'Text Input',
    description: 'Form field with focus ring and hover border.',
    componentKey: 'input',
    stateTabs: BASE_STATES,
  },
  toggleSwitch: {
    target: 'toggleSwitch',
    label: 'Toggle Switch',
    description: 'Binary switch with explicit On and Off state tokens.',
    componentKey: 'toggle',
    stateTabs: STATEFUL,
  },
  checkbox: {
    target: 'checkbox',
    label: 'Checkbox',
    description: 'Check control sharing the toggle On/Off token pair.',
    componentKey: 'toggle',
    stateTabs: STATEFUL,
  },
  radio: {
    target: 'radio',
    label: 'Radio Button',
    description: 'Single-choice control driven by the toggle state tokens.',
    componentKey: 'toggle',
    stateTabs: STATEFUL,
  },
  rangeSlider: {
    target: 'rangeSlider',
    label: 'Range Slider',
    description: 'Continuous input with accent-filled track.',
    componentKey: 'input',
    stateTabs: BASE_STATES,
  },
  select: {
    target: 'select',
    label: 'Select Dropdown',
    description: 'Native select sharing input geometry and focus tokens.',
    componentKey: 'input',
    stateTabs: BASE_STATES,
  },
  navigationTab: {
    target: 'navigationTab',
    label: 'Navigation Tab',
    description: 'Segmented tab with explicit active and inactive states.',
    componentKey: 'tab',
    stateTabs: STATEFUL,
  },
  tableRow: {
    target: 'tableRow',
    label: 'Table Row',
    description: 'Ledger row with hover surface and status badges.',
    componentKey: 'card',
    stateTabs: BASE_STATES,
  },
  alertBanner: {
    target: 'alertBanner',
    label: 'Alert Banner',
    description: 'Feedback banner with info, success, warning and danger tones.',
    componentKey: 'alert',
    stateTabs: STATEFUL,
  },
  toast: {
    target: 'toast',
    label: 'Toast Notification',
    description: 'Floating confirmation with the alert token family.',
    componentKey: 'alert',
    stateTabs: STATEFUL,
  },
  modal: {
    target: 'modal',
    label: 'Modal Dialog',
    description: 'Dialog specimen using card geometry and border tokens.',
    componentKey: 'card',
    stateTabs: BASE_STATES,
  },
  iconFrame: {
    target: 'iconFrame',
    label: 'Icon Frame',
    description: 'Glyph frame sharing badge geometry.',
    componentKey: 'badge',
    stateTabs: BASE_STATES,
    tokenColors: [{ label: 'Glyph ink', path: ['colors', 'accentPrimary'] }],
  },
  typographyHeading: {
    target: 'typographyHeading',
    label: 'Typography Heading',
    description: 'Display and body type tokens.',
    stateTabs: ['default'],
    tokenColors: [
      { label: 'Primary ink', path: ['colors', 'textPrimary'] },
      { label: 'Muted ink', path: ['colors', 'textSecondary'] },
    ],
  },
  mediaFrame: {
    target: 'mediaFrame',
    label: 'Media Frame',
    description: 'Image surface, border and inset backdrop.',
    componentKey: 'card',
    stateTabs: ['default', 'hover'],
    tokenColors: [
      { label: 'Image backdrop', path: ['colors', 'inset'] },
      { label: 'Frame border', path: ['colors', 'border'] },
    ],
  },
};

/**
 * Looks up the inspector configuration for a stage element target.
 * @param target Inspectable target identifier or `null` when nothing is selected.
 * @returns Matching `InspectableDefinition`, or `null` when `target` is `null`.
 */
export function inspectableDefinition(
  target: InspectableElementTarget | null,
): InspectableDefinition | null {
  return target ? INSPECTABLE_ELEMENTS[target] : null;
}
