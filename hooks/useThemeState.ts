'use client';

import { useCallback, useEffect, useMemo, useReducer, useRef, useState } from 'react';
import { adjustTokens, invertPolarity } from '@/lib/color-math';
import { deepMerge, hasLeafPath } from '@/lib/merge-tokens';
import {
  constrainRandomTheme,
  filterPresetsByFacets,
  hasActiveQuickFilters,
  pickConstrainedPreset,
} from '@/lib/preset-filters';
import { generateRandomTheme, parseRandomSeed } from '@/lib/random-theme';
import { parseThemeUrlState, readWindowSearch } from '@/lib/theme-url';
import {
  buildFullShareableUrl,
  compressDiffToHash,
  computeTokenDiff,
  decompressDiffFromHash,
  extractDiffPayloadFromHash,
  hasTokenDiff,
  readWindowHash,
  safeReplaceThemeUrlWithHash,
} from '@/lib/url-codec';
import { useQuickFilters } from '@/store/quick-filter-context';
import type { SavedCustomTheme } from '@/store/saved-themes';
import { INITIAL_WORKBENCH_STATE, workbenchReducer } from '@/store/workbench-reducer';
import type { PreviewPageId, WorkbenchContextValue } from '@/store/workbench-types';
import { getPresetById, PRESETS } from '@/styles/registry';
import type { ColorAdjust, InspectedElementTarget, Polarity, PreviewState } from '@/types/theme';

function countLeaves(value: unknown): number {
  if (typeof value !== 'object' || value === null) return 1;
  return Object.values(value).reduce<number>((total, child) => total + countLeaves(child), 0);
}

