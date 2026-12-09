import type { ParsedThemeUrlState } from '@/lib/theme-url';
import type { SavedCustomTheme } from '@/store/saved-themes';
import type {
  ColorAdjust,
  DeepPartial,
  InspectableElementTarget,
  Polarity,
  PreviewState,
  ThemePreset,
  ThemeTokens,
} from '@/types/theme';

/** Switchable preview stage page archetypes. */
export type PreviewPageId = 'specimen' | 'dashboard' | 'editorial' | 'landing';

/** In-memory workbench state driving the active aesthetic, inspector, and preview stage. */
export interface WorkbenchState {
  urlHydrated: boolean;
  hashHydrated: boolean;
  activePresetId: string;
  /** Deterministic 10-character seed when a generated hybrid theme is active. */
  randomSeed: string | null;
  /** A synthesized theme that is not part of the static preset registry. */
  customPreset: ThemePreset | null;
  overrides: DeepPartial<ThemeTokens>;
  polarity: Polarity;
  colorAdjust: ColorAdjust;
  activeSampleUrl: string;
  activePreviewPage: PreviewPageId;
  textureVisible: boolean;
  ornamentsEnabled: boolean;
  /** When true the stage locks into Inspect mode so plain clicks select elements. */
  inspectMode: boolean;
  /** Whether the Shift key is currently held, enabling transient inspection. */
  isShiftHeld: boolean;
  inspectedElement: InspectableElementTarget | null;
  forcedPreviewState: PreviewState;
  highlightTargets: boolean;
}

/** Discriminated union of all state transitions supported by the workbench reducer. */
export type WorkbenchAction =
  | { type: 'hydrateFromUrl'; parsed: ParsedThemeUrlState; hasHashDiff?: boolean }
  | { type: 'hydrateHashOverrides'; overrides: DeepPartial<ThemeTokens> | null }
  | { type: 'selectPreset'; id: string }
  | { type: 'stepPreset'; direction: 1 | -1 }
  | { type: 'shuffle' }
  | { type: 'generateRandom'; preset: ThemePreset; seed: string | null }
  | { type: 'loadSavedTheme'; saved: SavedCustomTheme }
  | { type: 'setOverride'; path: readonly string[]; value: unknown }
  | { type: 'resetLeaf'; path: readonly string[] }
  | { type: 'resetAll' }
  | { type: 'setPolarity'; polarity: Polarity }
  | { type: 'togglePolarity' }
  | { type: 'setColorAdjust'; patch: Partial<ColorAdjust> }
  | { type: 'resetColorAdjust' }
  | { type: 'setSample'; url: string }
  | { type: 'setPreviewPage'; page: PreviewPageId }
  | { type: 'toggleTexture' }
  | { type: 'toggleOrnaments' }
  | { type: 'toggleInspectMode' }
  | { type: 'setInspectMode'; value: boolean }
  | { type: 'setShiftHeld'; held: boolean }
  | { type: 'inspectElement'; target: InspectableElementTarget | null }
  | { type: 'setForcedState'; previewState: PreviewState }
  | { type: 'toggleHighlightTargets' };

/** Public context and hook contract consumed by workbench controls and preview components. */
export interface WorkbenchContextValue {
  state: WorkbenchState;
  preset: ThemePreset;
  tokens: ThemeTokens;
  baseTokens: ThemeTokens;
  /** Resolved un-inverted tokens including `colorAdjust` for diff serialization & saving. */
  customizedTokens: ThemeTokens;
  overrideCount: number;
  hasCustomModifications: boolean;
  inspectMode: boolean;
  isShiftHeld: boolean;
  /** True when either Inspect mode is toggled on or Shift is held. */
  isInspectActive: boolean;
  setPresetId: (id: string) => void;
  stepPreset: (direction: 1 | -1) => void;
  shuffle: () => void;
  generateRandomAesthetic: () => void;
  loadSavedTheme: (saved: SavedCustomTheme) => void;
  setOverride: (path: readonly string[], value: unknown) => void;
  resetLeaf: (path: readonly string[]) => void;
  resetAll: () => void;
  setPolarity: (polarity: Polarity) => void;
  togglePolarity: () => void;
  setColorAdjust: (patch: Partial<ColorAdjust>) => void;
  resetColorAdjust: () => void;
  setSample: (url: string) => void;
  setPreviewPage: (page: PreviewPageId) => void;
  toggleTexture: () => void;
  toggleOrnaments: () => void;
  toggleInspectMode: () => void;
  setInspectMode: (value: boolean) => void;
  inspectElement: (target: InspectableElementTarget | null) => void;
  setForcedPreviewState: (previewState: PreviewState) => void;
  toggleHighlightTargets: () => void;
  hasOverride: (path: readonly string[]) => boolean;
  getShareableUrl: (baseUrl?: string) => string;
}
