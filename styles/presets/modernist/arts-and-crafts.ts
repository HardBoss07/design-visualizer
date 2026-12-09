import { defineKitPreset } from '@/styles/presets/_kit';
import { ornamentById } from '@/styles/presets/ornaments';

export const artsAndCrafts = defineKitPreset({
  id: 'arts-and-crafts',
  number: '111',
  name: '111. Arts and Crafts Movement',
  era: 'c. 1880 - 1920',
  kicker: 'KELMSCOTT // HAND & PRESS',
  headline: 'Arts and Crafts',
  subline:
    'Medieval craft revived against industrial clutter: foliate borders, honest materials, and hand-set type with moral weight.',
  motifs: ['Oak & Linen', 'Foliate Border', 'Woodblock Print', 'Hand-Set Type'],
  editorial: {
    kicker: 'THE WORKSHOP',
    title: 'Have Nothing Needless',
    excerpt:
      'William Morris and the Arts and Crafts movement answered factory excess with handmade books, dense botanical pattern, and materials that show their making. Beauty is useful work made visible.',
  },
  fontsLabel: 'EB Garamond + Spectral + IBM Plex Mono',
  rulesLabel: '2px craft rule // 4px radius // foliate-panel framing',
  display: "'EB Garamond', 'Times New Roman', serif",
  body: "'Spectral', Georgia, serif",
  mono: "'IBM Plex Mono', monospace",
  polarity: 'light',
  colors: {
    page: '#F2E8D5',
    surface: '#FAF4E7',
    surfaceAlt: '#E7D9BE',
    inset: '#DCCBAA',
    textPrimary: '#2A2A1F',
    textSecondary: '#4A4A3A',
    textInverse: '#FAF4E7',
    accentPrimary: '#5E6F3A', // moss green
    accentSecondary: '#8A3F2E', // brick red
    accentHighlight: '#A06A2A', // ochre
    border: '#7A6A4E',
  },
  cardRadius: 4,
  controlRadius: 3,
  borderWidth: 2,
  borderStyle: 'solid',
  shadow: '0 1px 2px rgba(42,42,31,0.1)',
  weight: '600',
  tracking: '0.01em',
  transform: 'none',
  texture: { kind: 'paper', opacity: 0.16, color: '#6E5F45', scale: '140px' },
  image: {
    cssFilter: 'sepia(0.28) saturate(0.82) contrast(1.05) brightness(0.98)',
    mixBlendMode: 'multiply',
    overlay: 'paper',
    overlayOpacity: 0.16,
    overlays: true,
  },
  icon: {
    stroke: 1.75,
    cap: 'round',
    join: 'round',
    frame: 'square',
    fillAccent: false,
    glow: 'none',
  },
  ornament: ornamentById('morris-foliate'),
  vibe: 'Arts and Crafts workshop: warm linen paper, moss and brick botanical palette, woodblock honesty, and anti-industrial handcrafted dignity.',
  extraDo: [
    'Use framed panels and warm natural colors that feel printed, woven, or carved by hand.',
    'Let typography feel bookish and human; avoid sterile geometric modernism.',
  ],
  extraDont: [
    'Do not use plastic gradients, chrome effects, or mass-produced tech aesthetics.',
    'Do not over-tighten spacing; the page should breathe like a well-made book.',
  ],
});
