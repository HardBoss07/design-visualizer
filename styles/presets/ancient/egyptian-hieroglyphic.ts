import { defineKitPreset } from '@/styles/presets/_kit';
import { ornamentById } from '@/styles/presets/ornaments';

export const egyptianHieroglyphic = defineKitPreset({
  id: 'egyptian-hieroglyphic',
  number: '102',
  name: '102. Egyptian Hieroglyphic Register System',
  era: 'c. 3000 BCE - 300 CE',
  kicker: 'REGISTER II // PER ANKH',
  headline: 'Hieroglyphic Register',
  subline:
    'Papyrus fields, lapis and ochre pigments, and modular registers where scale declares rank. A cosmic grid for names, gods, and kings.',
  motifs: ['Papyrus Field', 'Lapis Cartouche', 'Ochre Register Line', 'Hieratic Scale'],
  editorial: {
    kicker: 'TEMPLE ARCHIVE',
    title: 'Order of the Gods',
    excerpt:
      'Hieroglyphic composition locks figures into horizontal registers and cartouches. Size is hierarchy, alignment is law, and color carries sacred meaning.',
  },
  fontsLabel: 'Cinzel + Source Serif 4 + IBM Plex Mono',
  rulesLabel: '2px register rule // 2px radius // cartouche-framed panels',
  display: "'Cinzel', 'Times New Roman', serif",
  body: "'Source Serif 4', Georgia, serif",
  mono: "'IBM Plex Mono', monospace",
  polarity: 'light',
  colors: {
    page: '#F2E6C9',
    surface: '#FBF3DD',
    surfaceAlt: '#E8D8AE',
    inset: '#E1CFA0',
    textPrimary: '#1F2A2E',
    textSecondary: '#4A4A3A',
    textInverse: '#FBF3DD',
    accentPrimary: '#1F5C8F', // lapis
    accentSecondary: '#B56A1A', // ochre
    accentHighlight: '#2E7D5B', // malachite
    border: '#8A6A2F',
  },
  cardRadius: 0,
  controlRadius: 2,
  borderWidth: 2,
  borderStyle: 'solid',
  shadow: '0 1px 0 rgba(138,106,47,0.25)',
  weight: '700',
  tracking: '0.06em',
  transform: 'uppercase',
  texture: { kind: 'stripes', opacity: 0.1, color: '#8A6A2F', scale: '22px' },
  image: {
    cssFilter: 'sepia(0.28) saturate(0.85) contrast(1.06) brightness(0.98)',
    mixBlendMode: 'multiply',
    overlay: 'paper',
    overlayOpacity: 0.16,
    overlays: true,
  },
  icon: {
    stroke: 1.75,
    cap: 'square',
    join: 'miter',
    frame: 'offset',
    fillAccent: false,
    glow: 'none',
  },
  ornament: ornamentById('cartouche-scarab'),
  vibe: 'Egyptian hieroglyphic registers: papyrus ground, lapis and ochre pigments, cartouche-like framing, and strict horizontal bands of ranked meaning.',
  extraDo: [
    'Use horizontal register dividers and framed panels to suggest cartouches and bands.',
    'Reserve lapis for primary actions and ochre for secondary emphasis or warnings.',
  ],
  extraDont: [
    'Do not use chaotic collage layouts; alignment and hierarchy must feel ceremonial.',
    'Do not introduce photorealistic textures or glossy gradients over papyrus surfaces.',
  ],
});
