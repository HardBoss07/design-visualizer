import type {
  ColorAdjust,
  DeepPartial,
  InspectableElementTarget,
  Polarity,
  PreviewState,
  ThemePreset,
  ThemeTokens,
} from '@/types/theme';

export interface WorkbenchState {
  urlHydrated: boolean;
  activePresetId: string;
  /** A synthesized theme that is not part of the static preset registry. */
  customPreset: ThemePreset | null;
  overrides: DeepPartial<ThemeTokens>;
  polarity: Polarity;
  colorAdjust: ColorAdjust;
  activeSampleUrl: string;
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

export type WorkbenchAction =
  | { type: 'hydrateFromUrl'; style: string | null }
  | { type: 'selectPreset'; id: string }
  | { type: 'stepPreset'; direction: 1 | -1 }
  | { type: 'shuffle' }
  | { type: 'generateRandom'; preset: ThemePreset }
  | { type: 'setOverride'; path: readonly string[]; value: unknown }
  | { type: 'resetLeaf'; path: readonly string[] }
  | { type: 'resetAll' }
  | { type: 'setPolarity'; polarity: Polarity }
  | { type: 'togglePolarity' }
  | { type: 'setColorAdjust'; patch: Partial<ColorAdjust> }
  | { type: 'resetColorAdjust' }
  | { type: 'setSample'; url: string }
  | { type: 'toggleTexture' }
  | { type: 'toggleOrnaments' }
  | { type: 'toggleInspectMode' }
  | { type: 'setInspectMode'; value: boolean }
  | { type: 'setShiftHeld'; held: boolean }
  | { type: 'inspectElement'; target: InspectableElementTarget | null }
  | { type: 'setForcedState'; previewState: PreviewState }
  | { type: 'toggleHighlightTargets' };

export interface WorkbenchContextValue {
  state: WorkbenchState;
  preset: ThemePreset;
  tokens: ThemeTokens;
  baseTokens: ThemeTokens;
  overrideCount: number;
  inspectMode: boolean;
  isShiftHeld: boolean;
  /** True when either Inspect mode is toggled on or Shift is held. */
  isInspectActive: boolean;
  setPresetId: (id: string) => void;
  stepPreset: (direction: 1 | -1) => void;
  shuffle: () => void;
  generateRandomAesthetic: () => void;
  setOverride: (path: readonly string[], value: unknown) => void;
  resetLeaf: (path: readonly string[]) => void;
  resetAll: () => void;
  setPolarity: (polarity: Polarity) => void;
  togglePolarity: () => void;
  setColorAdjust: (patch: Partial<ColorAdjust>) => void;
  resetColorAdjust: () => void;
  setSample: (url: string) => void;
  toggleTexture: () => void;
  toggleOrnaments: () => void;
  toggleInspectMode: () => void;
  setInspectMode: (value: boolean) => void;
  inspectElement: (target: InspectableElementTarget | null) => void;
  setForcedPreviewState: (previewState: PreviewState) => void;
  toggleHighlightTargets: () => void;
  hasOverride: (path: readonly string[]) => boolean;
}