function readBaseLocationHref(): string {
  if (typeof window === 'undefined') return '/';
  try {
    const origin = window.location.origin;
    const href = window.location.href;
    if (!href || origin === 'null' || /^(about|data|javascript|blob):/i.test(href)) {
      const search = readWindowSearch();
      return search ? `/${search}` : '/';
    }
    return href;
  } catch {
    return '/';
  }
}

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
  const [diffState, setDiffState] = useState<{ key: string; hash: string }>({
    key: 'empty',
    hash: '',
  });

  useEffect(() => {
    const search = readWindowSearch();
    const hash = readWindowHash();
    const hasHashDiff = Boolean(extractDiffPayloadFromHash(hash));
    const parsed = parseThemeUrlState(search);

    dispatch({
      type: 'hydrateFromUrl',
      parsed,
      hasHashDiff,
    });

    // Saved share codes must render their exact original tokens, so bypass active filters.
    if (parsed.presetId || parsed.randomSeed) resetFilters();

    if (!hasHashDiff) return;

    let cancelled = false;
    void decompressDiffFromHash(hash).then((overrides) => {
      if (cancelled) return;
      dispatch({ type: 'hydrateHashOverrides', overrides });
    });

    return () => {
      cancelled = true;
    };
  }, [resetFilters]);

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

  const tokenDiff = useMemo(
    () => computeTokenDiff(preset.tokens, customizedTokens),
    [preset.tokens, customizedTokens],
  );

  const hasCustomModifications = useMemo(() => hasTokenDiff(tokenDiff), [tokenDiff]);

  const diffKey = useMemo(
    () => (hasCustomModifications ? `${preset.id}:${JSON.stringify(tokenDiff)}` : 'empty'),
    [hasCustomModifications, preset.id, tokenDiff],
  );

  useEffect(() => {
    if (!hasCustomModifications) {
      setDiffState({ key: 'empty', hash: '' });
      return;
    }

    let cancelled = false;
    void compressDiffToHash(tokenDiff).then((hash) => {
      if (cancelled) return;
      setDiffState({ key: diffKey, hash });
    });

    return () => {
      cancelled = true;
    };
  }, [diffKey, hasCustomModifications, tokenDiff]);

  const activeDiffHash = !hasCustomModifications
    ? ''
    : diffState.key === diffKey
      ? diffState.hash
      : null;

  useEffect(() => {
    if (!state.urlHydrated || !state.hashHydrated) return;
    if (activeDiffHash === null) return;
    safeReplaceThemeUrlWithHash(
      {
        activePresetId: state.activePresetId,
        randomSeed: state.randomSeed,
        polarity: state.polarity,
        ornamentsEnabled: state.ornamentsEnabled,
      },
      activeDiffHash,
    );
  }, [
    state.urlHydrated,
    state.hashHydrated,
    state.activePresetId,
    state.randomSeed,
    state.polarity,
    state.ornamentsEnabled,
    activeDiffHash,
  ]);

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

  const setOverride = useCallback(
    (path: readonly string[], value: unknown) => dispatch({ type: 'setOverride', path, value }),
    [],
  );
  const resetLeaf = useCallback(
    (path: readonly string[]) => dispatch({ type: 'resetLeaf', path }),
    [],
  );
  const inspectElement = useCallback(
    (target: InspectedElementTarget | null) => dispatch({ type: 'inspectElement', target }),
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
  const toggleComparison = useCallback(() => dispatch({ type: 'toggleComparison' }), []);
  const setComparisonPreset = useCallback(
    (id: string) => dispatch({ type: 'setComparisonPreset', id }),
    [],
  );
  const setPresetId = useCallback((id: string) => dispatch({ type: 'selectPreset', id }), []);
  const stepPreset = useCallback(
    (direction: -1 | 1) => dispatch({ type: 'stepPreset', direction }),
    [],
  );
  const shuffle = useCallback(() => {
    if (!quickFiltersActive) {
      dispatch({ type: 'shuffle' });
      return;
    }
    const picked = pickConstrainedPreset(PRESETS, filters, activePresetIdRef.current);
    if (picked) dispatch({ type: 'selectPreset', id: picked.id });
  }, [filters, quickFiltersActive]);
  const resetAll = useCallback(() => dispatch({ type: 'resetAll' }), []);
  const setPolarity = useCallback(
    (polarity: Polarity) => dispatch({ type: 'setPolarity', polarity }),
    [],
  );
  const togglePolarity = useCallback(() => dispatch({ type: 'togglePolarity' }), []);
  const setColorAdjust = useCallback(
    (patch: Partial<ColorAdjust>) => dispatch({ type: 'setColorAdjust', patch }),
    [],
  );
  const resetColorAdjust = useCallback(() => dispatch({ type: 'resetColorAdjust' }), []);
  const setSample = useCallback((url: string) => dispatch({ type: 'setSample', url }), []);
  const setPreviewPage = useCallback(
    (page: PreviewPageId) => dispatch({ type: 'setPreviewPage', page }),
    [],
  );
  const toggleTexture = useCallback(() => dispatch({ type: 'toggleTexture' }), []);
  const toggleOrnaments = useCallback(() => dispatch({ type: 'toggleOrnaments' }), []);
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
  }, [filters, quickFiltersActive]);
  const loadSavedTheme = useCallback(
    (saved: SavedCustomTheme) => {
      resetFilters();
      dispatch({ type: 'loadSavedTheme', saved });
    },
    [resetFilters],
  );
  const undo = useCallback(() => dispatch({ type: 'undo' }), []);
  const redo = useCallback(() => dispatch({ type: 'redo' }), []);

  useEffect(() => {
    const handleHistoryKeyDown = (event: KeyboardEvent) => {
      if (!(event.ctrlKey || event.metaKey)) return;
      const target = event.target as HTMLElement | null;
      const tag = target?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || target?.isContentEditable) {
        return;
      }
      const key = event.key.toLowerCase();
      if (key === 'z' && !event.shiftKey) {
        event.preventDefault();
        dispatch({ type: 'undo' });
      } else if ((key === 'z' && event.shiftKey) || (key === 'y' && !event.shiftKey)) {
        event.preventDefault();
        dispatch({ type: 'redo' });
      }
    };
    window.addEventListener('keydown', handleHistoryKeyDown);
    return () => window.removeEventListener('keydown', handleHistoryKeyDown);
  }, []);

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
      setPresetId,
      stepPreset,
      shuffle,
      generateRandomAesthetic,
      loadSavedTheme,
      setOverride,
      resetLeaf,
      resetAll,
      setPolarity,
      togglePolarity,
      setColorAdjust,
      resetColorAdjust,
      setSample,
      setPreviewPage,
      toggleTexture,
      toggleOrnaments,
      toggleInspectMode,
      setInspectMode,
      inspectElement,
      setForcedPreviewState,
      toggleHighlightTargets,
      toggleComparison,
      setComparisonPreset,
      hasOverride,
      getShareableUrl,
      undo,
      redo,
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
      setPresetId,
      stepPreset,
      shuffle,
      generateRandomAesthetic,
      loadSavedTheme,
      setOverride,
      resetLeaf,
      resetAll,
      setPolarity,
      togglePolarity,
      setColorAdjust,
      resetColorAdjust,
      setSample,
      setPreviewPage,
      toggleTexture,
      toggleOrnaments,
      toggleInspectMode,
      setInspectMode,
      inspectElement,
      setForcedPreviewState,
      toggleHighlightTargets,
      toggleComparison,
      setComparisonPreset,
      hasOverride,
      getShareableUrl,
      undo,
      redo,
    ],
  );
}
