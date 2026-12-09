import { corners, definePreset } from '@/styles/presets/_factory';
import { ornamentById } from '@/styles/presets/ornaments';
import type { AiDirectives } from '@/types/theme';

const ai: AiDirectives = {
  vibe: 'Web 1.0 CyberZone - Tiled deep-space starfield background, classic #C0C0C0 beveled 3D outset table borders, Times New Roman serif, and #0000EE unvisited hyperlink blue! Treat Tiled Starfield BG as the governing material and #C0C0C0 Beveled Outset as the energy source.',
  layoutRules: [
    'Anchor the composition with 3px outset #FFFFFF/#808080 // Radius: 0px // Classic Win95 bevels.',
    'Use #C0C0C0 Beveled Outset only where the interface changes state.',
    'Let Times New Roman Serif carry structure, never decoration.',
    'At 1024px collapse to two columns; at 640px stack to one column with 44px controls.',
  ],
  doRules: [
    'Commit to Tiled Starfield BG and #C0C0C0 Beveled Outset as the full palette logic.',
    'Repeat #0000EE Hyperlink Blue as a recognizable wayfinding signature.',
    'Keep borders and radii exactly as authored: 3px outset #FFFFFF/#808080 // Radius: 0px // Classic Win95 bevels.',
    'Use tabular numerics for all telemetry, indices and timestamps.',
  ],
  dontRules: [
    'Do not import generic SaaS gloss, blur or default indigo gradients.',
    'Do not round every corner; the four-corner radii are part of the identity.',
    'Do not use #C0C0C0 Beveled Outset for body text or large background fills.',
    'Do not exceed the authored border weight or shadow depth.',
  ],
  iconography: 'Stroke 2px with square caps and miter joins; square framing, accent-filled.',
};

export const geocities = definePreset({
  id: 'geocities',
  number: '25',
  name: '25. Early Web / Geocities Brutalism (Web 1.0)',
  era: '1994-1999',
  kicker: '★ WELCOME TO MY HOMEPAGE ★ [HIT COUNTER: 004819]',
  headline: 'Web 1.0 CyberZone',
  subline:
    'Tiled deep-space starfield background, classic #C0C0C0 beveled 3D outset table borders, Times New Roman serif, and #0000EE unvisited hyperlink blue!',
  motifs: [
    'Tiled Starfield BG',
    '#C0C0C0 Beveled Outset',
    'Times New Roman Serif',
    '#0000EE Hyperlink Blue',
  ],
  editorial: {
    kicker: 'UNDER CONSTRUCTION // NETSCAPE 3.0',
    title: 'Hand-Coded HTML & Webrings',
    excerpt:
      'Before algorithmic feeds homogenized the internet, personal homepages celebrated raw HTML tables, MIDI loops, and proudly displayed visitor counters.',
  },
  fontsLabel: 'Times New Roman + Courier Prime',
  rulesLabel: '3px outset #FFFFFF/#808080 // Radius: 0px // Classic Win95 bevels',
  iconStyle: {
    stroke: 2,
    cap: 'square',
    join: 'miter',
    frame: 'square',
    fillAccent: true,
    glow: 'none',
  },
  polarity: 'dark',
  tokens: {
    colors: {
      page: '#000033',
      surface: '#C0C0C0',
      surfaceAlt: '#DFDFDF',
      inset: '#000000',
      textPrimary: '#000000',
      textSecondary: '#0000EE',
      textInverse: '#00FF00',
      accentPrimary: '#0000EE',
      accentSecondary: '#FF00FF',
      accentHighlight: '#FFFF00',
      border: '#808080',
    },
    geometry: {
      card: {
        radius: corners('0px', '0px', '0px', '0px'),
        shadow: '4px 4px 0 #000000',
        borderWidth: '3px',
        borderStyle: 'outset',
      },
      buttonPrimary: {
        radius: corners('0px', '0px', '0px', '0px'),
        shadow: 'none',
        borderWidth: '3px',
        borderStyle: 'outset',
      },
      buttonSecondary: {
        radius: corners('0px', '0px', '0px', '0px'),
        shadow: 'none',
        borderWidth: '3px',
        borderStyle: 'outset',
      },
      badge: {
        radius: corners('0px', '0px', '0px', '0px'),
        shadow: 'none',
        borderWidth: '3px',
        borderStyle: 'outset',
      },
      input: {
        radius: corners('0px', '0px', '0px', '0px'),
        shadow: 'none',
        borderWidth: '3px',
        borderStyle: 'outset',
      },
    },
    typography: {
      display: "'Times New Roman', 'Tinos', Times, serif",
      body: "'Times New Roman', 'Tinos', Times, serif",
      mono: "'Courier Prime', monospace",
      headlineTransform: 'none',
      headlineTracking: '0em',
      headlineWeight: '700',
      transitionSpeed: '0ms',
    },
    texture: {
      kind: 'starfield',
      opacity: 0.35,
      color: '#FFF4A3',
      scale: '48px',
    },
  },
  imageTreatment: {
    cssFilter: 'saturate(1.2) contrast(1.1)',
    mixBlendMode: 'hard-light',
    overlay: 'halftone',
    overlayOpacity: 0.26,
    overlays: true,
  },
  ornament: ornamentById('geocities-counter'),
  aiDirectives: ai,
});
