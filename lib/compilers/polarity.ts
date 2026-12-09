import { invertPolarity } from '@/lib/color-math';
import type { ThemeTokens } from '@/types/theme';

/** Paired light and dark resolved token trees derived from a single theme state. */
export interface PolarityPair {
  light: ThemeTokens;
  dark: ThemeTokens;
}

/**
 * Resolve both polarities from any resolved token tree. `invertPolarity` is
 * idempotent when the target already matches, so this is safe for preview
 * tokens, preset tokens and runtime overrides alike.
 */
export function resolvePolarityPair(tokens: ThemeTokens): PolarityPair {
  return {
    light: invertPolarity(tokens, 'light'),
    dark: invertPolarity(tokens, 'dark'),
  };
}
