'use client';

import { createContext, useCallback, useContext, useMemo, useReducer, type ReactNode } from 'react';
import { adjustTokens, invertPolarity } from '@/lib/color-math';
import { deepMerge, deleteLeafPath, hasLeafPath, setLeafPath } from '@/lib/merge-tokens';
import { DEFAULT_SAMPLE_URL } from '@/lib/samples';
import { PRESETS, getPresetById, neighbouringPreset, randomPresetId } from '@/styles/registry';
import type { InspectableElementTarget, PreviewState } from '@/types/theme';
import { NEUTRAL_COLOR_ADJUST } from '@/types/theme';
import type { WorkbenchAction, WorkbenchContextValue, WorkbenchState } from './workbench-types';

const initialPreset = PRESETS[0];

const initialState: WorkbenchState = {
  activePresetId: initialPreset.id,
  overrides: {},
  polarity: initialPreset.polarity,
  colorAdjust: NEUTRAL_COLOR_ADJUST,
  activeSampleUrl: DEFAULT_SAMPLE_URL,
  textureVisible: true,
  trinketsEnabled: true,
  inspectedElement: null,
  forcedPreviewState: 'default',
  highlightTargets: false,
};

function reducer(state: WorkbenchState, action: WorkbenchAction): WorkbenchState {
  switch (action.type) {
    case 'selectPreset': {
      const preset = getPresetById(action.id);
      return {
        ...state,
        activePresetId: preset.id,
        overrides: {},
        polarity: preset.polarity,
        colorAdjust: NEUTRAL_COLOR_ADJUST,
        inspectedElement: null,
      };
    }
    case 'stepPreset': {
      const preset = neighbouringPreset(state.activePresetId, action.direction);
      return {
        ...state,
        activePresetId: preset.id,
        overrides: {},
        polarity: preset.polarity,
        colorAdjust: NEUTRAL_COLOR_ADJUST,
        inspectedElement: null,
      };
    }
    case 'shuffle': {
      const id = randomPresetId(state.activePresetId);
      const preset = getPresetById(id);
      return {
        ...state,
        activePresetId: id,
        overrides: {},
        polarity: preset.polarity,
        colorAdjust: NEUTRAL_COLOR_ADJUST,
        inspectedElement: null,
      };
    }
    case 'setOverride':
      return { ...state, overrides: setLeafPath(state.overrides, action.path, action.value) };
    case 'resetLeaf':
      return { ...state, overrides: deleteLeafPath(state.overrides, action.path) };
    case 'resetAll':
      return {
        ...state,
        overrides: {},
        colorAdjust: NEUTRAL_COLOR_ADJUST,
        polarity: getPresetById(state.activePresetId).polarity,
      };
    case 'setPolarity':
      return { ...state, polarity: action.polarity };
    case 'togglePolarity':
      return { ...state, polarity: state.polarity === 'light' ? 'dark' : 'light' };
    case 'setColorAdjust':
      return { ...state, colorAdjust: { ...state.colorAdjust, ...action.patch } };
    case 'resetColorAdjust':
      return { ...state, colorAdjust: NEUTRAL_COLOR_ADJUST };
    case 'setSample':
      return { ...state, activeSampleUrl: action.url };
    case 'toggleTexture':
      return { ...state, textureVisible: !state.textureVisible };
    case 'toggleTrinkets':
      return { ...state, trinketsEnabled: !state.trinketsEnabled };
    case 'inspectElement':
      return {
        ...state,
        inspectedElement: action.target,
        forcedPreviewState: action.target ? 'default' : state.forcedPreviewState,
      };
    case 'setForcedState':
      return { ...state, forcedPreviewState: action.previewState };
    case 'toggleHighlightTargets':
      return { ...state, highlightTargets: !state.highlightTargets };
    default:
      return state;
  }
}

const WorkbenchContext = createContext<WorkbenchContextValue | null>(null);

function countLeaves(value: unknown): number {
  if (typeof value !== 'object' || value === null) return 1;
  return Object.values(value).reduce<number>((total, child) => total + countLeaves(child), 0);
}

export function WorkbenchProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  const preset = getPresetById(state.activePresetId);

  const baseTokens = useMemo(
    () => deepMerge(preset.tokens, state.overrides),
    [preset.tokens, state.overrides],
  );

  const tokens = useMemo(() => {
    const tuned = adjustTokens(baseTokens, state.colorAdjust);
    return invertPolarity(tuned, state.polarity);
  }, [baseTokens, state.colorAdjust, state.polarity]);

  const setOverride = useCallback(
    (path: readonly string[], value: unknown) => dispatch({ type: 'setOverride', path, value }),
    [],
  );
  const resetLeaf = useCallback(
    (path: readonly string[]) => dispatch({ type: 'resetLeaf', path }),
    [],
  );
  const inspectElement = useCallback(
    (target: InspectableElementTarget | null) => dispatch({ type: 'inspectElement', target }),
    [],
  );
  const setForcedPreviewState = useCallback(
    (previewState: PreviewState) => dispatch({ type: 'setForcedState', previewState }),
    [],
  );
  const toggleHighlightTargets = useCallback(
    () => dispatch({ type: 'toggleHighlightTargets' }),
    [],
  );

  const value = useMemo<WorkbenchContextValue>(
    () => ({
      state,
      preset,
      tokens,
      baseTokens,
      overrideCount: countLeaves(state.overrides),
      setPresetId: (id) => dispatch({ type: 'selectPreset', id }),
      stepPreset: (direction) => dispatch({ type: 'stepPreset', direction }),
      shuffle: () => dispatch({ type: 'shuffle' }),
      setOverride,
      resetLeaf,
      resetAll: () => dispatch({ type: 'resetAll' }),
      setPolarity: (polarity) => dispatch({ type: 'setPolarity', polarity }),
      togglePolarity: () => dispatch({ type: 'togglePolarity' }),
      setColorAdjust: (patch) => dispatch({ type: 'setColorAdjust', patch }),
      resetColorAdjust: () => dispatch({ type: 'resetColorAdjust' }),
      setSample: (url) => dispatch({ type: 'setSample', url }),
      toggleTexture: () => dispatch({ type: 'toggleTexture' }),
      toggleTrinkets: () => dispatch({ type: 'toggleTrinkets' }),
      inspectElement,
      setForcedPreviewState,
      toggleHighlightTargets,
      hasOverride: (path) => hasLeafPath(state.overrides, path),
    }),
    [
      state,
      preset,
      tokens,
      baseTokens,
      setOverride,
      resetLeaf,
      inspectElement,
      setForcedPreviewState,
      toggleHighlightTargets,
    ],
  );

  return <WorkbenchContext.Provider value={value}>{children}</WorkbenchContext.Provider>;
}

export function useWorkbench(): WorkbenchContextValue {
  const context = useContext(WorkbenchContext);
  if (!context) throw new Error('useWorkbench must be used inside WorkbenchProvider');
  return context;
}
