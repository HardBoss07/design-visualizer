import {
  type AccentColor,
  type BaseColor,
  type CaseMood,
  type CornerGeometry,
  derivePresetFacets,
  type EraBucket,
  type FontStyle,
  type OrnamentPresence,
  type SurfaceFinish,
  type VibeTag,
} from '@/lib/preset-facets';
import type { Category, Polarity, ThemePreset } from '@/types/theme';
import { NO_ORNAMENT } from '@/types/theme';

/** Selected quick-filter state. `'any'` means that facet is unconstrained. */
export interface QuickFilters {
  mode: 'any' | Polarity;
  baseColor: 'any' | BaseColor;
  accentColor: 'any' | AccentColor;
  category: 'any' | Category;
  era: 'any' | EraBucket;
  vibe: 'any' | VibeTag;
  fontStyle: 'any' | FontStyle;
  caseMood: 'any' | CaseMood;
  corners: 'any' | CornerGeometry;
  surface: 'any' | SurfaceFinish;
  ornament: 'any' | OrnamentPresence;
}

/** Neutral quick-filter state that matches the entire catalog. */
export const EMPTY_QUICK_FILTERS: QuickFilters = {
  mode: 'any',
  baseColor: 'any',
  accentColor: 'any',
  category: 'any',
  era: 'any',
  vibe: 'any',
  fontStyle: 'any',
  caseMood: 'any',
  corners: 'any',
  surface: 'any',
  ornament: 'any',
};

/** True when at least one facet is constrained. */
export function hasActiveQuickFilters(filters: QuickFilters): boolean {
  return Object.values(filters).some((value) => value !== 'any');
}

/** Number of active facet constraints. */
export function countActiveQuickFilters(filters: QuickFilters): number {
  return Object.values(filters).filter((value) => value !== 'any').length;
}

/** Check whether a single preset satisfies every active quick filter. */
export function presetMatchesFilters(preset: ThemePreset, filters: QuickFilters): boolean {
  const facets = derivePresetFacets(preset);
  return (
    (filters.mode === 'any' || facets.mode === filters.mode) &&
    (filters.baseColor === 'any' || facets.baseColor === filters.baseColor) &&
    (filters.accentColor === 'any' || facets.accentColor === filters.accentColor) &&
    (filters.category === 'any' || facets.category === filters.category) &&
    (filters.era === 'any' || facets.era === filters.era) &&
    (filters.vibe === 'any' || facets.vibe === filters.vibe) &&
    (filters.fontStyle === 'any' || facets.fontStyle === filters.fontStyle) &&
    (filters.caseMood === 'any' || facets.caseMood === filters.caseMood) &&
    (filters.corners === 'any' || facets.corners === filters.corners) &&
    (filters.surface === 'any' || facets.surface === filters.surface) &&
    (filters.ornament === 'any' || facets.ornament === filters.ornament)
  );
}

/** Return only presets matching every active quick filter, preserving order. */
export function filterPresetsByFacets(
  presets: readonly ThemePreset[],
  filters: QuickFilters,
): ThemePreset[] {
  return presets.filter((preset) => presetMatchesFilters(preset, filters));
}

/**
 * Pick a random matching preset, avoiding `excludeId` when another match exists.
 * Returns `null` when the active filters match nothing.
 */
export function pickConstrainedPreset(
  presets: readonly ThemePreset[],
  filters: QuickFilters,
  excludeId?: string,
  rng: () => number = Math.random,
): ThemePreset | null {
  const matches = filterPresetsByFacets(presets, filters);
  if (matches.length === 0) return null;
  if (matches.length === 1) return matches[0];
  const candidates = excludeId ? matches.filter((preset) => preset.id !== excludeId) : matches;
  const pool = candidates.length > 0 ? candidates : matches;
  return pool[Math.floor(rng() * pool.length) % pool.length];
}

/**
 * Lock generated token groups to a filter-matching template so a randomized
 * hybrid cannot drift outside the active quick filters. The template and the
 * generated preset are never mutated.
 */
export function constrainRandomTheme(
  preset: ThemePreset,
  filters: QuickFilters,
  matches: readonly ThemePreset[],
): ThemePreset {
  const template = matches[0] ?? preset;

  let colors = preset.tokens.colors;
  if (filters.baseColor !== 'any') {
    colors = {
      ...colors,
      page: template.tokens.colors.page,
      surface: template.tokens.colors.surface,
      surfaceAlt: template.tokens.colors.surfaceAlt,
    };
  }
  if (filters.accentColor !== 'any') {
    colors = {
      ...colors,
      accentPrimary: template.tokens.colors.accentPrimary,
      accentSecondary: template.tokens.colors.accentSecondary,
    };
  }

  let typography = preset.tokens.typography;
  if (filters.fontStyle !== 'any') {
    typography = {
      ...typography,
      display: template.tokens.typography.display,
      body: template.tokens.typography.body,
      mono: template.tokens.typography.mono,
    };
  }
  if (filters.caseMood !== 'any') {
    typography = {
      ...typography,
      headlineTransform: template.tokens.typography.headlineTransform,
      headlineTracking: template.tokens.typography.headlineTracking,
    };
  }

  let card = preset.tokens.geometry.card;
  if (filters.corners !== 'any') {
    card = {
      ...card,
      radius: template.tokens.geometry.card.radius,
      cornerShape: template.tokens.geometry.card.cornerShape,
    };
  }
  let texture = preset.tokens.texture;
  let surfaceMaterial = preset.tokens.surfaceMaterial;
  if (filters.surface !== 'any') {
    card = { ...card, shadow: template.tokens.geometry.card.shadow };
    texture = template.tokens.texture;
    surfaceMaterial = template.tokens.surfaceMaterial;
  }

  let category = preset.category;
  let motifs = preset.motifs;
  let aiDirectives = preset.aiDirectives;
  if (filters.vibe !== 'any') {
    category = template.category;
    motifs = template.motifs;
    aiDirectives = { ...aiDirectives, vibe: template.aiDirectives.vibe };
  }
  if (filters.category !== 'any') category = filters.category;

  return {
    ...preset,
    category,
    era: filters.era !== 'any' ? template.era : preset.era,
    motifs,
    aiDirectives,
    polarity: filters.mode !== 'any' ? filters.mode : preset.polarity,
    ornament:
      filters.ornament === 'pure'
        ? NO_ORNAMENT
        : filters.ornament === 'ornamented'
          ? template.ornament
          : preset.ornament,
    tokens: {
      ...preset.tokens,
      colors,
      typography,
      geometry: { ...preset.tokens.geometry, card },
      texture,
      surfaceMaterial,
    },
  };
}
