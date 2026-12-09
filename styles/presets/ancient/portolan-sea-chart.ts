import { defineKitPreset } from '@/styles/presets/_kit';
import { ornamentById } from '@/styles/presets/ornaments';

export const portolanSeaChart = defineKitPreset({
  id: 'portolan-sea-chart',
  number: '105',
  name: '105. Portolan Sea Charts',
  era: 'c. 13th - 16th Century',
  kicker: 'RHUMB LINE // MARE NOSTRUM',
  headline: 'Portolan Sea Chart',
  subline:
    'Vellum coastal maps crossed by rhumb-line networks and compass roses. Navigation drawn from wind, ink, and lived coastline.',
  motifs: ['Aged Vellum', 'Rhumb-Line Ink', 'Compass Rose', 'Coastal Script'],
  editorial: {
    kicker: 'NAUTICAL CARTOGRAPHY',
    title: 'The Coast as Evidence',
    excerpt:
      'Portolan charts abandoned symbolic world diagrams for empirical sailing routes. Dense rhumb lines radiate from compass roses, turning sea travel into readable geometry.',
  },
  fontsLabel: 'IM Fell English + Cormorant Garamond + IBM Plex Mono',
  rulesLabel: '1px ink rule // 2px radius // vellum chart panels',
  display: "'IM Fell English', 'Times New Roman', serif",
  body: "'Cormorant Garamond', Georgia, serif",
  mono: "'IBM Plex Mono', monospace",
  polarity: 'light',
  colors: {
    page: '#EFE3C8',
    surface: '#F8F1DD',
    surfaceAlt: '#E6D6B3',
    inset: '#DCCAA2',
    textPrimary: '#2A241B',
    textSecondary: '#4A4032',
    textInverse: '#F8F1DD',
    accentPrimary: '#8B2E2A', // rhumb red
    accentSecondary: '#2F5C6E', // sea ink
    accentHighlight: '#B8892E', // compass gold
    border: '#7A6A52',
  },
  cardRadius: 2,
  controlRadius: 2,
  borderWidth: 1,
  borderStyle: 'solid',
  shadow: 'none',
  weight: '400',
  tracking: '0.01em',
  transform: 'none',
  texture: { kind: 'crosshatch', opacity: 0.08, color: '#2F5C6E', scale: '36px' },
  image: {
    cssFilter: 'sepia(0.42) saturate(0.72) contrast(1.06) brightness(0.97)',
    mixBlendMode: 'multiply',
    overlay: 'paper',
    overlayOpacity: 0.18,
    overlays: true,
  },
  icon: {
    stroke: 1.5,
    cap: 'round',
    join: 'round',
    frame: 'reticle',
    fillAccent: false,
    glow: 'none',
  },
  ornament: ornamentById('compass-rose'),
  vibe: 'Portolan sea chart on aged vellum: rhumb-line red ink, sea-blue notation, compass-gold accents, and practical maritime cartography.',
  extraDo: [
    'Use thin ruled lines and small compass-like labels to suggest charting instruments.',
    'Keep the palette sun-faded and inked; contrast should feel handwritten but legible.',
  ],
  extraDont: [
    'Do not use satellite-photo realism or modern dashboard neon.',
    'Do not over-round corners; chart panels should feel like trimmed vellum sheets.',
  ],
});
