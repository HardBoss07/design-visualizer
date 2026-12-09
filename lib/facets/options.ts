import { CATEGORIES, type Category } from '@/types/theme';
import type {
  AccentColor,
  BaseColor,
  CaseMood,
  CornerGeometry,
  EraBucket,
  FilterOption,
  FontStyle,
  OrnamentPresence,
  SurfaceFinish,
  VibeTag,
} from './types';

export const BASE_COLOR_OPTIONS: readonly FilterOption<BaseColor>[] = [
  { value: 'white-light', label: 'White / light' },
  { value: 'cream-warm', label: 'Cream / warm' },
  { value: 'grey-silver', label: 'Grey / silver' },
  { value: 'black-dark', label: 'Black / dark' },
  { value: 'blue', label: 'Blue' },
  { value: 'green', label: 'Green' },
  { value: 'red-warm', label: 'Red / warm' },
  { value: 'purple', label: 'Purple' },
];

export const ACCENT_COLOR_OPTIONS: readonly FilterOption<AccentColor>[] = [
  { value: 'red', label: 'Red' },
  { value: 'orange', label: 'Orange' },
  { value: 'yellow-gold', label: 'Yellow / gold' },
  { value: 'green', label: 'Green' },
  { value: 'cyan-teal', label: 'Cyan / teal' },
  { value: 'blue', label: 'Blue' },
  { value: 'purple-violet', label: 'Purple / violet' },
  { value: 'pink', label: 'Pink' },
  { value: 'monochrome', label: 'Monochrome' },
];

export const ERA_OPTIONS: readonly FilterOption<EraBucket>[] = [
  { value: 'pre-1950', label: 'Pre-1950' },
  { value: '1950s-1970s', label: '1950s–70s' },
  { value: '1980s-1990s', label: '1980s–90s' },
  { value: '2000s-2010s', label: '2000s–10s' },
  { value: 'modern', label: 'Modern' },
];

export const VIBE_OPTIONS: readonly FilterOption<VibeTag>[] = [
  { value: 'minimal', label: 'Minimal' },
  { value: 'retro', label: 'Retro' },
  { value: 'industrial', label: 'Industrial' },
  { value: 'editorial', label: 'Editorial' },
  { value: 'tactile-craft', label: 'Tactile craft' },
  { value: 'futuristic', label: 'Futuristic' },
  { value: 'brutalist', label: 'Brutalist' },
];

export const FONT_STYLE_OPTIONS: readonly FilterOption<FontStyle>[] = [
  { value: 'sans', label: 'Sans' },
  { value: 'serif', label: 'Serif' },
  { value: 'mono', label: 'Mono' },
  { value: 'display', label: 'Display' },
];

export const CASE_MOOD_OPTIONS: readonly FilterOption<CaseMood>[] = [
  { value: 'uppercase-technical', label: 'Uppercase / technical' },
  { value: 'mixed-editorial', label: 'Mixed / editorial' },
];

export const CORNER_OPTIONS: readonly FilterOption<CornerGeometry>[] = [
  { value: 'sharp', label: 'Sharp' },
  { value: 'rounded', label: 'Rounded' },
  { value: 'pill', label: 'Pill' },
  { value: 'cut', label: 'Cut' },
];

export const SURFACE_OPTIONS: readonly FilterOption<SurfaceFinish>[] = [
  { value: 'flat-clean', label: 'Flat / clean' },
  { value: 'elevated-shadow', label: 'Elevated shadow' },
  { value: 'textured', label: 'Textured' },
  { value: 'glass-gradient', label: 'Glass / gradient' },
];

export const ORNAMENT_OPTIONS: readonly FilterOption<OrnamentPresence>[] = [
  { value: 'ornamented', label: 'Ornamented' },
  { value: 'pure', label: 'Pure' },
];

export const CATEGORY_OPTIONS: readonly FilterOption<Category>[] = CATEGORIES.map((category) => ({
  value: category,
  label: category,
}));
