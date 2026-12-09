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

/** Resolved per-component geometry declarations ready for CSS emission. */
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

/** Compacted geometry and emitted delta variables for a single UI component. */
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

/** Shared lossless compacted specification consumed by all export compilers. */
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

/** Map from component token keys to kebab-case CSS custom property slugs. */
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

/** Component slugs that expose binary on/off interactive state variables. */
export const STATEFUL_COMPONENTS = ['toggle', 'tab', 'alert'] as const;

/** Map from compacted geometry property keys to CSS custom property suffixes. */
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
