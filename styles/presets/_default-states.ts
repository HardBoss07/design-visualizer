import { bestContrastText } from '@/lib/color-math';
import type {
  ComponentKey,
  ComponentStates,
  DeepPartial,
  ThemeColors,
  ToggleStateStyle,
} from '@/types/theme';

interface StateRoles {
  onAccent: string;
  onSecondary: string;
  onAlert: string;
  onWarning: string;
  inset: ToggleStateStyle;
  accent: ToggleStateStyle;
  quiet: ToggleStateStyle;
}

function buildStateRoles(colors: ThemeColors): StateRoles {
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

function buildSurfaceControlStates(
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

function buildInteractiveControlStates(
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

/**
 * Derive default interactive states for a component key from the preset palette.
 *
 * @param colors Preset color palette.
 * @param key Target component key.
 * @returns Complete default {@link ComponentStates} bundle.
 */
export function buildDefaultComponentStates(
  colors: ThemeColors,
  key: ComponentKey,
): ComponentStates {
  const roles = buildStateRoles(colors);
  const allStates: Record<ComponentKey, ComponentStates> = {
    ...buildSurfaceControlStates(colors, roles),
    ...buildInteractiveControlStates(colors, roles),
  };
  return allStates[key];
}

/**
 * Merge optional component state overrides over computed defaults.
 *
 * @param base Baseline component state bundle.
 * @param patch Sparse override patch.
 * @returns Resolved {@link ComponentStates}.
 */
export function mergeComponentStates(
  base: ComponentStates,
  patch?: DeepPartial<ComponentStates>,
): ComponentStates {
  if (!patch) return base;
  return {
    defaultState: { ...base.defaultState, ...patch.defaultState },
    hover: { ...base.hover, ...patch.hover },
    active: { ...base.active, ...patch.active },
    focusRing: { ...base.focusRing, ...patch.focusRing },
    onState: { ...base.onState, ...patch.onState },
    offState: { ...base.offState, ...patch.offState },
  };
}
