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
  activePresetId: string;
  overrides: DeepPartial<ThemeTokens>;
  polarity: Polarity;
  colorAdjust: ColorAdjust;
  activeSampleUrl: string;
  textureVisible: boolean;
  trinketsEnabled: boolean;
  inspectedElement: InspectableElementTarget | null;
  forcedPreviewState: PreviewState;
  highlightTargets: boolean;
}

export type WorkbenchAction =
  | { type: 'selectPreset'; id: string }
  | { type: 'stepPreset'; direction: 1 | -1 }
  | { type: 'shuffle' }
  | { type: 'setOverride'; path: readonly string[]; value: unknown }
  | { type: 'resetLeaf'; path: readonly string[] }
  | { type: 'resetAll' }
  | { type: 'setPolarity'; polarity: Polarity }
  | { type: 'togglePolarity' }
  | { type: 'setColorAdjust'; patch: Partial<ColorAdjust> }
  | { type: 'resetColorAdjust' }
  | { type: 'setSample'; url: string }
  | { type: 'toggleTexture' }
  | { type: 'toggleTrinkets' }
  | { type: 'inspectElement'; target: InspectableElementTarget | null }
  | { type: 'setForcedState'; previewState: PreviewState }
  | { type: 'toggleHighlightTargets' };

export interface WorkbenchContextValue {
  state: WorkbenchState;
  preset: ThemePreset;
  tokens: ThemeTokens;
  baseTokens: ThemeTokens;
  overrideCount: number;
  setPresetId: (id: string) => void;
  stepPreset: (direction: 1 | -1) => void;
  shuffle: () => void;
  setOverride: (path: readonly string[], value: unknown) => void;
  resetLeaf: (path: readonly string[]) => void;
  resetAll: () => void;
  setPolarity: (polarity: Polarity) => void;
  togglePolarity: () => void;
  setColorAdjust: (patch: Partial<ColorAdjust>) => void;
  resetColorAdjust: () => void;
  setSample: (url: string) => void;
  toggleTexture: () => void;
  toggleTrinkets: () => void;
  inspectElement: (target: InspectableElementTarget | null) => void;
  setForcedPreviewState: (previewState: PreviewState) => void;
  toggleHighlightTargets: () => void;
  hasOverride: (path: readonly string[]) => boolean;
}
