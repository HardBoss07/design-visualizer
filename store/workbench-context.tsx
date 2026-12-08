'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useRef,
  type ReactNode,
} from 'react';
import { adjustTokens, invertPolarity } from '@/lib/color-math';
import { deepMerge, deleteLeafPath, hasLeafPath, setLeafPath } from '@/lib/merge-tokens';
import { generateRandomTheme, parseRandomSeed } from '@/lib/random-theme';
import { DEFAULT_SAMPLE_URL } from '@/lib/samples';
import {
  PRESETS,
  findPresetById,
  getPresetById,
  neighbouringPreset,
  randomPresetId,
} from '@/styles/registry';
import type { InspectableElementTarget, PreviewState } from '@/types/theme';
import { NEUTRAL_COLOR_ADJUST } from '@/types/theme';
import type { WorkbenchAction, WorkbenchContextValue, WorkbenchState } from './workbench-types';

const initialPreset = PRESETS[0];

const initialState: WorkbenchState = {
  urlHydrated: false,
  activePresetId: initialPreset.id,
  customPreset: null,
  overrides: {},
  polarity: initialPreset.polarity,
  colorAdjust: NEUTRAL_COLOR_ADJUST,
  activeSampleUrl: DEFAULT_SAMPLE_URL,
  textureVisible: true,
  ornamentsEnabled: true,
  inspectMode: false,
  isShiftHeld: false,
  inspectedElement: null,
  forcedPreviewState: 'default',
  highlightTargets: false,
};

function readStyleParam(): string | null {
  if (typeof window === 'undefined') return null;
  return new URLSearchParams(window.location.search).get('style');
}

function syncStyleParam(styleId: string): void {
  if (typeof window === 'undefined') return;
  const url = new URL(window.location.href);
  if (url.searchParams.get('style') === styleId) return;
  url.searchParams.set('style', styleId);
  window.history.replaceState(window.history.state, '', url.toString());
}

