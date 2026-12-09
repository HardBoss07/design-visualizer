import {
  buildDefaultComponentStates,
  mergeComponentStates,
} from '@/styles/presets/_default-states';
import type {
  ComponentKey,
  ComponentStates,
  CornerRadii,
  CornerShapeOption,
  DeepPartial,
  ImageTreatment,
  RadiusScale,
  ResponsiveTokens,
  SurfaceMaterial,
  ThemeColors,
  ThemeGeometry,
} from '@/types/theme';
import { COMPONENT_KEYS } from '@/types/theme';

/** Default small, medium, and large border-radius scale applied when omitted. */
export const DEFAULT_RADIUS_SCALE: RadiusScale = { sm: '2px', md: '4px', lg: '8px' };

/** Default neutral optical surface material applied when omitted. */
export const DEFAULT_SURFACE_MATERIAL: SurfaceMaterial = {
  backdropBlur: 'none',
  stageGradient: 'none',
  surfaceGradient: 'none',
};

/** Default photographic treatment applied to media studio specimens when omitted. */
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

/** Partial authored geometry specification for a single component family. */
export interface ComponentGeometryInput {
  radius: CornerRadii;
  shadow: string;
  borderWidth: string;
  borderStyle: string;
  cornerShape?: CornerShapeOption;
  states?: DeepPartial<ComponentStates>;
}

/** Sparse geometry override map indexed by {@link ComponentKey}. */
export type ThemeGeometryInput = Partial<Record<ComponentKey, ComponentGeometryInput>>;

function fallbackGeometry(): ComponentGeometryInput {
  const radius: CornerRadii = { tl: '2px', tr: '2px', br: '2px', bl: '2px' };
  return { radius, shadow: 'none', borderWidth: '1px', borderStyle: 'solid' };
}

/**
 * Normalize partial or authored geometry definitions into a complete {@link ThemeGeometry} tree.
 *
 * @param input Optional partial per-component geometry overrides.
 * @param colors Resolved preset color palette used to derive missing interaction states.
 * @returns Complete geometry dictionary for all eight component families.
 */
export function normalizeGeometry(
  input: ThemeGeometryInput | undefined,
  colors: ThemeColors,
): ThemeGeometry {
  const resolved = {} as ThemeGeometry;
  for (const key of COMPONENT_KEYS) {
    const source = input?.[key] ?? fallbackGeometry();
    resolved[key] = {
      radius: source.radius,
      shadow: source.shadow,
      borderWidth: source.borderWidth,
      borderStyle: source.borderStyle,
      cornerShape: source.cornerShape ?? 'custom',
      states: mergeComponentStates(buildDefaultComponentStates(colors, key), source.states),
    };
  }
  return resolved;
}
