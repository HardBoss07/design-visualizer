import type { ComponentKey, ComponentStates, ThemeColors } from '@/types/theme';
import type { StateRoles } from './_state-roles';

export function buildInteractiveControlStates(
  colors: ThemeColors,
  roles: StateRoles,
): Pick<Record<ComponentKey, ComponentStates>, 'input' | 'toggle' | 'tab' | 'alert'> {
  const { inset, accent, quiet, onAccent, onAlert, onWarning } = roles;
  return {
    input: {
      defaultState: quiet,
      offState: inset,
      onState: accent,
      hover: {
        bg: colors.surfaceAlt,
        text: colors.textPrimary,
        border: colors.accentPrimary,
        shadow: 'none',
      },
      active: {
        bg: colors.surface,
        text: colors.textPrimary,
        border: colors.accentPrimary,
        shadow: 'none',
      },
      focusRing: { color: colors.accentPrimary, width: '2px', offset: '1px' },
    },
    toggle: {
      defaultState: inset,
      offState: inset,
      onState: {
        bg: colors.accentPrimary,
        text: onAccent,
        border: colors.accentPrimary,
        indicator: onAccent,
      },
      hover: {
        bg: colors.surfaceAlt,
        text: colors.textPrimary,
        border: colors.accentPrimary,
        shadow: 'none',
      },
      active: {
        bg: colors.inset,
        text: colors.textPrimary,
        border: colors.accentPrimary,
        shadow: 'none',
      },
      focusRing: { color: colors.accentHighlight, width: '2px', offset: '2px' },
    },
    tab: {
      defaultState: quiet,
      offState: quiet,
      onState: {
        bg: colors.accentPrimary,
        text: onAccent,
        border: colors.accentPrimary,
        indicator: onAccent,
      },
      hover: {
        bg: colors.surface,
        text: colors.textPrimary,
        border: colors.accentPrimary,
        shadow: 'none',
      },
      active: {
        bg: colors.surfaceAlt,
        text: colors.textPrimary,
        border: colors.accentPrimary,
        shadow: 'none',
      },
      focusRing: { color: colors.accentPrimary, width: '2px', offset: '2px' },
    },
    alert: {
      defaultState: {
        bg: colors.surfaceAlt,
        text: colors.textPrimary,
        border: colors.border,
        indicator: colors.warning,
      },
      onState: {
        bg: colors.warning,
        text: onWarning,
        border: colors.warning,
        indicator: onWarning,
      },
      offState: { bg: colors.danger, text: onAlert, border: colors.danger, indicator: onAlert },
      hover: {
        bg: colors.surfaceAlt,
        text: colors.textPrimary,
        border: colors.warning,
        shadow: 'none',
      },
      active: {
        bg: colors.surface,
        text: colors.textPrimary,
        border: colors.warning,
        shadow: 'none',
      },
      focusRing: { color: colors.warning, width: '2px', offset: '2px' },
    },
  };
}
