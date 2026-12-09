import type { WorkbenchAction, WorkbenchState, WorkbenchThemeSnapshot } from '../workbench-types';

/** Maximum number of snapshots retained on each undo/redo stack. */
export const HISTORY_LIMIT = 50;

/** Actions that mutate theme state and therefore create undo history. */
export const HISTORY_ACTIONS: ReadonlySet<WorkbenchAction['type']> = new Set([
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

export function snapshotTheme(state: WorkbenchState): WorkbenchThemeSnapshot {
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

export function applyUndo(state: WorkbenchState): WorkbenchState {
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

export function applyRedo(state: WorkbenchState): WorkbenchState {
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

export function recordHistory(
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
