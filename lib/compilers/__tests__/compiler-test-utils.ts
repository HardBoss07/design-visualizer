import type { ThemeTokens } from '@/types/theme';

/**
 * Normalize a 4-value CSS border-radius shorthand when all corners match.
 * @param value Raw CSS border-radius string.
 * @returns Compacted single value when uniform, otherwise normalized whitespace.
 */
export function normalizeRadius(value: string): string {
  const parts = value.trim().split(/\s+/);
  return parts.length === 4 && parts.every((part) => part === parts[0])
    ? parts[0]
    : parts.join(' ');
}

/**
 * Deep-clone a JSON-serializable object for isolated test fixtures.
 * @param value Value to clone.
 * @returns Cloned copy.
 */
export function cloneFixture<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

/**
 * Extract a CSS slice between a starting marker and an ending marker.
 * @param css Full stylesheet text.
 * @param start Starting substring marker.
 * @param end Ending substring marker.
 * @returns Matched slice or empty string if start is missing.
 */
export function blockAfter(css: string, start: string, end: string): string {
  const from = css.indexOf(start);
  if (from < 0) return '';
  const to = css.indexOf(end, from + start.length);
  return css.slice(from, to < 0 ? undefined : to);
}

/**
 * Extract the body of the first `:root` block from a stylesheet.
 * @param css Full stylesheet text.
 * @returns Inner `:root` declaration text.
 */
export function rootBlock(css: string): string {
  const match = css.match(/:root\s*\{([\s\S]*?)\n\}/);
  return match?.[1] ?? '';
}

/**
 * Extract the body of the `@theme` block from Tailwind CSS v4 output.
 * @param css Full Tailwind CSS text.
 * @returns Inner `@theme` declaration text.
 */
export function themeBlock(css: string): string {
  const match = css.match(/@theme\s*\{([\s\S]*?)\n\}/);
  return match?.[1] ?? '';
}

/**
 * Collect all CSS custom property names declared inside a rule block.
 * @param block CSS declaration block body.
 * @returns Set of declared custom property names.
 */
export function definedVars(block: string): Set<string> {
  return new Set([...block.matchAll(/(--[\w-]+)\s*:/g)].map((match) => match[1]));
}

/**
 * Collect all `--ds-*` custom property names referenced via `var(...)`.
 * @param css Full stylesheet text.
 * @returns Set of referenced custom property names.
 */
export function referencedVars(css: string): Set<string> {
  return new Set([...css.matchAll(/var\((--ds-[\w-]+)/g)].map((match) => match[1]));
}

/**
 * Read a compacted component variable or fall back to a shared base variable.
 * @param component Compacted component entry.
 * @param key CSS variable suffix without the component prefix.
 * @param fallback Optional base variable fallback value.
 * @returns Resolved CSS variable value or empty string.
 */
export function effectiveComponentVar(
  component: { slug: string; vars: Record<string, string> },
  key: string,
  fallback: string | undefined,
): string {
  return component.vars[`--ds-${component.slug}-${key}`] ?? fallback ?? '';
}

/**
 * Create a mutable copy of a ThemeTokens fixture for test overrides.
 * @param tokens Source theme tokens.
 * @returns Cloned theme tokens.
 */
export function cloneTokens(tokens: ThemeTokens): ThemeTokens {
  return cloneFixture(tokens);
}
