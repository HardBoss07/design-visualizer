import { isPlainObject } from '@/lib/merge-tokens';
import type { DeepPartial } from '@/types/theme';
import { FORBIDDEN_KEYS } from './constants';

function valuesEqual(a: unknown, b: unknown): boolean {
  if (Object.is(a, b)) return true;
  if (Array.isArray(a) && Array.isArray(b)) {
    if (a.length !== b.length) return false;
    return a.every((item, index) => valuesEqual(item, b[index]));
  }
  return false;
}

/**
 * Compute a minimal recursive JSON diff containing only keys where `current` differs from `base`.
 *
 * @param base Baseline resolved token object.
 * @param current Customized token object.
 * @returns Sparse diff tree containing only modified leaves.
 */
export function computeTokenDiff<T extends object>(base: T, current: T): DeepPartial<T> {
  if (!isPlainObject(base) || !isPlainObject(current)) {
    return {} as DeepPartial<T>;
  }

  const diff: Record<string, unknown> = {};
  for (const key of Object.keys(current)) {
    if (FORBIDDEN_KEYS.has(key)) continue;
    const baseVal = base[key];
    const currentVal = current[key];

    if (isPlainObject(baseVal) && isPlainObject(currentVal)) {
      const childDiff = computeTokenDiff(baseVal, currentVal);
      if (Object.keys(childDiff).length > 0) {
        diff[key] = childDiff;
      }
    } else if (!valuesEqual(baseVal, currentVal) && currentVal !== undefined) {
      diff[key] = currentVal;
    }
  }

  return diff as DeepPartial<T>;
}

/**
 * Check whether a sparse token diff contains at least one modified key.
 */
export function hasTokenDiff(diff: unknown): boolean {
  return isPlainObject(diff) && Object.keys(diff).length > 0;
}
