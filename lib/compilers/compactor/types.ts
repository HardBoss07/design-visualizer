import type { ComponentKey, ImageTreatment, PresetOrnament, ThemeTokens } from '@/types/theme';

/** Options shared by the compacting pass across every export backend. */
export interface ExportOptions {
  imageTreatment?: ImageTreatment;
  ornament?: PresetOrnament;
  ornamentsEnabled?: boolean;
}

/** The nine shared geometry properties tracked by the base + delta model. */
export type CompactedGeometryKey =
  | 'radius'
  | 'border'
  | 'borderWidth'
  | 'borderStyle'
  | 'borderColor'
  | 'shadow'
  | 'cornerShape'
  | 'clipPath'
  | 'focusWidth'
  | 'focusOffset';

export interface CompactedGeometry {
  /** Normalised shorthand: one value when all four corners match. */
  radius: string;
  border: string;
  borderWidth: string;
  borderStyle: string;
  borderColor: string;
  shadow: string;
  cornerShape: string;
  clipPath: string;
  focusWidth: string;
  focusOffset: string;
}

export interface CompactedComponent {
  key: ComponentKey;
  slug: string;
  /** Effective geometry, after the modal base has been merged with deltas. */
  geometry: CompactedGeometry;
  /** Only the variables actually emitted for this component. */
  vars: Record<string, string>;
  /** Geometry properties emitted as component-specific overrides. */
  deltas: CompactedGeometryKey[];
}

export interface CompactedDesignSpec {
  /** Source token tree, retained for non-geometry helpers (shaders, fonts, tables). */
  tokens: ThemeTokens;
  /** Global variables: colours, typography, radius scale, texture and responsive. */
  baseVars: Record<string, string>;
  /** Shared modal geometry, emitted once as `--ds-comp-*`. */
  componentBaseVars: Record<string, string>;
  components: CompactedComponent[];
  /** Components allowed to carry `-on-*` / `-off-*` state variables. */
  statefulSlugs: readonly string[];
  /** Redundant aliases rewritten to reference the canonical token. */
  aliases: Record<string, string>;
  /** Image treatment variables, merged into the single `:root` block. */
  imageVars: Record<string, string>;
}

export const COMPONENT_SLUGS: Record<ComponentKey, string> = {
  card: 'card',
  buttonPrimary: 'button-primary',
  buttonSecondary: 'button-secondary',
  badge: 'badge',
  input: 'input',
  toggle: 'toggle',
  tab: 'tab',
  alert: 'alert',
};

export const STATEFUL_COMPONENTS = ['toggle', 'tab', 'alert'] as const;

export const GEOMETRY_CSS_PROP: Record<Exclude<CompactedGeometryKey, 'border'>, string> = {
  radius: 'radius',
  borderWidth: 'border-width',
  borderStyle: 'border-style',
  borderColor: 'border-color',
  shadow: 'shadow',
  cornerShape: 'corner-shape',
  clipPath: 'clip-path',
  focusWidth: 'focus-width',
  focusOffset: 'focus-offset',
};
