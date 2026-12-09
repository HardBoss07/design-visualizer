import type { DeepPartial } from '@/types/theme';

/**
 * Check whether an unknown value is a non-null, non-array plain record.
 *
 * @param value Value to inspect.
 * @returns True when `value` is a plain object.
 */
export function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

/**
 * Count the number of leaf values in a nested token tree.
 *
 * @param value Any token subtree.
 * @returns Total leaf count; a non-object value counts as one leaf.
 */
export function countLeaves(value: unknown): number {
  if (!isPlainObject(value)) return 1;
  return Object.values(value).reduce<number>((total, child) => total + countLeaves(child), 0);
}

function mergeValue(base: unknown, patch: unknown): unknown {
  if (patch === undefined) return base;
  if (isPlainObject(base) && isPlainObject(patch)) {
    const merged: Record<string, unknown> = { ...base };
    for (const key of Object.keys(patch)) {
      merged[key] = mergeValue(base[key], patch[key]);
    }
    return merged;
  }
  return patch;
}

/**
 * Recursively merge a sparse override patch over the preset token tree.
 *
 * @param base Base token object.
 * @param patch Sparse override patch.
 * @returns Newly merged token object without mutating `base` or `patch`.
 */
export function deepMerge<T>(base: T, patch: DeepPartial<T>): T {
  return mergeValue(base, patch as unknown) as T;
}

function deleteAt(node: unknown, path: readonly string[]): unknown {
  if (!isPlainObject(node) || path.length === 0) return node;
  const [head, ...rest] = path;
  const copy: Record<string, unknown> = { ...node };
  if (rest.length === 0) {
    delete copy[head];
    return copy;
  }
  if (!(head in copy)) return copy;
  const child = deleteAt(copy[head], rest);
  if (isPlainObject(child) && Object.keys(child).length === 0) {
    delete copy[head];
  } else {
    copy[head] = child;
  }
  return copy;
}

/**
 * Reset a single control by deleting its leaf key and pruning empty parent objects.
 *
 * @param source Sparse overrides object.
 * @param path Property path segments to delete.
 * @returns New override tree without mutating `source`.
 */
export function deleteLeafPath<T>(source: T, path: readonly string[]): T {
  return deleteAt(source, path) as T;
}

function setAt(node: unknown, path: readonly string[], value: unknown): unknown {
  if (path.length === 0) return value;
  const [head, ...rest] = path;
  const copy: Record<string, unknown> = isPlainObject(node) ? { ...node } : {};
  copy[head] = setAt(copy[head], rest, value);
  return copy;
}

/**
 * Write a leaf value into a sparse override tree, creating parent objects as needed.
 *
 * @param source Existing overrides tree.
 * @param path Property path segments to update.
 * @param value New leaf value.
 * @returns New override tree without mutating `source`.
 */
export function setLeafPath<T>(source: T, path: readonly string[], value: unknown): T {
  return setAt(source, path, value) as T;
}

/**
 * Read a nested value by path from an object tree, returning `undefined` when missing.
 *
 * @param source Target object tree.
 * @param path Property path segments.
 * @returns Value at `path` or `undefined`.
 */
export function getLeafPath(source: unknown, path: readonly string[]): unknown {
  let current: unknown = source;
  for (const key of path) {
    if (!isPlainObject(current)) return undefined;
    current = current[key];
  }
  return current;
}

/**
 * Check whether an override leaf is defined at the given property path.
 *
 * @param source Overrides tree.
 * @param path Property path segments.
 * @returns True when a non-undefined value exists at `path`.
 */
export function hasLeafPath(source: unknown, path: readonly string[]): boolean {
  return getLeafPath(source, path) !== undefined;
}

/**
 * Flatten a nested token tree into `[dotPath, stringValue]` pairs.
 *
 * @param source Token subtree to flatten.
 * @param prefix Accumulated dot-separated key prefix.
 * @returns Array of flattened `[path, value]` tuples.
 */
export function flattenTokens(source: unknown, prefix = ''): Array<[string, string]> {
  if (!isPlainObject(source)) return [];
  const entries: Array<[string, string]> = [];
  for (const [key, value] of Object.entries(source)) {
    const path = prefix ? `${prefix}.${key}` : key;
    if (isPlainObject(value)) {
      entries.push(...flattenTokens(value, path));
    } else {
      entries.push([path, String(value)]);
    }
  }
  return entries;
}
