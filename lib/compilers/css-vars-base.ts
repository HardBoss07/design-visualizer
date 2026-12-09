import { ensureReadableForeground } from '@/lib/color-math';
import { deriveColors } from '@/lib/token-utils';
import type { ThemeTokens } from '@/types/theme';

/**
 * Build global CSS custom properties for colors, typography, radius scale,
 * background textures, and responsive breakpoints.
 *
 * @param tokens Resolved theme tokens.
 * @returns Mutable custom-property dictionary.
 */
export function buildBaseTokenVars(tokens: ThemeTokens): Record<string, string> {
  const { colors, typography, texture, responsive, radiusScale, surfaceMaterial } = tokens;
  const derived = deriveColors(tokens);
  return {
    '--ds-bg-page': colors.page,
    '--ds-bg-surface': colors.surface,
    '--ds-bg-surface-alt': colors.surfaceAlt,
    '--ds-bg-inset': colors.inset,
    '--ds-text-primary': colors.textPrimary,
    '--ds-text-secondary': colors.textSecondary,
    '--ds-text-inverse': colors.textInverse,
    '--ds-accent-primary': colors.accentPrimary,
    '--ds-accent-secondary': colors.accentSecondary,
    '--ds-accent-highlight': colors.accentHighlight,
    '--ds-border-color': colors.border,
    '--ds-success': colors.success,
    '--ds-warning': colors.warning,
    '--ds-danger': colors.danger,
    '--ds-inset-text': derived.insetText,
    '--ds-on-accent': derived.onAccent,
    '--ds-on-highlight': derived.onHighlight,
    '--ds-on-secondary': derived.onSecondary,
    '--ds-selection-bg': colors.accentPrimary,
    '--ds-selection-text': ensureReadableForeground(
      colors.accentPrimary,
      colors.textInverse,
      '#ffffff',
      '#0a0a0a',
    ),
    '--ds-font-display': typography.display,
    '--ds-font-body': typography.body,
    '--ds-font-mono': typography.mono,
    '--ds-headline-transform': typography.headlineTransform,
    '--ds-headline-tracking': typography.headlineTracking,
    ...(typography.displayLineHeight
      ? { '--ds-display-line-height': typography.displayLineHeight }
      : {}),
    ...(typography.displayPaddingBottom
      ? { '--ds-display-pb': typography.displayPaddingBottom }
      : {}),
    '--ds-headline-weight': typography.headlineWeight,
    '--ds-transition-speed': typography.transitionSpeed,
    '--ds-radius-sm': radiusScale.sm,
    '--ds-radius-md': radiusScale.md,
    '--ds-radius-lg': radiusScale.lg,
    '--ds-texture-opacity': String(texture.opacity),
    '--ds-texture-scale': texture.scale ?? '12px',
    '--ds-texture-color': texture.color ?? colors.border,
    '--ds-backdrop-blur': surfaceMaterial?.backdropBlur ?? 'none',
    '--ds-stage-gradient': surfaceMaterial?.stageGradient ?? 'none',
    '--ds-surface-gradient': surfaceMaterial?.surfaceGradient ?? 'none',
    '--ds-tablet-max': responsive.tablet.maxWidth,
    '--ds-tablet-container-max': responsive.tablet.containerMaxWidth,
    '--ds-tablet-padding': responsive.tablet.containerPadding,
    '--ds-tablet-columns': String(responsive.tablet.gridColumns),
    '--ds-tablet-display-size': responsive.tablet.displaySize,
    '--ds-tablet-heading-size': responsive.tablet.headingSize,
    '--ds-tablet-body-size': responsive.tablet.bodySize,
    '--ds-tablet-surface-padding': responsive.tablet.surfacePadding,
    '--ds-mobile-max': responsive.mobile.maxWidth,
    '--ds-mobile-container-max': responsive.mobile.containerMaxWidth,
    '--ds-mobile-padding': responsive.mobile.containerPadding,
    '--ds-mobile-columns': String(responsive.mobile.gridColumns),
    '--ds-mobile-display-size': responsive.mobile.displaySize,
    '--ds-mobile-heading-size': responsive.mobile.headingSize,
    '--ds-mobile-body-size': responsive.mobile.bodySize,
    '--ds-mobile-surface-padding': responsive.mobile.surfacePadding,
    '--ds-touch-target': responsive.mobile.touchTarget,
  };
}

/**
 * Enforce WCAG AA ink legibility on accent, badge, and button foreground variables.
 *
 * @param vars Mutable CSS custom-property dictionary.
 * @param tokens Resolved theme tokens.
 */
export function applyReadableInkGuards(vars: Record<string, string>, tokens: ThemeTokens): void {
  const accentInk = ensureReadableForeground(
    tokens.colors.accentPrimary,
    vars['--ds-on-accent'],
    '#ffffff',
    '#0a0a0a',
  );
  vars['--ds-on-accent'] = accentInk;
  vars['--ds-accent-contrast'] = accentInk;
  vars['--ds-kicker-text'] = accentInk;
  vars['--ds-badge-text'] = ensureReadableForeground(
    vars['--ds-badge-bg'],
    vars['--ds-badge-text'],
    '#ffffff',
    '#0a0a0a',
  );
  const primaryInk = ensureReadableForeground(
    vars['--ds-button-primary-bg'],
    vars['--ds-button-primary-text'],
    '#ffffff',
    '#0a0a0a',
  );
  vars['--ds-button-primary-text'] = primaryInk;
  vars['--ds-btn-primary-text'] = primaryInk;
  const secondaryInk = ensureReadableForeground(
    vars['--ds-button-secondary-bg'],
    vars['--ds-button-secondary-text'],
    '#ffffff',
    '#0a0a0a',
  );
  vars['--ds-button-secondary-text'] = secondaryInk;
  vars['--ds-btn-secondary-text'] = secondaryInk;
}
