import { DEFAULT_SAMPLE_URL } from '@/lib/samples';
import { PRESETS } from '@/styles/registry';
import { NEUTRAL_COLOR_ADJUST } from '@/types/theme';
import type { WorkbenchAction, WorkbenchState } from './workbench-types';
import { applyRedo, applyUndo, recordHistory } from './reducer/history';
import { handlePresetSelection } from './reducer/preset-handlers';
import { handleStageControls } from './reducer/stage-handlers';
import { handleTokenEdits } from './reducer/token-handlers';

const INITIAL_PRESET = PRESETS[0];

export { HISTORY_LIMIT } from './reducer/history';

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
