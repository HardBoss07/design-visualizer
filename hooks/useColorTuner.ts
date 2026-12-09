'use client';

import { useCallback } from 'react';
import { useWorkbench } from '@/store/workbench-context';
import {
  type ColorAdjust,
  NEUTRAL_COLOR_ADJUST,
  type ThemeColors,
  type ThemeTokens,
} from '@/types/theme';

/**
 * State and handlers driving OKLCH global tuning and per-token semantic color overrides.
 */
export interface ColorTunerController {
  /** Resolved theme tokens after OKLCH color adjustments. */
  tokens: ThemeTokens;
  /** Pre-adjustment theme tokens holding authored/overridden semantic colors. */
  baseTokens: ThemeTokens;
  /** Active OKLCH hue, chroma, and contrast adjustments. */
  adjust: ColorAdjust;
  /** Whether any global OKLCH adjustment differs from neutral. */
  adjusted: boolean;
  /** Updates a partial OKLCH adjustment patch. */
  updateAdjust: (patch: Partial<ColorAdjust>) => void;
  /** Resets all OKLCH adjustments to neutral. */
  resetAdjust: () => void;
  /** Sets a semantic color token override. */
  updateColorToken: (key: keyof ThemeColors, value: string) => void;
  /** Resets a single semantic color token override. */
  resetColorToken: (key: keyof ThemeColors) => void;
  /** Resets all semantic color overrides. */
  clearAllColors: () => void;
  /** Returns whether a semantic color token has an active override. */
  isColorModified: (key: keyof ThemeColors) => boolean;
}

/**
 * Connects `ColorTuner` to OKLCH global tuning and semantic color overrides in the workbench store.
 * @returns Controller state and callbacks.
 */
export function useColorTuner(): ColorTunerController {
  const {
    state,
    tokens,
    baseTokens,
    setOverride,
    resetLeaf,
    setColorAdjust,
    resetColorAdjust,
    hasOverride,
  } = useWorkbench();

  const adjust = state.colorAdjust;
  const adjusted =
    adjust.hue !== NEUTRAL_COLOR_ADJUST.hue ||
    adjust.chroma !== NEUTRAL_COLOR_ADJUST.chroma ||
    adjust.contrast !== NEUTRAL_COLOR_ADJUST.contrast;

  const updateColorToken = useCallback(
    (key: keyof ThemeColors, value: string) => {
      setOverride(['colors', key], value);
    },
    [setOverride],
  );

  const resetColorToken = useCallback(
    (key: keyof ThemeColors) => {
      resetLeaf(['colors', key]);
    },
    [resetLeaf],
  );

  const clearAllColors = useCallback(() => {
    resetLeaf(['colors']);
  }, [resetLeaf]);

  const isColorModified = useCallback(
    (key: keyof ThemeColors) => hasOverride(['colors', key]),
    [hasOverride],
  );

  return {
    tokens,
    baseTokens,
    adjust,
    adjusted,
    updateAdjust: setColorAdjust,
    resetAdjust: resetColorAdjust,
    updateColorToken,
    resetColorToken,
    clearAllColors,
    isColorModified,
  };
}
