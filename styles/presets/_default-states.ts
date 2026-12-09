import type { ComponentKey, ComponentStates, DeepPartial, ThemeColors } from '@/types/theme';
import { buildInteractiveControlStates } from './_interactive-states';
import { buildStateRoles } from './_state-roles';
import { buildSurfaceControlStates } from './_surface-states';

/**
 * Derive default interactive states for a component key from the preset palette.
 *
 * @param colors Preset color palette.
 * @param key Target component key.
 * @returns Complete default {@link ComponentStates} bundle.
 */
export function buildDefaultComponentStates(
  colors: ThemeColors,
  key: ComponentKey,
): ComponentStates {
  const roles = buildStateRoles(colors);
  const allStates: Record<ComponentKey, ComponentStates> = {
    ...buildSurfaceControlStates(colors, roles),
    ...buildInteractiveControlStates(colors, roles),
  };
  return allStates[key];
}

/**
 * Merge optional component state overrides over computed defaults.
 *
 * @param base Baseline component state bundle.
 * @param patch Sparse override patch.
 * @returns Resolved {@link ComponentStates}.
 */
export function mergeComponentStates(
  base: ComponentStates,
  patch?: DeepPartial<ComponentStates>,
): ComponentStates {
  if (!patch) return base;
  return {
    defaultState: { ...base.defaultState, ...patch.defaultState },
    hover: { ...base.hover, ...patch.hover },
    active: { ...base.active, ...patch.active },
    focusRing: { ...base.focusRing, ...patch.focusRing },
    onState: { ...base.onState, ...patch.onState },
    offState: { ...base.offState, ...patch.offState },
  };
}
