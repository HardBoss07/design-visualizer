import { deleteLeafPath, setLeafPath } from '@/lib/merge-tokens';
import { generateRandomTheme, parseRandomSeed } from '@/lib/random-theme';
import { DEFAULT_SAMPLE_URL } from '@/lib/samples';
import type { ParsedThemeUrlState } from '@/lib/theme-url';
import type { SavedCustomTheme } from '@/store/saved-themes';
import {
  findPresetById,
  getPresetById,
  neighbouringPreset,
  PRESETS,
  randomPresetId,
} from '@/styles/registry';
import type { ThemePreset } from '@/types/theme';
import { NEUTRAL_COLOR_ADJUST } from '@/types/theme';
import type { WorkbenchAction, WorkbenchState, WorkbenchThemeSnapshot } from './workbench-types';

const INITIAL_PRESET = PRESETS[0];

/** Maximum number of snapshots retained on each undo/redo stack. */
export const HISTORY_LIMIT = 50;

/** Actions that mutate theme state and therefore create undo history. */
const HISTORY_ACTIONS: ReadonlySet<WorkbenchAction['type']> = new Set([
  'setOverride',
  'resetLeaf',
  'resetAll',
  'setPolarity',
  'togglePolarity',
  'setColorAdjust',
  'resetColorAdjust',
  'toggleOrnaments',
  'loadSavedTheme',
  'generateRandom',
]);

/** Default initial state for the in-memory workbench store. */
export const INITIAL_WORKBENCH_STATE: WorkbenchState = {
  urlHydrated: false,
  hashHydrated: false,
  activePresetId: INITIAL_PRESET.id,
  randomSeed: null,
  customPreset: null,
  overrides: {},
  polarity: INITIAL_PRESET.polarity,
  colorAdjust: NEUTRAL_COLOR_ADJUST,
  activeSampleUrl: DEFAULT_SAMPLE_URL,
  activePreviewPage: 'specimen',
  textureVisible: true,
  ornamentsEnabled: true,
  inspectMode: false,
  isShiftHeld: false,
  inspectedElement: null,
  forcedPreviewState: 'default',
  highlightTargets: false,
  comparisonEnabled: false,
  comparisonPresetId: PRESETS[1]?.id ?? INITIAL_PRESET.id,
  themeHistory: { past: [], future: [] },
};

function snapshotTheme(state: WorkbenchState): WorkbenchThemeSnapshot {
  return {
    activePresetId: state.activePresetId,
    randomSeed: state.randomSeed,
    customPreset: state.customPreset,
    overrides: state.overrides,
    polarity: state.polarity,
    colorAdjust: state.colorAdjust,
    ornamentsEnabled: state.ornamentsEnabled,
  };
}

function restoreTheme(state: WorkbenchState, snapshot: WorkbenchThemeSnapshot): WorkbenchState {
  return { ...state, ...snapshot, inspectedElement: null };
}

function applyUndo(state: WorkbenchState): WorkbenchState {
  const previous = state.themeHistory.past.at(-1);
  if (!previous) return state;
  return {
    ...restoreTheme(state, previous),
    themeHistory: {
      past: state.themeHistory.past.slice(0, -1),
      future: [snapshotTheme(state), ...state.themeHistory.future].slice(0, HISTORY_LIMIT),
    },
  };
}

function applyRedo(state: WorkbenchState): WorkbenchState {
  const next = state.themeHistory.future[0];
  if (!next) return state;
  return {
    ...restoreTheme(state, next),
    themeHistory: {
      past: [...state.themeHistory.past, snapshotTheme(state)].slice(-HISTORY_LIMIT),
      future: state.themeHistory.future.slice(1),
    },
  };
}

function recordHistory(
  previous: WorkbenchState,
  next: WorkbenchState,
  action: WorkbenchAction,
): WorkbenchState {
  if (next === previous || !HISTORY_ACTIONS.has(action.type)) return next;
  return {
    ...next,
    themeHistory: {
      past: [...previous.themeHistory.past, snapshotTheme(previous)].slice(-HISTORY_LIMIT),
      future: [],
    },
  };
}

function applyCatalogPreset(state: WorkbenchState, preset: ThemePreset): WorkbenchState {
  return {
    ...state,
    activePresetId: preset.id,
    randomSeed: null,
    customPreset: null,
    overrides: {},
    polarity: preset.polarity,
    colorAdjust: NEUTRAL_COLOR_ADJUST,
    inspectedElement: null,
  };
}

