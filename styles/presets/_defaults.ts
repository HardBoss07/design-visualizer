import { bestContrastText } from '@/lib/color-math';
import type {
  ComponentGeometry,
  ComponentKey,
  ComponentStates,
  CornerRadii,
  CornerShapeOption,
  DeepPartial,
  RadiusScale,
  ResponsiveTokens,
  ThemeColors,
  ThemeGeometry,
  ImageTreatment,
} from '@/types/theme';
import { COMPONENT_KEYS } from '@/types/theme';

export const DEFAULT_RADIUS_SCALE: RadiusScale = { sm: '2px', md: '4px', lg: '8px' };

export const DEFAULT_IMAGE_TREATMENT: ImageTreatment = {
  cssFilter: 'saturate(1.05) contrast(1.05)',
  mixBlendMode: 'normal',
  overlay: 'dots',
  overlayOpacity: 0.2,
  overlays: true,
};

/** Global responsive baseline applied to every preset unless overridden. */
export const DEFAULT_RESPONSIVE: ResponsiveTokens = {
  tablet: {
    maxWidth: '1024px',
    containerMaxWidth: '960px',
    containerPadding: '1.5rem',
    gridColumns: 2,
    displaySize: '2.35rem',
    headingSize: '1.3rem',
    bodySize: '0.95rem',
    surfacePadding: '1.25rem',
    touchTarget: '44px',
  },
  mobile: {
    maxWidth: '640px',
    containerMaxWidth: '100%',
    containerPadding: '1rem',
    gridColumns: 1,
    displaySize: '1.8rem',
    headingSize: '1.15rem',
    bodySize: '0.9rem',
    surfacePadding: '0.9rem',
    touchTarget: '44px',
  },
};

export interface ComponentGeometryInput {
  radius: CornerRadii;
  shadow: string;
  borderWidth: string;
  borderStyle: string;
  cornerShape?: CornerShapeOption;
  states?: DeepPartial<ComponentStates>;
}

export type ThemeGeometryInput = Partial<Record<ComponentKey, ComponentGeometryInput>>;

function mergeStates(base: ComponentStates, patch?: DeepPartial<ComponentStates>): ComponentStates {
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

function defaultStates(colors: ThemeColors, key: ComponentKey): ComponentStates {
  const onAccent = bestContrastText(colors.accentPrimary, [
    colors.textInverse,
    colors.textPrimary,
    '#ffffff',
    '#0a0a0a',
  ]);
  const onSecondary = bestContrastText(colors.accentSecondary, [
    colors.textInverse,
    colors.textPrimary,
    '#ffffff',
    '#0a0a0a',
  ]);
  const onAlert = bestContrastText(colors.danger, [
    colors.textInverse,
    colors.textPrimary,
    '#ffffff',
    '#0a0a0a',
  ]);
  const onWarning = bestContrastText(colors.warning, [
    colors.textInverse,
    colors.textPrimary,
    '#ffffff',
    '#0a0a0a',
  ]);
  const inset = {
    bg: colors.inset,
    text: colors.textPrimary,
    border: colors.border,
    indicator: colors.textSecondary,
  };
  const accent = {
    bg: colors.accentPrimary,
    text: onAccent,
    border: colors.border,
    indicator: onAccent,
  };
  const quiet = {
    bg: colors.surfaceAlt,
    text: colors.textPrimary,
    border: colors.border,
    indicator: colors.accentPrimary,
  };

  const base: Record<ComponentKey, ComponentStates> = {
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
  return base[key];
}

function fallbackGeometry(key: ComponentKey): ComponentGeometryInput {
  const radius: CornerRadii = { tl: '2px', tr: '2px', br: '2px', bl: '2px' };
  return { radius, shadow: 'none', borderWidth: '1px', borderStyle: 'solid' };
}

/** Normalise partial/migrated geometry into a complete resolved token tree. */
export function normalizeGeometry(
  input: ThemeGeometryInput | undefined,
  colors: ThemeColors,
): ThemeGeometry {
  const resolved = {} as ThemeGeometry;
  for (const key of COMPONENT_KEYS) {
    const source = input?.[key] ?? fallbackGeometry(key);
    resolved[key] = {
      radius: source.radius,
      shadow: source.shadow,
      borderWidth: source.borderWidth,
      borderStyle: source.borderStyle,
      cornerShape: source.cornerShape ?? 'custom',
      states: mergeStates(defaultStates(colors, key), source.states),
    };
  }
  return resolved;
}
