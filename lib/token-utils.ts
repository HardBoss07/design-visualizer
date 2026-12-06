import { bestContrastText } from '@/lib/color-math';
import type { ComponentKey, CornerRadii, ThemeTokens } from '@/types/theme';

export function radiusShorthand(radius: CornerRadii): string {
  return `${radius.tl} ${radius.tr} ${radius.br} ${radius.bl}`;
}

export function radiusCssVars(prefix: string, radius: CornerRadii): Record<string, string> {
  return {
    [`--ds-${prefix}-radius`]: radiusShorthand(radius),
    [`--ds-${prefix}-radius-tl`]: radius.tl,
    [`--ds-${prefix}-radius-tr`]: radius.tr,
    [`--ds-${prefix}-radius-br`]: radius.br,
    [`--ds-${prefix}-radius-bl`]: radius.bl,
  };
}

export function componentSlug(key: ComponentKey): string {
  return key.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);
}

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

export interface DerivedColors {
  insetText: string;
  onAccent: string;
  onHighlight: string;
  onSecondary: string;
  mutedText: string;
}

/** Contrast-safe foregrounds derived from the resolved palette. */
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
