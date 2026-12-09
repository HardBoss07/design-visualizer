import { defineKitPreset } from '@/styles/presets/_kit';
import { ornamentById } from '@/styles/presets/ornaments';

export const byzantineMosaic = defineKitPreset({
  id: 'byzantine-mosaic',
  number: '103',
  name: '103. Byzantine Iconography & Mosaic Gold-Ground',
  era: 'c. 4th - 15th Century',
  kicker: 'HAGIA EIKON // TESSERAE',
  headline: 'Byzantine Gold-Ground',
  subline:
    'Reflective gold tesserae, flattened sacred figures, and rigid halo borders. A luminous field where depth yields to divine presence.',
  motifs: ['Gold Tessera', 'Lapis Halo', 'Tyrian Border', 'Reverse Perspective'],
  editorial: {
    kicker: 'SACRED MOSAIC',
    title: 'Light as Theology',
    excerpt:
      'Byzantine mosaics rejected naturalistic depth for shimmering gold ground and hierarchical frontality. The image is not a window but a threshold.',
  },
  fontsLabel: 'Cinzel + EB Garamond + IBM Plex Mono',
  rulesLabel: '2px mosaic lead rule // 4px radius // gold-ground panels',
  display: "'Cinzel', 'Cormorant Garamond', serif",
  body: "'EB Garamond', Georgia, serif",
  mono: "'IBM Plex Mono', monospace",
  polarity: 'light',
  colors: {
    page: '#F3E7C8',
    surface: '#FBF5E3',
    surfaceAlt: '#EADBAF',
    inset: '#E2D09E',
    textPrimary: '#2A1D12',
    textSecondary: '#4A3724',
    textInverse: '#FBF5E3',
    accentPrimary: '#8C2F2B', // tyrian red
    accentSecondary: '#1F4E7A', // lapis
    accentHighlight: '#A86A12', // deep gold/amber for highlights
    border: '#8A6A2A',
  },
  cardRadius: 4,
  controlRadius: 2,
  borderWidth: 3,
  borderStyle: 'double',
  shadow: '0 1px 0 rgba(138,106,42,0.25), inset 0 0 0 1px rgba(255,248,220,0.35)',
  weight: '700',
  tracking: '0.03em',
  transform: 'none',
  surfaceMaterial: {
    surfaceGradient:
      'linear-gradient(160deg, rgba(251,245,227,0.98) 0%, rgba(234,219,175,0.94) 100%)',
  },
  texture: { kind: 'dots', opacity: 0.18, color: '#A86A12', scale: '6px' },
  image: {
    cssFilter: 'sepia(0.3) saturate(0.9) contrast(1.05) brightness(1.02)',
    mixBlendMode: 'multiply',
    overlay: 'halftone',
    overlayOpacity: 0.1,
    overlays: true,
  },
  icon: {
    stroke: 1.75,
    cap: 'round',
    join: 'round',
    frame: 'circle',
    fillAccent: false,
    glow: 'soft',
  },
  ornament: ornamentById('tesserae-border'),
  vibe: 'Byzantine mosaic gold-ground: tessellated gold field, lapis and tyrian accents, frontal sacred hierarchy, and luminous devotional stillness.',
  extraDo: [
    'Use gold-toned borders and restrained halos/glows only for focus and sacred emphasis.',
    'Keep layouts frontal and centered; hierarchy should feel iconic, not dynamic.',
  ],
  extraDont: [
    'Do not use perspective-heavy photo layouts or skeuomorphic 3D depth.',
    'Do not use cool neon accents that break the mineral pigment palette.',
  ],
});
