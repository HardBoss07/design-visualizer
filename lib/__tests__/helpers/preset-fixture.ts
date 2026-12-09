import { PRESETS } from '@/styles/registry';
import type {
  Category,
  ComponentGeometry,
  OrnamentId,
  Polarity,
  SurfaceMaterial,
  TextureShader,
  ThemeColors,
  ThemePreset,
  ThemeTypography,
} from '@/types/theme';

const BASE = PRESETS[0];

interface PresetPatch {
  polarity?: Polarity;
  era?: string;
  category?: Category;
  vibe?: string;
  motifs?: string[];
  colors?: Partial<ThemeColors>;
  typography?: Partial<ThemeTypography>;
  card?: Partial<ComponentGeometry>;
  texture?: TextureShader;
  surfaceMaterial?: SurfaceMaterial;
  ornamentId?: OrnamentId;
  name?: string;
}

export function makePreset(patch: PresetPatch = {}): ThemePreset {
  return {
    ...BASE,
    name: patch.name ?? BASE.name,
    polarity: patch.polarity ?? BASE.polarity,
    era: patch.era ?? BASE.era,
    category: patch.category ?? BASE.category,
    motifs: patch.motifs ?? BASE.motifs,
    aiDirectives: { ...BASE.aiDirectives, vibe: patch.vibe ?? BASE.aiDirectives.vibe },
    tokens: {
      ...BASE.tokens,
      colors: { ...BASE.tokens.colors, ...patch.colors },
      typography: { ...BASE.tokens.typography, ...patch.typography },
      geometry: {
        ...BASE.tokens.geometry,
        card: { ...BASE.tokens.geometry.card, ...patch.card },
      },
      texture: patch.texture ?? BASE.tokens.texture,
      surfaceMaterial: patch.surfaceMaterial ?? BASE.tokens.surfaceMaterial,
    },
    ornament: patch.ornamentId
      ? { ...BASE.ornament, id: patch.ornamentId }
      : { ...BASE.ornament, id: 'none' },
  };
}

export const NO_MATERIAL: SurfaceMaterial = {
  backdropBlur: 'none',
  stageGradient: 'none',
  surfaceGradient: 'none',
};

export const NO_TEXTURE: TextureShader = { kind: 'none', opacity: 0 };
