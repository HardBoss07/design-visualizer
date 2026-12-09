'use client';

import { useCallback, useMemo, useReducer, useRef } from 'react';
import { useGlobalKeyBindings } from '@/hooks/useGlobalKeyBindings';
import { useThemeActions } from '@/hooks/useThemeActions';
import { useThemeUrlSync } from '@/hooks/useThemeUrlSync';
import { useUrlHydration } from '@/hooks/useUrlHydration';
import { adjustTokens, invertPolarity } from '@/lib/color-math';
import { countLeaves, deepMerge, hasLeafPath } from '@/lib/merge-tokens';
import { hasActiveQuickFilters } from '@/lib/preset-filters';
import { buildFullShareableUrl, readBaseLocationHref } from '@/lib/url-codec';
import { useQuickFilters } from '@/store/quick-filter-context';
import { INITIAL_WORKBENCH_STATE, workbenchReducer } from '@/store/workbench-reducer';
import type { WorkbenchContextValue } from '@/store/workbench-types';
import { getPresetById } from '@/styles/registry';

/**
 * Manage active theme preset, random theme seeds, color polarity, ornaments,
 * preview page archetype, and token overrides with hybrid query + hash URL sync.
 *
 * @returns Complete workbench state, resolved tokens, and action handlers.
 */
export function useThemeState(): WorkbenchContextValue {
  const [state, dispatch] = useReducer(workbenchReducer, INITIAL_WORKBENCH_STATE);
  const { filters, resetFilters } = useQuickFilters();
  const quickFiltersActive = hasActiveQuickFilters(filters);
  const preset = state.customPreset ?? getPresetById(state.activePresetId);
  const activePresetIdRef = useRef(state.activePresetId);
  activePresetIdRef.current = state.activePresetId;

  useUrlHydration(dispatch, resetFilters);
  useGlobalKeyBindings(dispatch);

  const baseTokens = useMemo(
    () => deepMerge(preset.tokens, state.overrides),
    [preset.tokens, state.overrides],
  );

  const customizedTokens = useMemo(
    () => adjustTokens(baseTokens, state.colorAdjust),
    [baseTokens, state.colorAdjust],
  );

  const tokens = useMemo(
    () => invertPolarity(customizedTokens, state.polarity),
    [customizedTokens, state.polarity],
  );

  const { hasCustomModifications, activeDiffHash } = useThemeUrlSync(
    preset,
    customizedTokens,
    state,
  );

  const actions = useThemeActions({
    dispatch,
    filters,
    quickFiltersActive,
    resetFilters,
    activePresetIdRef,
  });

  const hasOverride = useCallback(
    (path: readonly string[]) => hasLeafPath(state.overrides, path),
    [state.overrides],
  );

  const getShareableUrl = useCallback(
    (baseUrl?: string) =>
      buildFullShareableUrl(
        baseUrl ?? readBaseLocationHref(),
        {
          activePresetId: state.activePresetId,
          randomSeed: state.randomSeed,
          polarity: state.polarity,
          ornamentsEnabled: state.ornamentsEnabled,
        },
        activeDiffHash ?? '',
      ),
    [
      state.activePresetId,
      state.randomSeed,
      state.polarity,
      state.ornamentsEnabled,
      activeDiffHash,
    ],
  );

  return useMemo<WorkbenchContextValue>(
    () => ({
      state,
      preset,
      tokens,
      baseTokens,
      customizedTokens,
      overrideCount: countLeaves(state.overrides),
      hasCustomModifications,
      inspectMode: state.inspectMode,
      isShiftHeld: state.isShiftHeld,
      isInspectActive: state.inspectMode || state.isShiftHeld,
      ...actions,
      hasOverride,
      getShareableUrl,
      canUndo: state.themeHistory.past.length > 0,
      canRedo: state.themeHistory.future.length > 0,
    }),
    [
      state,
      preset,
      tokens,
      baseTokens,
      customizedTokens,
      hasCustomModifications,
      actions,
      hasOverride,
      getShareableUrl,
    ],
  );
}
