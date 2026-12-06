import type { DeepPartial } from '@/types/theme';

export function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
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

/** Recursively merge a sparse override patch over the preset token tree. */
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
 * Reset a single control: delete the leaf key and prune any empty parent
 * objects. Returns a new tree; the input is never mutated.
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

/** Write a leaf into a sparse override tree, creating parents as needed. */
export function setLeafPath<T>(source: T, path: readonly string[], value: unknown): T {
  return setAt(source, path, value) as T;
}

export function getLeafPath(source: unknown, path: readonly string[]): unknown {
  let current: unknown = source;
  for (const key of path) {
    if (!isPlainObject(current)) return undefined;
    current = current[key];
  }
  return current;
}

export function hasLeafPath(source: unknown, path: readonly string[]): boolean {
  return getLeafPath(source, path) !== undefined;
}

/** Flatten a token tree to "colors.page" -> value string pairs. */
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
