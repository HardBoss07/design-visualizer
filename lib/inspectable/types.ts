import type {
  ArbitraryInspectTarget,
  ComponentKey,
  InspectedElementTarget,
  PreviewState,
} from '@/types/theme';

/**
 * Read-only snapshot of an arbitrary preview element selected outside the curated targets.
 */
export interface ArbitraryInspectInfo {
  target: ArbitraryInspectTarget;
  label: string;
  tag: string;
  className: string;
  tokenVars: readonly { name: string; value: string }[];
}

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
  target: InspectedElementTarget;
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
  /** Computed token bindings for a runtime-registered arbitrary element. */
  arbitrary?: ArbitraryInspectInfo;
}
