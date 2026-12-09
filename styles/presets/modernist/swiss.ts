import { corners, definePreset } from '@/styles/presets/_factory';
import { ornamentById } from '@/styles/presets/ornaments';
import type { AiDirectives } from '@/types/theme';

const ai: AiDirectives = {
  vibe: 'SWISS GRID SYSTEM - Mathematical modular grid rules, objective flush-left grotesque typography, stark off-white and pitch black contrast, and Swiss signal red (#E32219). Treat Swiss Signal Red #E32219 as the governing material and Mathematical Grid Lines as the energy source.',
  layoutRules: [
    'Anchor the composition with 2px solid #111111 // Radius: 0px // Strict modular grid lines.',
    'Use Mathematical Grid Lines only where the interface changes state.',
    'Let Flush-Left Grotesque carry structure, never decoration.',
    'At 1024px collapse to two columns; at 640px stack to one column with 44px controls.',
  ],
  doRules: [
    'Commit to Swiss Signal Red #E32219 and Mathematical Grid Lines as the full palette logic.',
    'Repeat Dramatic Scale Contrast as a recognizable wayfinding signature.',
    'Keep borders and radii exactly as authored: 2px solid #111111 // Radius: 0px // Strict modular grid lines.',
    'Use tabular numerics for all telemetry, indices and timestamps.',
  ],
  dontRules: [
    'Do not import generic SaaS gloss, blur or default indigo gradients.',
    'Do not round every corner; the four-corner radii are part of the identity.',
    'Do not use Mathematical Grid Lines for body text or large background fills.',
    'Do not exceed the authored border weight or shadow depth.',
  ],
  iconography: 'Stroke 2.5px with butt caps and miter joins; square framing, accent-filled.',
};

export const swiss = definePreset({
  id: 'swiss',
  number: '15',
  name: '15. Swiss Typographic Poster (International Style)',
  era: '1950s-1960s',
  kicker: 'ZÜRICH // TONHALLE QUARTETT',
  headline: 'SWISS GRID SYSTEM',
  subline:
    'Mathematical modular grid rules, objective flush-left grotesque typography, stark off-white and pitch black contrast, and Swiss signal red (#E32219).',
  motifs: [
    'Swiss Signal Red #E32219',
    'Mathematical Grid Lines',
    'Flush-Left Grotesque',
    'Dramatic Scale Contrast',
  ],
  editorial: {
    kicker: 'MÜLLER-BROCKMANN & HOFMANN',
    title: 'Clarity, Order, and Objective Form',
    excerpt:
      'Emerging from Zürich and Basel in the 1950s, the International Typographic Style established modular grids as the backbone of modern design.',
  },
  fontsLabel: 'Inter (Helvetica Neo) + IBM Plex Mono',
  rulesLabel: '2px solid #111111 // Radius: 0px // Strict modular grid lines',
  iconStyle: {
    stroke: 2.5,
    cap: 'butt',
    join: 'miter',
    frame: 'square',
    fillAccent: true,
    glow: 'none',
  },
  polarity: 'light',
  tokens: {
    colors: {
      page: '#F5F5F2',
      surface: '#FFFFFF',
      surfaceAlt: '#ECECE8',
      inset: '#111111',
      textPrimary: '#111111',
      textSecondary: '#4A4A48',
      textInverse: '#FFFFFF',
      accentPrimary: '#E32219',
      accentSecondary: '#111111',
      accentHighlight: '#E32219',
      border: '#111111',
    },
    geometry: {
      card: {
        radius: corners('0px', '0px', '0px', '0px'),
        shadow: 'none',
        borderWidth: '2px',
        borderStyle: 'solid',
      },
      buttonPrimary: {
        radius: corners('0px', '0px', '0px', '0px'),
        shadow: 'none',
        borderWidth: '2px',
        borderStyle: 'solid',
      },
      buttonSecondary: {
        radius: corners('0px', '0px', '0px', '0px'),
        shadow: 'none',
        borderWidth: '2px',
        borderStyle: 'solid',
      },
      badge: {
        radius: corners('0px', '0px', '0px', '0px'),
        shadow: 'none',
        borderWidth: '2px',
        borderStyle: 'solid',
      },
      input: {
        radius: corners('0px', '0px', '0px', '0px'),
        shadow: 'none',
        borderWidth: '2px',
        borderStyle: 'solid',
      },
    },
    typography: {
      display: "'Inter', sans-serif",
      body: "'Inter', sans-serif",
      mono: "'IBM Plex Mono', monospace",
      headlineTransform: 'uppercase',
      headlineTracking: '-0.04em',
      headlineWeight: '900',
      transitionSpeed: '150ms',
    },
    texture: {
      kind: 'grid',
      opacity: 0.14,
      color: '#999997',
      scale: '64px',
    },
  },
  imageTreatment: {
    cssFilter: 'grayscale(1) contrast(1.18)',
    mixBlendMode: 'normal',
    overlay: 'halftone',
    overlayOpacity: 0.14,
    overlays: true,
  },
  ornament: ornamentById('swiss-grid-cross'),
  aiDirectives: ai,
});
