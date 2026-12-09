import { corners, definePreset } from '@/styles/presets/_factory';
import { ornamentById } from '@/styles/presets/ornaments';
import type { AiDirectives } from '@/types/theme';

const ai: AiDirectives = {
  vibe: 'Risograph Zine - Imperfect soy-ink drum printing on warm uncoated tooth paper featuring fluorescent pink, teal, halftone dot dithering, and playful 3px misregistration. Treat Fluorescent Pink #FF48B0 as the governing material and Teal Drum #00A99D as the energy source.',
  layoutRules: [
    'Anchor the composition with 2px solid #1E1C21 // Dual offset pink/teal shadow // Halftone dots.',
    'Use Teal Drum #00A99D only where the interface changes state.',
    'Let Halftone Grain carry structure, never decoration.',
    'At 1024px collapse to two columns; at 640px stack to one column with 44px controls.',
  ],
  doRules: [
    'Commit to Fluorescent Pink #FF48B0 and Teal Drum #00A99D as the full palette logic.',
    'Repeat 3px Ink Misregistration as a recognizable wayfinding signature.',
    'Offset a second soy-ink layer by 1px for spot-ink misregistration.',
    'Keep borders and radii exactly as authored: 2px solid #1E1C21 // Dual offset pink/teal shadow // Halftone dots.',
    'Use tabular numerics for all telemetry, indices and timestamps.',
  ],
  dontRules: [
    'Do not import generic SaaS gloss, blur or default indigo gradients.',
    'Do not round every corner; the four-corner radii are part of the identity.',
    'Do not use Teal Drum #00A99D for body text or large background fills.',
    'Do not exceed the authored border weight or shadow depth.',
  ],
  iconography: 'Stroke 2.5px with round caps and round joins; offset framing, accent-filled.',
};

export const risograph = definePreset({
  id: 'risograph',
  number: '10',
  name: '10. Risograph & Indie Zine',
  era: '1986-Present',
  kicker: 'SOY INK // DRUM 01 + 02',
  headline: 'Risograph Zine',
  subline:
    'Imperfect soy-ink drum printing on warm uncoated tooth paper featuring fluorescent pink, teal, halftone dot dithering, and playful 3px misregistration.',
  motifs: [
    'Fluorescent Pink #FF48B0',
    'Teal Drum #00A99D',
    'Halftone Grain',
    '3px Ink Misregistration',
  ],
  editorial: {
    kicker: 'SMALL-PRESS ART PUBLISHING',
    title: 'Celebrating Mechanical Imperfection',
    excerpt:
      'Each color pass runs through a separate master stencil drum, producing tactile ink overprints and slight registration shifts impossible in offset.',
  },
  fontsLabel: 'Syne + Courier Prime',
  rulesLabel: '2px solid #1E1C21 // Dual offset pink/teal shadow // Halftone dots',
  iconStyle: {
    stroke: 2.5,
    cap: 'round',
    join: 'round',
    frame: 'offset',
    fillAccent: true,
    glow: 'none',
  },
  polarity: 'light',
  ornament: ornamentById('riso-reg-marks'),
  tokens: {
    colors: {
      page: '#F6F3EB',
      surface: '#FFFDF8',
      surfaceAlt: '#EDE7D9',
      inset: '#1E1C21',
      textPrimary: '#1E1C21',
      textSecondary: '#4E4A54',
      textInverse: '#FFB511',
      accentPrimary: '#FF48B0',
      accentSecondary: '#00A99D',
      accentHighlight: '#00A99D',
      border: '#1E1C21',
    },
    geometry: {
      card: {
        radius: corners('4px', '4px', '4px', '4px'),
        shadow: '5px 5px 0 #00A99D',
        borderWidth: '2px',
        borderStyle: 'solid',
      },
      buttonPrimary: {
        radius: corners('4px', '4px', '4px', '4px'),
        shadow: '3px 3px 0 #00A99D',
        borderWidth: '2px',
        borderStyle: 'solid',
      },
      buttonSecondary: {
        radius: corners('4px', '4px', '4px', '4px'),
        shadow: '3px 3px 0 #00A99D',
        borderWidth: '2px',
        borderStyle: 'solid',
      },
      badge: {
        radius: corners('2px', '2px', '2px', '2px'),
        shadow: 'none',
        borderWidth: '2px',
        borderStyle: 'solid',
      },
      input: {
        radius: corners('2px', '2px', '2px', '2px'),
        shadow: 'none',
        borderWidth: '2px',
        borderStyle: 'solid',
      },
    },
    typography: {
      display: "'Syne', sans-serif",
      body: "'Courier Prime', monospace",
      mono: "'Courier Prime', monospace",
      headlineTransform: 'uppercase',
      headlineTracking: '-0.02em',
      headlineWeight: '800',
      transitionSpeed: '180ms',
    },
    texture: {
      kind: 'halftone',
      opacity: 0.22,
      color: '#FF48B0',
      scale: '5px',
    },
  },
  imageTreatment: {
    cssFilter: 'sepia(0.2) saturate(0.8) contrast(1.08)',
    mixBlendMode: 'multiply',
    overlay: 'halftone',
    overlayOpacity: 0.28,
    overlays: true,
  },
  aiDirectives: ai,
});
