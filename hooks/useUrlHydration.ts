'use client';

import { type Dispatch, useEffect } from 'react';
import { parseThemeUrlState, readWindowSearch } from '@/lib/theme-url';
import {
  decompressDiffFromHash,
  extractDiffPayloadFromHash,
  readWindowHash,
} from '@/lib/url-codec';
import type { WorkbenchAction } from '@/store/workbench-types';

/**
 * Hydrate the workbench once from query parameters and an optional compressed diff hash.
 * Saved share codes reset active quick filters so their exact tokens render.
 */
export function useUrlHydration(dispatch: Dispatch<WorkbenchAction>, resetFilters: () => void) {
  useEffect(() => {
    const search = readWindowSearch();
    const hash = readWindowHash();
    const hasHashDiff = Boolean(extractDiffPayloadFromHash(hash));
    const parsed = parseThemeUrlState(search);

    dispatch({ type: 'hydrateFromUrl', parsed, hasHashDiff });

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
  }, [dispatch, resetFilters]);
}
