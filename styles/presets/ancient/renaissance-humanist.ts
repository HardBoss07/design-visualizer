import { defineKitPreset } from '@/styles/presets/_kit';
import { ornamentById } from '@/styles/presets/ornaments';

export const renaissanceHumanist = defineKitPreset({
  id: 'renaissance-humanist',
  number: '106',
  name: '106. Renaissance Humanist Book Design',
  era: 'c. 1470 - 1600',
  kicker: 'ALDVS // OCTAVO',
  headline: 'Humanist Book Design',
  subline:
    'Aldine margins, airy Roman letterforms, and woodcut title borders. The printed page as a portable instrument of secular clarity.',
  motifs: ['Warm Paper', 'Venetian Red Ink', 'Woodcut Border', 'Colophon Mark'],
  editorial: {
    kicker: 'VENETIAN PRESS',
    title: 'The Page Made Portable',
    excerpt:
      'Renaissance printers replaced dense blackletter with Roman and italic type, balanced margins, and clear title pages. Scholarship became lighter, mobile, and humane.',
  },
  fontsLabel: 'EB Garamond + Source Serif 4 + IBM Plex Mono',
  rulesLabel: '1px ink rule // 2px radius // generous book margins',
  display: "'EB Garamond', 'Times New Roman', serif",
  body: "'Source Serif 4', Georgia, serif",
  mono: "'IBM Plex Mono', monospace",
  polarity: 'light',
  colors: {
    page: '#F5EFE2',
    surface: '#FBF8F1',
    surfaceAlt: '#EFE6D2',
    inset: '#E6DAC2',
    textPrimary: '#2A231C',
    textSecondary: '#564C40',
    textInverse: '#FBF8F1',
    accentPrimary: '#8A2F2A', // Venetian red
    accentSecondary: '#5D6B52', // olive
    accentHighlight: '#A06A2A', // warm amber
    border: '#B7A88D',
  },
  cardRadius: 2,
  controlRadius: 2,
  borderWidth: 1,
  borderStyle: 'solid',
  shadow: 'none',
  weight: '500',
  tracking: '0',
  transform: 'none',
  texture: { kind: 'paper', opacity: 0.14, color: '#7A6A52', scale: '150px' },
  image: {
    cssFilter: 'sepia(0.28) saturate(0.78) contrast(1.04) brightness(0.99)',
    mixBlendMode: 'multiply',
    overlay: 'paper',
    overlayOpacity: 0.14,
    overlays: true,
  },
  icon: {
    stroke: 1.5,
    cap: 'round',
    join: 'round',
    frame: 'square',
    fillAccent: false,
    glow: 'none',
  },
  ornament: ornamentById('printer-colophon'),
  vibe: 'Renaissance humanist printing: warm paper, Venetian red ink, airy Roman typography, measured margins, and calm scholarly authority.',
  extraDo: [
    'Use generous whitespace and clear typographic hierarchy like a well-set title page.',
    'Reserve Venetian red for links, emphasis, and key actions; keep most text in ink black.',
  ],
  extraDont: [
    'Do not use dense blackletter textures or heavy gothic ornament as the default voice.',
    'Do not use glossy UI chrome; the page should feel printed and breathable.',
  ],
});
