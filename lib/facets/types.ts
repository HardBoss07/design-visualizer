import type { Category, Polarity } from '@/types/theme';

/** Concrete base/surface color swatch derived from a preset palette. */
export type BaseColor =
  | 'white-light'
  | 'cream-warm'
  | 'grey-silver'
  | 'black-dark'
  | 'blue'
  | 'green'
  | 'red-warm'
  | 'purple';

/** Concrete accent color swatch derived from a preset palette. */
export type AccentColor =
  | 'red'
  | 'orange'
  | 'yellow-gold'
  | 'green'
  | 'cyan-teal'
  | 'blue'
  | 'purple-violet'
  | 'pink'
  | 'monochrome';

/** Historical era bucket derived from a preset's free-form era string. */
export type EraBucket = 'pre-1950' | '1950s-1970s' | '1980s-1990s' | '2000s-2010s' | 'modern';

/** Approachable mood tag derived from category, vibe copy, and motifs. */
export type VibeTag =
  'minimal' | 'retro' | 'industrial' | 'editorial' | 'tactile-craft' | 'futuristic' | 'brutalist';

/** Primary font family character derived from display and body stacks. */
export type FontStyle = 'sans' | 'serif' | 'mono' | 'display';

/** Headline casing and mood derived from transform and tracking. */
export type CaseMood = 'uppercase-technical' | 'mixed-editorial';

/** Corner silhouette derived from card radius and corner shape. */
export type CornerGeometry = 'sharp' | 'rounded' | 'pill' | 'cut';

/** Surface finish and depth derived from shadow, texture, and surface material. */
export type SurfaceFinish = 'flat-clean' | 'elevated-shadow' | 'textured' | 'glass-gradient';

/** Signature ornament presence derived from the authored ornament id. */
export type OrnamentPresence = 'ornamented' | 'pure';

/** All concrete facets derived from a single preset. */
export interface PresetFacets {
  mode: Polarity;
  baseColor: BaseColor;
  accentColor: AccentColor;
  category: Category;
  era: EraBucket;
  vibe: VibeTag;
  fontStyle: FontStyle;
  caseMood: CaseMood;
  corners: CornerGeometry;
  surface: SurfaceFinish;
  ornament: OrnamentPresence;
}

/** Display option pairing a filter value with its readable label. */
export interface FilterOption<T extends string> {
  value: T;
  label: string;
}
