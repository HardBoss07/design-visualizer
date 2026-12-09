'use client';

import { type Dispatch, type MutableRefObject, useCallback, useMemo } from 'react';
import {
  constrainRandomTheme,
  filterPresetsByFacets,
  pickConstrainedPreset,
  type QuickFilters,
} from '@/lib/preset-filters';
import { generateRandomTheme, parseRandomSeed } from '@/lib/random-theme';
import type { SavedCustomTheme } from '@/store/saved-themes';
import type { PreviewPageId, WorkbenchAction } from '@/store/workbench-types';
import { PRESETS } from '@/styles/registry';
import type { ColorAdjust, InspectedElementTarget, Polarity, PreviewState } from '@/types/theme';

interface ThemeActionsParams {
  dispatch: Dispatch<WorkbenchAction>;
  filters: QuickFilters;
  quickFiltersActive: boolean;
  resetFilters: () => void;
  activePresetIdRef: MutableRefObject<string>;
}

/**
 * Build the stable dispatch action handlers exposed by the workbench context,
 * including constrained shuffle and hybrid random generation when filters are active.
 */
export function useThemeActions({
  dispatch,
  filters,
  quickFiltersActive,
  resetFilters,
  activePresetIdRef,
}: ThemeActionsParams) {
  const setOverride = useCallback(
    (path: readonly string[], value: unknown) => dispatch({ type: 'setOverride', path, value }),
    [dispatch],
  );
  const resetLeaf = useCallback(
    (path: readonly string[]) => dispatch({ type: 'resetLeaf', path }),
    [dispatch],
  );
  const inspectElement = useCallback(
    (target: InspectedElementTarget | null) => dispatch({ type: 'inspectElement', target }),
    [dispatch],
  );
  const toggleInspectMode = useCallback(() => dispatch({ type: 'toggleInspectMode' }), [dispatch]);
  const setInspectMode = useCallback(
    (value: boolean) => dispatch({ type: 'setInspectMode', value }),
    [dispatch],
  );
  const setForcedPreviewState = useCallback(
    (previewState: PreviewState) => dispatch({ type: 'setForcedState', previewState }),
    [dispatch],
  );
  const toggleHighlightTargets = useCallback(
    () => dispatch({ type: 'toggleHighlightTargets' }),
    [dispatch],
  );
  const toggleComparison = useCallback(() => dispatch({ type: 'toggleComparison' }), [dispatch]);
  const setComparisonPreset = useCallback(
    (id: string) => dispatch({ type: 'setComparisonPreset', id }),
    [dispatch],
  );
  const setPresetId = useCallback(
    (id: string) => dispatch({ type: 'selectPreset', id }),
    [dispatch],
  );
  const stepPreset = useCallback(
    (direction: -1 | 1) => dispatch({ type: 'stepPreset', direction }),
    [dispatch],
  );
  const shuffle = useCallback(() => {
    if (!quickFiltersActive) {
      dispatch({ type: 'shuffle' });
      return;
    }
    const picked = pickConstrainedPreset(PRESETS, filters, activePresetIdRef.current);
    if (picked) dispatch({ type: 'selectPreset', id: picked.id });
  }, [dispatch, filters, quickFiltersActive, activePresetIdRef]);
  const resetAll = useCallback(() => dispatch({ type: 'resetAll' }), [dispatch]);
  const setPolarity = useCallback(
    (polarity: Polarity) => dispatch({ type: 'setPolarity', polarity }),
    [dispatch],
  );
  const togglePolarity = useCallback(() => dispatch({ type: 'togglePolarity' }), [dispatch]);
  const setColorAdjust = useCallback(
    (patch: Partial<ColorAdjust>) => dispatch({ type: 'setColorAdjust', patch }),
    [dispatch],
  );
  const resetColorAdjust = useCallback(() => dispatch({ type: 'resetColorAdjust' }), [dispatch]);
  const setSample = useCallback((url: string) => dispatch({ type: 'setSample', url }), [dispatch]);
  const setPreviewPage = useCallback(
    (page: PreviewPageId) => dispatch({ type: 'setPreviewPage', page }),
    [dispatch],
  );
  const toggleTexture = useCallback(() => dispatch({ type: 'toggleTexture' }), [dispatch]);
  const toggleOrnaments = useCallback(() => dispatch({ type: 'toggleOrnaments' }), [dispatch]);
  const generateRandomAesthetic = useCallback(() => {
    const sources = quickFiltersActive ? filterPresetsByFacets(PRESETS, filters) : PRESETS;
    if (sources.length === 0) return;
    const generated = generateRandomTheme(sources, activePresetIdRef.current);
    const nextPreset = quickFiltersActive
      ? constrainRandomTheme(generated, filters, sources)
      : generated;
    dispatch({
      type: 'generateRandom',
      preset: nextPreset,
      seed: parseRandomSeed(nextPreset.id),
    });
  }, [dispatch, filters, quickFiltersActive, activePresetIdRef]);
  const loadSavedTheme = useCallback(
    (saved: SavedCustomTheme) => {
      resetFilters();
      dispatch({ type: 'loadSavedTheme', saved });
    },
    [dispatch, resetFilters],
  );
  const undo = useCallback(() => dispatch({ type: 'undo' }), [dispatch]);
  const redo = useCallback(() => dispatch({ type: 'redo' }), [dispatch]);

  return useMemo(
    () => ({
      setOverride,
      resetLeaf,
      inspectElement,
      toggleInspectMode,
      setInspectMode,
      setForcedPreviewState,
      toggleHighlightTargets,
      toggleComparison,
      setComparisonPreset,
      setPresetId,
      stepPreset,
      shuffle,
      resetAll,
      setPolarity,
      togglePolarity,
      setColorAdjust,
      resetColorAdjust,
      setSample,
      setPreviewPage,
      toggleTexture,
      toggleOrnaments,
      generateRandomAesthetic,
      loadSavedTheme,
      undo,
      redo,
    }),
    [
      setOverride,
      resetLeaf,
      inspectElement,
      toggleInspectMode,
      setInspectMode,
      setForcedPreviewState,
      toggleHighlightTargets,
      toggleComparison,
      setComparisonPreset,
      setPresetId,
      stepPreset,
      shuffle,
      resetAll,
      setPolarity,
      togglePolarity,
      setColorAdjust,
      resetColorAdjust,
      setSample,
      setPreviewPage,
      toggleTexture,
      toggleOrnaments,
      generateRandomAesthetic,
      loadSavedTheme,
      undo,
      redo,
    ],
  );
}
