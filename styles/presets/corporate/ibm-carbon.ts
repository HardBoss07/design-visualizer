import { defineKitPreset } from '@/styles/presets/_kit';
import { NO_ORNAMENT } from '@/types/theme';

export const ibmCarbon = defineKitPreset({
  id: 'ibm-carbon',
  number: '136',
  name: '136. IBM Carbon Design System',
  era: '2017',
  kicker: 'CARBON // IBM DESIGN LANGUAGE',
  headline: 'IBM Carbon',
  subline:
    'Swiss-grid rigor for cloud software: IBM Plex, sharp containers, and tokenized gray layers. Analytical, modular, and developer-precise.',
  motifs: ['Carbon Gray 10', 'IBM Plex', '0px Container', 'Data Table'],
  editorial: {
    kicker: 'OPEN-SOURCE ENTERPRISE SYSTEM',
    title: 'Precision at Scale',
    excerpt:
      'Carbon translates IBM’s Swiss modernist heritage into an open-source product system. Structured grids, Plex typography, and disciplined gray layering make complex cloud workflows feel rigorous and dependable.',
  },
  fontsLabel: 'IBM Plex Sans + IBM Plex Sans + IBM Plex Mono',
  rulesLabel: '1px layer rule // 0px radius // structured data panels',
  display: "'IBM Plex Sans', 'Helvetica Neue', Arial, sans-serif",
  body: "'IBM Plex Sans', 'Helvetica Neue', Arial, sans-serif",
  mono: "'IBM Plex Mono', 'Courier New', monospace",
  polarity: 'light',
  colors: {
    page: '#F4F4F4', // gray 10
    surface: '#FFFFFF',
    surfaceAlt: '#E8E8E8', // gray 20
    inset: '#DCDCDC',
    textPrimary: '#161616', // gray 100
    textSecondary: '#525252', // gray 70
    textInverse: '#FFFFFF',
    accentPrimary: '#0F62FE', // blue 60
    accentSecondary: '#393939', // gray 80
    accentHighlight: '#0043CE', // blue 80
    border: '#8D8D8D', // gray 50
  },
  cardRadius: 0,
  controlRadius: 0,
  borderWidth: 1,
  borderStyle: 'solid',
  shadow: 'none',
  weight: '400',
  tracking: '0',
  transform: 'none',
  texture: { kind: 'grid', opacity: 0.04, color: '#8D8D8D', scale: '16px' },
  image: {
    cssFilter: 'grayscale(0.2) contrast(1.02)',
    mixBlendMode: 'normal',
    overlay: 'grid',
    overlayOpacity: 0.04,
    overlays: true,
  },
  icon: {
    stroke: 1.5,
    cap: 'square',
    join: 'miter',
    frame: 'square',
    fillAccent: false,
    glow: 'none',
  },
  ornament: NO_ORNAMENT,
  vibe: 'IBM Carbon: Plex typography, gray-10 layers, sharp 0px containers, and Swiss-grid analytical clarity for cloud enterprise software.',
  extraDo: [
    'Use layered gray surfaces and sharp rectangular containers to express structure and modularity.',
    'Keep type and spacing systematic; blue should be reserved for primary actions and links.',
  ],
  extraDont: [
    'Do not round corners into soft consumer pills or add decorative shadows.',
    'Do not use expressive display typography; Plex and grid discipline carry the voice.',
  ],
});
