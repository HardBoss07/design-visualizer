'use client';

import { useCallback, useMemo, useState } from 'react';
import { useSavedThemes } from '@/hooks/useSavedThemes';
import { useWorkbench } from '@/store/workbench-context';
import { CATEGORY_SUMMARIES, type CategoryFilter, filterPresets } from '@/styles/registry';
import type { ThemePreset } from '@/types/theme';

export type ThemeLibraryTab = 'catalog' | 'starred' | 'saved';

/**
 * State and handlers powering the aesthetic preset browser, starred filter, and saved custom themes.
 */
export interface ThemeSelectorController {
  /** Currently active preset ID. */
  activePresetId: string;
  /** Currently active preset metadata. */
  preset: ThemePreset;
  /** Whether the active theme has custom token/color modifications. */
  hasCustomModifications: boolean;
  /** Active library tab (`'catalog' | 'starred' | 'saved'`). */
  libraryTab: ThemeLibraryTab;
  /** Active category filter pill. */
  category: CategoryFilter;
  /** Current search query string. */
  query: string;
  /** Filtered list of matching presets. */
  results: ThemePreset[];
  /** Empty-state message when no presets match the filter. */
  emptyMessage: string;
  /** Switches between Catalog, Starred, and Saved tabs. */
  selectLibraryTab: (next: ThemeLibraryTab) => void;
  /** Updates the active category filter. */
  selectCategory: (next: CategoryFilter) => void;
  /** Updates the search query string. */
  updateQuery: (next: string) => void;
  /** Selects a preset by ID. */
  selectPreset: (id: string) => void;
  /** Steps forward or backward through the catalog. */
  stepBy: (delta: -1 | 1) => void;
  /** Picks a random catalog preset. */
  shufflePreset: () => void;
  /** LocalStorage-backed favorites and custom theme snapshots controller. */
  saved: ReturnType<typeof useSavedThemes>;
}

/**
 * Manages preset category filtering, text search, starred favorites, and saved custom themes.
 * @returns Controller state and handlers for `ThemeSelector`.
 */
export function useThemeSelector(): ThemeSelectorController {
  const { state, preset, hasCustomModifications, setPresetId, stepPreset, shuffle } =
    useWorkbench();
  const [libraryTab, setLibraryTab] = useState<ThemeLibraryTab>('catalog');
  const [category, setCategory] = useState<CategoryFilter>('all');
  const [query, setQuery] = useState('');
  const saved = useSavedThemes();

  const results = useMemo(() => {
    const base = filterPresets(libraryTab === 'starred' ? 'all' : category, query);
    if (libraryTab === 'starred') {
      const starredSet = new Set(saved.starredPresetIds);
      return base.filter((item) => starredSet.has(item.id));
    }
    return base;
  }, [category, libraryTab, query, saved.starredPresetIds]);

  const emptyMessage = useMemo(() => {
    if (libraryTab === 'starred') {
      return saved.starredPresetIds.length === 0
        ? 'No starred styles yet. Click the star icon on any preset to pin it here.'
        : 'No starred styles match your search.';
    }
    if (
      category !== 'all' &&
      CATEGORY_SUMMARIES.find((item) => item.category === category)?.count === 0
    ) {
      return `No styles in ${category} yet.`;
    }
    return 'No styles match.';
  }, [category, libraryTab, saved.starredPresetIds.length]);

  const selectLibraryTab = useCallback((next: ThemeLibraryTab) => {
    setLibraryTab(next);
  }, []);

  const selectCategory = useCallback((next: CategoryFilter) => {
    setCategory(next);
  }, []);

  const updateQuery = useCallback((next: string) => {
    setQuery(next);
  }, []);

  const selectPreset = useCallback(
    (id: string) => {
      setPresetId(id);
    },
    [setPresetId],
  );

  const stepBy = useCallback(
    (delta: -1 | 1) => {
      stepPreset(delta);
    },
    [stepPreset],
  );

  return {
    activePresetId: state.activePresetId,
    preset,
    hasCustomModifications,
    libraryTab,
    category,
    query,
    results,
    emptyMessage,
    selectLibraryTab,
    selectCategory,
    updateQuery,
    selectPreset,
    stepBy,
    shufflePreset: shuffle,
    saved,
  };
}
