import { defineKitPreset } from '@/styles/presets/_kit';
import { ornamentById } from '@/styles/presets/ornaments';

export const ibmCorporateDesign = defineKitPreset({
  id: 'ibm-corporate-design',
  number: '118',
  name: '118. IBM Corporate Design Program',
  era: 'c. 1956 - 1970s',
  kicker: 'INTERNATIONAL BUSINESS MACHINES // THINK',
  headline: 'IBM Corporate Design',
  subline:
    'Paul Rand discipline, 8-bar logic, and grid-locked typography. A global technology company unified by modernist clarity and trust.',
  motifs: ['8-Bar Stripe', 'Corporate Blue', 'Modular Grid', 'Rational Type'],
  editorial: {
    kicker: 'CORPORATE MODERNISM',
    title: 'Good Design Is Good Business',
    excerpt:
      'IBM’s design program aligned logotype, typography, packaging, and hardware into one coherent system. The result signaled technological authority through restraint, repetition, and precise visual standards.',
  },
  fontsLabel: 'IBM Plex Sans + IBM Plex Serif + IBM Plex Mono',
  rulesLabel: '2px rule // 0px radius // striped modular grid',
  display: "'IBM Plex Sans', 'Helvetica Neue', Arial, sans-serif",
  body: "'IBM Plex Serif', Georgia, serif",
  mono: "'IBM Plex Mono', 'Courier New', monospace",
  polarity: 'light',
  colors: {
    page: '#F4F4F4',
    surface: '#FFFFFF',
    surfaceAlt: '#E8EBEE',
    inset: '#DDE3E8',
    textPrimary: '#161616',
    textSecondary: '#4C4C4C',
    textInverse: '#FFFFFF',
    accentPrimary: '#0F62FE', // IBM blue
    accentSecondary: '#393939', // carbon gray
    accentHighlight: '#0043CE', // deep IBM blue
    border: '#8D8D8D',
  },
  cardRadius: 0,
  controlRadius: 0,
  borderWidth: 2,
  borderStyle: 'solid',
  shadow: 'none',
  weight: '600',
  tracking: '0.01em',
  transform: 'none',
  texture: { kind: 'stripes', opacity: 0.06, color: '#161616', scale: '16px' },
  image: {
    cssFilter: 'grayscale(1) contrast(1.08) brightness(0.98)',
    mixBlendMode: 'multiply',
    overlay: 'stripes',
    overlayOpacity: 0.08,
    overlays: true,
  },
  icon: {
    stroke: 2,
    cap: 'square',
    join: 'miter',
    frame: 'square',
    fillAccent: false,
    glow: 'none',
  },
  ornament: ornamentById('ibm-eight-bar'),
  vibe: 'IBM corporate design program: black-and-white discipline, IBM blue accents, striped 8-bar rhythm, and rational modernist trust.',
  extraDo: [
    'Use strong horizontal rules and modular spacing to echo IBM’s systematic identity.',
    'Keep color sparse; blue should signal action and information, not decoration.',
  ],
  extraDont: [
    'Do not use playful rounded corners, gradients, or expressive illustration as primary UI language.',
    'Do not dilute the system with many accent colors; restraint is the brand.',
  ],
});
