import { bestContrastText } from '@/lib/color-math';
import type { ComponentKey, CornerRadii, ThemeTokens } from '@/types/theme';

/**
 * Formats a 4-corner radius object as a standard CSS `border-radius` shorthand string.
 * @param radius Explicit top-left, top-right, bottom-right, bottom-left corner lengths.
 * @returns Space-separated four-corner CSS shorthand.
 */
export function radiusShorthand(radius: CornerRadii): string {
  return `${radius.tl} ${radius.tr} ${radius.br} ${radius.bl}`;
}

/**
 * Generates CSS custom properties for a component's shorthand and individual corner radii.
 * @param prefix Component CSS variable slug (e.g., `'card'`, `'button-primary'`).
 * @param radius Explicit four-corner radius object.
 * @returns Map of CSS variable names to length values.
 */
export function radiusCssVars(prefix: string, radius: CornerRadii): Record<string, string> {
  return {
    [`--ds-${prefix}-radius`]: radiusShorthand(radius),
    [`--ds-${prefix}-radius-tl`]: radius.tl,
    [`--ds-${prefix}-radius-tr`]: radius.tr,
    [`--ds-${prefix}-radius-br`]: radius.br,
    [`--ds-${prefix}-radius-bl`]: radius.bl,
  };
}

/**
 * Converts a camelCase `ComponentKey` into its kebab-case CSS custom property slug.
 * @param key Canonical component token key.
 * @returns Kebab-case CSS slug.
 */
export function componentSlug(key: ComponentKey): string {
  return key.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);
}

/** Human-readable display labels for each configurable component family. */
export const COMPONENT_LABELS: Record<ComponentKey, string> = {
  card: 'Card',
  buttonPrimary: 'Primary Button',
  buttonSecondary: 'Secondary Button',
  badge: 'Badge',
  input: 'Input',
  toggle: 'Toggle Switch',
  tab: 'Navigation Tab',
  alert: 'Alert Banner',
};

/** Contrast-checked foreground colors computed from the resolved theme palette. */
export interface DerivedColors {
  /** Highest-contrast foreground color on top of `colors.inset`. */
  insetText: string;
  /** Highest-contrast foreground color on top of `colors.accentPrimary`. */
  onAccent: string;
  /** Highest-contrast foreground color on top of `colors.accentHighlight`. */
  onHighlight: string;
  /** Highest-contrast foreground color on top of `colors.accentSecondary`. */
  onSecondary: string;
  /** Resolved secondary/muted text color. */
  mutedText: string;
}

/**
 * Computes contrast-safe foreground colors for inset surfaces and accent backgrounds.
 * @param tokens Resolved theme tokens.
 * @returns Derived contrast-safe foreground color palette.
 */
export function deriveColors(tokens: ThemeTokens): DerivedColors {
  const { colors } = tokens;
  return {
    insetText: bestContrastText(colors.inset, [
      colors.textInverse,
      colors.textPrimary,
      colors.accentHighlight,
      '#ffffff',
      '#0a0a0a',
    ]),
    onAccent: bestContrastText(colors.accentPrimary, [
      colors.textInverse,
      colors.textPrimary,
      '#ffffff',
      '#0a0a0a',
    ]),
    onHighlight: bestContrastText(colors.accentHighlight, [
      colors.textInverse,
      colors.textPrimary,
      '#ffffff',
      '#0a0a0a',
    ]),
    onSecondary: bestContrastText(colors.accentSecondary, [
      colors.textInverse,
      colors.textPrimary,
      '#ffffff',
      '#0a0a0a',
    ]),
    mutedText: colors.textSecondary,
  };
}