function reducer(state: WorkbenchState, action: WorkbenchAction): WorkbenchState {
  switch (action.type) {
    case 'hydrateFromUrl': {
      if (state.urlHydrated) return state;
      const style = action.style;
      if (!style) return { ...state, urlHydrated: true };
      const seed = parseRandomSeed(style);
      if (seed) {
        const preset = generateRandomTheme(PRESETS, undefined, seed);
        return {
          ...state,
          urlHydrated: true,
          activePresetId: preset.id,
          customPreset: preset,
          overrides: {},
          polarity: preset.polarity,
          colorAdjust: NEUTRAL_COLOR_ADJUST,
          inspectedElement: null,
          forcedPreviewState: 'default',
        };
      }
      const found = findPresetById(style);
      if (found) {
        return {
          ...state,
          urlHydrated: true,
          activePresetId: found.id,
          customPreset: null,
          overrides: {},
          polarity: found.polarity,
          colorAdjust: NEUTRAL_COLOR_ADJUST,
          inspectedElement: null,
        };
      }
      return { ...state, urlHydrated: true };
    }
    case 'selectPreset': {
      const preset = getPresetById(action.id);
      return {
        ...state,
        activePresetId: preset.id,
        customPreset: null,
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
        customPreset: null,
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
        customPreset: null,
        overrides: {},
        polarity: preset.polarity,
        colorAdjust: NEUTRAL_COLOR_ADJUST,
        inspectedElement: null,
      };
    }
    case 'generateRandom': {
      const preset = action.preset;
      return {
        ...state,
        activePresetId: preset.id,
        customPreset: preset,
        overrides: {},
        polarity: preset.polarity,
        colorAdjust: NEUTRAL_COLOR_ADJUST,
        inspectedElement: null,
        forcedPreviewState: 'default',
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
        polarity: (state.customPreset ?? getPresetById(state.activePresetId)).polarity,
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
    case 'toggleOrnaments':
      return { ...state, ornamentsEnabled: !state.ornamentsEnabled };
    case 'toggleInspectMode':
      return { ...state, inspectMode: !state.inspectMode };
    case 'setInspectMode':
      return state.inspectMode === action.value ? state : { ...state, inspectMode: action.value };
    case 'setShiftHeld':
      return state.isShiftHeld === action.held ? state : { ...state, isShiftHeld: action.held };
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
  const preset = state.customPreset ?? getPresetById(state.activePresetId);
  const activePresetIdRef = useRef(state.activePresetId);
  activePresetIdRef.current = state.activePresetId;

  useEffect(() => {
    dispatch({ type: 'hydrateFromUrl', style: readStyleParam() });
  }, []);

  useEffect(() => {
    if (!state.urlHydrated) return;
    syncStyleParam(state.activePresetId);
  }, [state.urlHydrated, state.activePresetId]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Shift') dispatch({ type: 'setShiftHeld', held: true });
    };
    const handleKeyUp = (event: KeyboardEvent) => {
      if (event.key === 'Shift') dispatch({ type: 'setShiftHeld', held: false });
    };
    const handleBlur = () => dispatch({ type: 'setShiftHeld', held: false });

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    window.addEventListener('blur', handleBlur);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      window.removeEventListener('blur', handleBlur);
    };
  }, []);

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
  const toggleInspectMode = useCallback(() => dispatch({ type: 'toggleInspectMode' }), []);
  const setInspectMode = useCallback(
    (value: boolean) => dispatch({ type: 'setInspectMode', value }),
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
  const setPresetId = useCallback((id: string) => dispatch({ type: 'selectPreset', id }), []);
  const stepPreset = useCallback(
    (direction: -1 | 1) => dispatch({ type: 'stepPreset', direction }),
    [],
  );
  const shuffle = useCallback(() => dispatch({ type: 'shuffle' }), []);
  const resetAll = useCallback(() => dispatch({ type: 'resetAll' }), []);
  const setPolarity = useCallback(
    (polarity: Parameters<WorkbenchContextValue['setPolarity']>[0]) =>
      dispatch({ type: 'setPolarity', polarity }),
    [],
  );
  const togglePolarity = useCallback(() => dispatch({ type: 'togglePolarity' }), []);
  const setColorAdjust = useCallback(
    (patch: Parameters<WorkbenchContextValue['setColorAdjust']>[0]) =>
      dispatch({ type: 'setColorAdjust', patch }),
    [],
  );
  const resetColorAdjust = useCallback(() => dispatch({ type: 'resetColorAdjust' }), []);
  const setSample = useCallback((url: string) => dispatch({ type: 'setSample', url }), []);
  const toggleTexture = useCallback(() => dispatch({ type: 'toggleTexture' }), []);
  const toggleOrnaments = useCallback(() => dispatch({ type: 'toggleOrnaments' }), []);
  const generateRandomAesthetic = useCallback(
    () =>
      dispatch({
        type: 'generateRandom',
        preset: generateRandomTheme(PRESETS, activePresetIdRef.current),
      }),
    [],
  );

  const value = useMemo<WorkbenchContextValue>(
    () => ({
      state,
      preset,
      tokens,
      baseTokens,
      overrideCount: countLeaves(state.overrides),
      inspectMode: state.inspectMode,
      isShiftHeld: state.isShiftHeld,
      isInspectActive: state.inspectMode || state.isShiftHeld,
      setPresetId,
      stepPreset,
      shuffle,
      generateRandomAesthetic,
      setOverride,
      resetLeaf,
      resetAll,
      setPolarity,
      togglePolarity,
      setColorAdjust,
      resetColorAdjust,
      setSample,
      toggleTexture,
      toggleOrnaments,
      toggleInspectMode,
      setInspectMode,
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
      setPresetId,
      stepPreset,
      shuffle,
      generateRandomAesthetic,
      setOverride,
      resetLeaf,
      resetAll,
      setPolarity,
      togglePolarity,
      setColorAdjust,
      resetColorAdjust,
      setSample,
      toggleTexture,
      toggleOrnaments,
      toggleInspectMode,
      setInspectMode,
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
