import { defineKitPreset } from '@/styles/presets/_kit';
import { ornamentById } from '@/styles/presets/ornaments';

export const islamicGeometricKufic = defineKitPreset({
  id: 'islamic-geometric-kufic',
  number: '104',
  name: '104. Islamic Geometric & Kufic Architectural Ornament',
  era: 'c. 8th Century - Present',
  kicker: 'GIRIH // TAWHID',
  headline: 'Geometric & Kufic Ornament',
  subline:
    'Aniconic girih strapwork, arabesque rhythm, and angular Kufic bands. Infinite symmetry rendered as tile, stone, and ink.',
  motifs: ['Girih Strapwork', 'Lapis Tile', 'Kufic Band', 'Star Rosette'],
  editorial: {
    kicker: 'ARCHITECTURAL ORDER',
    title: 'Geometry as Devotion',
    excerpt:
      'Islamic ornament replaces figuration with mathematical tessellation and sacred script. Repeating star polygons and Kufic borders signal unity, intellect, and craft.',
  },
  fontsLabel: 'Reem Kufi + Noto Naskh Arabic + IBM Plex Mono',
  rulesLabel: '1px inlaid rule // 2px radius // girih tile panels',
  display: "'Noto Kufi Arabic', 'Reem Kufi', 'Cinzel', sans-serif",
  body: "'Aref Ruqaa', 'Noto Naskh Arabic', 'Noto Sans', serif",
  mono: "'IBM Plex Mono', monospace",
  polarity: 'light',
  colors: {
    page: '#F3EEE4',
    surface: '#FBF8F1',
    surfaceAlt: '#E8E0CF',
    inset: '#DDD2BC',
    textPrimary: '#1E2A2A',
    textSecondary: '#3F4A4A',
    textInverse: '#FBF8F1',
    accentPrimary: '#1F6A6A', // teal tile
    accentSecondary: '#1E4F8F', // lapis
    accentHighlight: '#B07A1E', // gilded accent
    border: '#7A7668',
  },
  cardRadius: 2,
  controlRadius: 2,
  borderWidth: 1,
  borderStyle: 'solid',
  shadow: '0 1px 0 rgba(30,42,42,0.08)',
  weight: '700',
  tracking: '0.05em',
  transform: 'uppercase',
  texture: { kind: 'rings', opacity: 0.08, color: '#1F6A6A', scale: '28px' },
  image: {
    cssFilter: 'saturate(0.82) contrast(1.04) sepia(0.12)',
    mixBlendMode: 'multiply',
    overlay: 'grid',
    overlayOpacity: 0.1,
    overlays: true,
  },
  icon: {
    stroke: 1.75,
    cap: 'square',
    join: 'miter',
    frame: 'reticle',
    fillAccent: false,
    glow: 'none',
  },
  ornament: ornamentById('kufic-cartouche'),
  vibe: 'Islamic geometric and Kufic ornament: girih tessellation, lapis and teal tile, gilded restraint, and aniconic mathematical harmony.',
  extraDo: [
    'Use crisp geometric borders and repeated panel rhythms to evoke tilework and strapwork.',
    'Keep color disciplined: teal/lapis for structure, gold only for small highlights.',
  ],
  extraDont: [
    'Do not use figurative illustration, organic skeuomorphism, or random decorative flourishes.',
    'Do not use heavy drop shadows; surfaces should feel inlaid and architectural.',
  ],
});
