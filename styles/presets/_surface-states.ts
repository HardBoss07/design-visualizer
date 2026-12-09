import type { ComponentKey, ComponentStates, ThemeColors } from '@/types/theme';
import type { StateRoles } from './_state-roles';

export function buildSurfaceControlStates(
  colors: ThemeColors,
  roles: StateRoles,
): Pick<
  Record<ComponentKey, ComponentStates>,
  'card' | 'buttonPrimary' | 'buttonSecondary' | 'badge'
> {
  const { inset, accent, quiet, onAccent, onSecondary } = roles;
  return {
    card: {
      defaultState: {
        bg: colors.surface,
        text: colors.textPrimary,
        border: colors.border,
        indicator: colors.accentPrimary,
      },
      offState: inset,
      onState: accent,
      hover: {
        bg: colors.surfaceAlt,
        text: colors.textPrimary,
        border: colors.accentPrimary,
        shadow: 'none',
        scaleOrOffset: 'translateY(-1px)',
      },
      active: {
        bg: colors.surface,
        text: colors.textPrimary,
        border: colors.accentPrimary,
        shadow: 'none',
      },
      focusRing: { color: colors.accentPrimary, width: '2px', offset: '2px' },
    },
    buttonPrimary: {
      defaultState: accent,
      offState: inset,
      onState: accent,
      hover: {
        bg: colors.accentSecondary,
        text: onSecondary,
        border: colors.accentPrimary,
        shadow: 'none',
        scaleOrOffset: 'translateY(-1px)',
      },
      active: { bg: colors.accentPrimary, text: onAccent, border: colors.border, shadow: 'none' },
      focusRing: { color: colors.accentHighlight, width: '2px', offset: '2px' },
    },
    buttonSecondary: {
      defaultState: quiet,
      offState: inset,
      onState: accent,
      hover: {
        bg: colors.accentPrimary,
        text: onAccent,
        border: colors.accentPrimary,
        shadow: 'none',
        scaleOrOffset: 'translateY(-1px)',
      },
      active: {
        bg: colors.surface,
        text: colors.textPrimary,
        border: colors.border,
        shadow: 'none',
      },
      focusRing: { color: colors.accentPrimary, width: '2px', offset: '2px' },
    },
    badge: {
      defaultState: quiet,
      offState: inset,
      onState: accent,
      hover: {
        bg: colors.accentPrimary,
        text: onAccent,
        border: colors.accentPrimary,
        shadow: 'none',
      },
      active: {
        bg: colors.accentSecondary,
        text: onSecondary,
        border: colors.border,
        shadow: 'none',
      },
      focusRing: { color: colors.accentHighlight, width: '2px', offset: '2px' },
    },
  };
}
