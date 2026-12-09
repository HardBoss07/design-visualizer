'use client';

import { createContext, type ReactNode, useCallback, useContext, useMemo, useState } from 'react';
import {
  countActiveQuickFilters,
  EMPTY_QUICK_FILTERS,
  type QuickFilters,
} from '@/lib/preset-filters';

/** Quick-filter state and actions shared by the catalog, randomizer, and saved-code hydration. */
export interface QuickFilterController {
  filters: QuickFilters;
  activeCount: number;
  setFilter: <K extends keyof QuickFilters>(key: K, value: QuickFilters[K]) => void;
  resetFilters: () => void;
}

const FALLBACK: QuickFilterController = {
  filters: EMPTY_QUICK_FILTERS,
  activeCount: 0,
  setFilter: () => undefined,
  resetFilters: () => undefined,
};

const QuickFilterContext = createContext<QuickFilterController | null>(null);

/** Props for {@link QuickFilterProvider}. */
export interface QuickFilterProviderProps {
  children: ReactNode;
}

/**
 * Hold quick-filter selections above the workbench so saved-code hydration can reset them.
 * @param props Subtree that reads and edits quick filters.
 * @returns Context provider element.
 */
export function QuickFilterProvider({ children }: QuickFilterProviderProps) {
  const [filters, setFilters] = useState<QuickFilters>(EMPTY_QUICK_FILTERS);

  const setFilter = useCallback(function setFilter<K extends keyof QuickFilters>(
    key: K,
    value: QuickFilters[K],
  ) {
    setFilters((previous) => ({ ...previous, [key]: value }));
  }, []);

  const resetFilters = useCallback(() => {
    setFilters({ ...EMPTY_QUICK_FILTERS });
  }, []);

  const value = useMemo<QuickFilterController>(
    () => ({
      filters,
      activeCount: countActiveQuickFilters(filters),
      setFilter,
      resetFilters,
    }),
    [filters, resetFilters, setFilter],
  );

  return <QuickFilterContext.Provider value={value}>{children}</QuickFilterContext.Provider>;
}

/**
 * Read quick-filter state. Components outside the provider fall back to the
 * neutral "match everything" state so isolated tests and previews stay usable.
 * @returns Quick-filter controller.
 */
export function useQuickFilters(): QuickFilterController {
  return useContext(QuickFilterContext) ?? FALLBACK;
}
