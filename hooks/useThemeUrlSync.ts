'use client';

import { useEffect, useMemo, useState } from 'react';
import {
  compressDiffToHash,
  computeTokenDiff,
  hasTokenDiff,
  safeReplaceThemeUrlWithHash,
} from '@/lib/url-codec';
import type { WorkbenchState } from '@/store/workbench-types';
import type { ThemePreset, ThemeTokens } from '@/types/theme';

interface ThemeUrlSyncResult {
  hasCustomModifications: boolean;
  activeDiffHash: string | null;
}

/**
 * Compress the active token diff and keep the browser URL hash in sync once hydrated.
 *
 * @returns Whether the theme is customized and the current compressed diff hash
 * (`''` when clean, `null` while a fresh hash is still being computed).
 */
export function useThemeUrlSync(
  preset: ThemePreset,
  customizedTokens: ThemeTokens,
  state: WorkbenchState,
): ThemeUrlSyncResult {
  const [diffState, setDiffState] = useState<{ key: string; hash: string }>({
    key: 'empty',
    hash: '',
  });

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

  return { hasCustomModifications, activeDiffHash };
}