function hydrateFromParsedUrl(
  state: WorkbenchState,
  parsed: ParsedThemeUrlState,
  hasHashDiff = false,
): WorkbenchState {
  if (state.urlHydrated) return state;

  const ornamentsEnabled = parsed.ornamentsEnabled ?? state.ornamentsEnabled;
  const hashHydrated = !hasHashDiff;

  if (parsed.randomSeed) {
    const preset = generateRandomTheme(PRESETS, undefined, parsed.randomSeed);
    return {
      ...state,
      urlHydrated: true,
      hashHydrated,
      activePresetId: preset.id,
      randomSeed: parsed.randomSeed,
      customPreset: preset,
      overrides: {},
      polarity: parsed.polarity ?? preset.polarity,
      ornamentsEnabled,
      colorAdjust: NEUTRAL_COLOR_ADJUST,
      inspectedElement: null,
      forcedPreviewState: 'default',
    };
  }

  const found = parsed.presetId ? findPresetById(parsed.presetId) : undefined;
  if (found) {
    return {
      ...applyCatalogPreset(state, found),
      urlHydrated: true,
      hashHydrated,
      polarity: parsed.polarity ?? found.polarity,
      ornamentsEnabled,
    };
  }

  return {
    ...state,
    urlHydrated: true,
    hashHydrated,
    polarity: parsed.polarity ?? state.polarity,
    ornamentsEnabled,
  };
}

function applySavedCustomTheme(state: WorkbenchState, saved: SavedCustomTheme): WorkbenchState {
  const seed = parseRandomSeed(saved.baseStyle);
  if (seed) {
    const preset = generateRandomTheme(PRESETS, undefined, seed);
    return {
      ...state,
      activePresetId: preset.id,
      randomSeed: seed,
      customPreset: preset,
      overrides: saved.overrides,
      polarity: saved.polarity,
      colorAdjust: NEUTRAL_COLOR_ADJUST,
      inspectedElement: null,
      forcedPreviewState: 'default',
    };
  }

  const found = getPresetById(saved.baseStyle);
  return {
    ...applyCatalogPreset(state, found),
    overrides: saved.overrides,
    polarity: saved.polarity,
  };
}

function handlePresetSelection(
  state: WorkbenchState,
  action: WorkbenchAction,
): WorkbenchState | null {
  switch (action.type) {
    case 'hydrateFromUrl':
      return hydrateFromParsedUrl(state, action.parsed, action.hasHashDiff);
    case 'hydrateHashOverrides':
      return {
        ...state,
        hashHydrated: true,
        overrides: action.overrides ?? state.overrides,
      };
    case 'selectPreset':
      return applyCatalogPreset(state, getPresetById(action.id));
    case 'stepPreset':
      return applyCatalogPreset(state, neighbouringPreset(state.activePresetId, action.direction));
    case 'shuffle':
      return applyCatalogPreset(state, getPresetById(randomPresetId(state.activePresetId)));
    case 'generateRandom':
      return {
        ...state,
        activePresetId: action.preset.id,
        randomSeed: action.seed,
        customPreset: action.preset,
        overrides: {},
        polarity: action.preset.polarity,
        colorAdjust: NEUTRAL_COLOR_ADJUST,
        inspectedElement: null,
        forcedPreviewState: 'default',
      };
    case 'loadSavedTheme':
      return applySavedCustomTheme(state, action.saved);
    default:
      return null;
  }
}

function handleTokenEdits(state: WorkbenchState, action: WorkbenchAction): WorkbenchState | null {
  switch (action.type) {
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
    default:
      return null;
  }
}

function handleStageControls(state: WorkbenchState, action: WorkbenchAction): WorkbenchState {
  switch (action.type) {
    case 'setSample':
      return { ...state, activeSampleUrl: action.url };
    case 'setPreviewPage':
      return { ...state, activePreviewPage: action.page, inspectedElement: null };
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
    case 'toggleComparison': {
      const enabled = !state.comparisonEnabled;
      const comparisonPresetId =
        enabled && state.comparisonPresetId === state.activePresetId
          ? neighbouringPreset(state.activePresetId, 1).id
          : state.comparisonPresetId;
      return {
        ...state,
        comparisonEnabled: enabled,
        comparisonPresetId,
        inspectedElement: enabled ? null : state.inspectedElement,
        inspectMode: enabled ? false : state.inspectMode,
      };
    }
    case 'setComparisonPreset':
      return { ...state, comparisonPresetId: action.id };
    default:
      return state;
  }
}

/**
 * Pure reducer handling all workbench state transitions.
 *
 * @param state Previous workbench state.
 * @param action Dispatched state transition action.
 * @returns Next immutable workbench state.
 */
export function workbenchReducer(state: WorkbenchState, action: WorkbenchAction): WorkbenchState {
  if (action.type === 'undo') return applyUndo(state);
  if (action.type === 'redo') return applyRedo(state);

  const nextState =
    handlePresetSelection(state, action) ??
    handleTokenEdits(state, action) ??
    handleStageControls(state, action);

  return recordHistory(state, nextState, action);
}
