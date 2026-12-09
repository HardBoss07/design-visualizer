import { neighbouringPreset } from '@/styles/registry';
import type { WorkbenchAction, WorkbenchState } from '../workbench-types';

export function handleStageControls(
  state: WorkbenchState,
  action: WorkbenchAction,
): WorkbenchState {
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
