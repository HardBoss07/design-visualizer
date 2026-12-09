import { deleteLeafPath, setLeafPath } from '@/lib/merge-tokens';
import { getPresetById } from '@/styles/registry';
import { NEUTRAL_COLOR_ADJUST } from '@/types/theme';
import type { WorkbenchAction, WorkbenchState } from '../workbench-types';

export function handleTokenEdits(
  state: WorkbenchState,
  action: WorkbenchAction,
): WorkbenchState | null {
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
