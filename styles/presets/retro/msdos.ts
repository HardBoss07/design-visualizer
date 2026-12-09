import { corners, definePreset } from '@/styles/presets/_factory';
import { ornamentById } from '@/styles/presets/ornaments';
import type { AiDirectives } from '@/types/theme';

const ai: AiDirectives = {
  vibe: 'CMOS SETUP UTILITY - Classic silver-gray and royal blue ROM BIOS configuration screen with bright yellow active highlights, red warnings, and double-line ASCII boxes. Treat ROM BIOS Silver & Blue as the governing material and Yellow Active Highlights as the energy source.',
  layoutRules: [
    'Anchor the composition with 4px double #0000AA // Radius: 0px // Hard black BIOS shadow.',
    'Use Yellow Active Highlights only where the interface changes state.',
    'Let Double-Line ASCII Boxes carry structure, never decoration.',
    'At 1024px collapse to two columns; at 640px stack to one column with 44px controls.',
  ],
  doRules: [
    'Commit to ROM BIOS Silver & Blue and Yellow Active Highlights as the full palette logic.',
    'Repeat IRQ / DMA Port Tables as a recognizable wayfinding signature.',
    'Keep borders and radii exactly as authored: 4px double #0000AA // Radius: 0px // Hard black BIOS shadow.',
    'Use tabular numerics for all telemetry, indices and timestamps.',
  ],
  dontRules: [
    'Do not import generic SaaS gloss, blur or default indigo gradients.',
    'Do not round every corner; the four-corner radii are part of the identity.',
    'Do not use Yellow Active Highlights for body text or large background fills.',
    'Do not exceed the authored border weight or shadow depth.',
  ],
  iconography: 'Stroke 2px with square caps and miter joins; square framing, accent-filled.',
};

export const msdos = definePreset({
  id: 'msdos',
  number: '35',
  name: '35. MS-DOS BIOS Setup Utility',
  era: '1987-1999',
  kicker: 'AWARD MODULAR BIOS v4.51PG',
  headline: 'CMOS SETUP UTILITY',
  subline:
    'Classic silver-gray and royal blue ROM BIOS configuration screen with bright yellow active highlights, red warnings, and double-line ASCII boxes.',
  motifs: [
    'ROM BIOS Silver & Blue',
    'Yellow Active Highlights',
    'Double-Line ASCII Boxes',
    'IRQ / DMA Port Tables',
  ],
  editorial: {
    kicker: 'PHOENIX & AWARD BIOS',
    title: 'Pre-Boot Hardware Configuration',
    excerpt:
      'Stored inside a tiny motherboard EEPROM chip, the BIOS setup utility relies on pure VGA text-mode colors and double-line box characters.',
  },
  fontsLabel: 'IBM Plex Mono (Strict VGA Text)',
  rulesLabel: '4px double #0000AA // Radius: 0px // Hard black BIOS shadow',
  iconStyle: {
    stroke: 2,
    cap: 'square',
    join: 'miter',
    frame: 'square',
    fillAccent: true,
    glow: 'none',
  },
  polarity: 'dark',
  ornament: ornamentById('msdos-menubar'),
  tokens: {
    colors: {
      page: '#0000AA',
      surface: '#AAAAAA',
      surfaceAlt: '#CCCCCC',
      inset: '#0000AA',
      textPrimary: '#000000',
      textSecondary: '#AA0000',
      textInverse: '#FFFF55',
      accentPrimary: '#AA0000',
      accentSecondary: '#0000AA',
      accentHighlight: '#FFFF55',
      border: '#FFFFFF',
    },
    geometry: {
      card: {
        radius: corners('0px', '0px', '0px', '0px'),
        shadow: '8px 8px 0 #000000',
        borderWidth: '3px',
        borderStyle: 'double',
      },
      buttonPrimary: {
        radius: corners('0px', '0px', '0px', '0px'),
        shadow: '3px 3px 0 #000000',
        borderWidth: '3px',
        borderStyle: 'double',
      },
      buttonSecondary: {
        radius: corners('0px', '0px', '0px', '0px'),
        shadow: '3px 3px 0 #000000',
        borderWidth: '3px',
        borderStyle: 'double',
      },
      badge: {
        radius: corners('0px', '0px', '0px', '0px'),
        shadow: 'none',
        borderWidth: '3px',
        borderStyle: 'double',
      },
      input: {
        radius: corners('0px', '0px', '0px', '0px'),
        shadow: 'none',
        borderWidth: '3px',
        borderStyle: 'double',
      },
    },
    typography: {
      display: "'IBM Plex Mono', monospace",
      body: "'IBM Plex Mono', monospace",
      mono: "'IBM Plex Mono', monospace",
      headlineTransform: 'uppercase',
      headlineTracking: '0.02em',
      headlineWeight: '700',
      transitionSpeed: '0ms',
    },
    texture: {
      kind: 'scanlines',
      opacity: 0.12,
      color: '#FFFFFF',
      scale: '4px',
    },
  },
  imageTreatment: {
    cssFilter: 'grayscale(1) contrast(1.55)',
    mixBlendMode: 'normal',
    overlay: 'checker',
    overlayOpacity: 0.22,
    overlays: true,
  },
  aiDirectives: ai,
});
