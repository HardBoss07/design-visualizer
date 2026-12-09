import { bestContrastText } from '@/lib/color-math';
import type { ThemeColors, ToggleStateStyle } from '@/types/theme';

export interface StateRoles {
  onAccent: string;
  onSecondary: string;
  onAlert: string;
  onWarning: string;
  inset: ToggleStateStyle;
  accent: ToggleStateStyle;
  quiet: ToggleStateStyle;
}

export function buildStateRoles(colors: ThemeColors): StateRoles {
  const fallbacks = [colors.textInverse, colors.textPrimary, '#ffffff', '#0a0a0a'];
  const onAccent = bestContrastText(colors.accentPrimary, fallbacks);
  const onSecondary = bestContrastText(colors.accentSecondary, fallbacks);
  const onAlert = bestContrastText(colors.danger, fallbacks);
  const onWarning = bestContrastText(colors.warning, fallbacks);
  return {
    onAccent,
    onSecondary,
    onAlert,
    onWarning,
    inset: {
      bg: colors.inset,
      text: colors.textPrimary,
      border: colors.border,
      indicator: colors.textSecondary,
    },
    accent: {
      bg: colors.accentPrimary,
      text: onAccent,
      border: colors.border,
      indicator: onAccent,
    },
    quiet: {
      bg: colors.surfaceAlt,
      text: colors.textPrimary,
      border: colors.border,
      indicator: colors.accentPrimary,
    },
  };
}
