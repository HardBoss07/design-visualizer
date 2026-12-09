import { corners, definePreset } from '@/styles/presets/_factory';
import { ornamentById } from '@/styles/presets/ornaments';
import type { AiDirectives } from '@/types/theme';

const ai: AiDirectives = {
  vibe: 'Slate & Pastel Chalk - Dusty matte slate-green blackboard surface, hand-drawn dashed chalk borders, powdery off-white calcium typography, and pastel yellow/pink chalk highlights. Treat Dusty Slate Green #1E3329 as the governing material and Powdery Calcium White as the energy source.',
  layoutRules: [
    'Anchor the composition with 2px dashed rgba(245,245,240,0.75) // Radius: 6px // Chalk dust grain.',
    'Use Powdery Calcium White only where the interface changes state.',
    'Let Dashed Chalk Borders carry structure, never decoration.',
    'At 1024px collapse to two columns; at 640px stack to one column with 44px controls.',
  ],
  doRules: [
    'Commit to Dusty Slate Green #1E3329 and Powdery Calcium White as the full palette logic.',
    'Repeat Pastel Yellow & Pink Chalk as a recognizable wayfinding signature.',
    'Keep borders and radii exactly as authored: 2px dashed rgba(245,245,240,0.75) // Radius: 6px // Chalk dust grain.',
    'Use tabular numerics for all telemetry, indices and timestamps.',
  ],
  dontRules: [
    'Do not import generic SaaS gloss, blur or default indigo gradients.',
    'Do not round every corner; the four-corner radii are part of the identity.',
    'Do not use Powdery Calcium White for body text or large background fills.',
    'Do not exceed the authored border weight or shadow depth.',
  ],
  iconography: 'Stroke 2px with round caps and round joins; square framing.',
};

export const chalkboard = definePreset({
  id: 'chalkboard',
  number: '50',
  name: '50. Chalkboard & Classroom Slate',
  era: '1801-Present',
  kicker: 'LECTURE HALL IV // CHALK & SLATE',
  headline: 'Slate & Pastel Chalk',
  subline:
    'Dusty matte slate-green blackboard surface, hand-drawn dashed chalk borders, powdery off-white calcium typography, and pastel yellow/pink chalk highlights.',
  motifs: [
    'Dusty Slate Green #1E3329',
    'Powdery Calcium White',
    'Dashed Chalk Borders',
    'Pastel Yellow & Pink Chalk',
  ],
  editorial: {
    kicker: 'MATHEMATICS & LECTURE HALLS',
    title: 'Ephemeral Diagrams in Calcium Carbonate',
    excerpt:
      'Before whiteboards and projectors, slate blackboards invited spontaneous proofs, hand-sketched vectors, and dusty eraser smudges.',
  },
  fontsLabel: 'Permanent Marker + Courier Prime',
  rulesLabel: '2px dashed rgba(245,245,240,0.75) // Radius: 6px // Chalk dust grain',
  iconStyle: {
    stroke: 2,
    cap: 'round',
    join: 'round',
    frame: 'square',
    fillAccent: false,
    glow: 'none',
  },
  polarity: 'dark',
  tokens: {
    colors: {
      page: '#192B22',
      surface: '#21382D',
      surfaceAlt: '#2A4739',
      inset: '#111E17',
      textPrimary: '#F5F5F0',
      textSecondary: '#FDE047',
      textInverse: '#192B22',
      accentPrimary: '#FDE047',
      accentSecondary: '#F9A8D4',
      accentHighlight: '#7DD3FC',
      border: 'rgba(245, 245, 240, 0.72)',
    },
    geometry: {
      card: {
        radius: corners('8px', '8px', '8px', '8px'),
        shadow: '0 6px 16px rgba(0, 0, 0, 0.3)',
        borderWidth: '2px',
        borderStyle: 'dashed',
      },
      buttonPrimary: {
        radius: corners('6px', '6px', '6px', '6px'),
        shadow: 'none',
        borderWidth: '2px',
        borderStyle: 'dashed',
      },
      buttonSecondary: {
        radius: corners('6px', '6px', '6px', '6px'),
        shadow: 'none',
        borderWidth: '2px',
        borderStyle: 'dashed',
      },
      badge: {
        radius: corners('4px', '4px', '4px', '4px'),
        shadow: 'none',
        borderWidth: '2px',
        borderStyle: 'dashed',
      },
      input: {
        radius: corners('4px', '4px', '4px', '4px'),
        shadow: 'none',
        borderWidth: '2px',
        borderStyle: 'dashed',
      },
    },
    typography: {
      display: "'Permanent Marker', cursive",
      body: "'Courier Prime', monospace",
      mono: "'Courier Prime', monospace",
      headlineTransform: 'none',
      headlineTracking: '0.02em',
      headlineWeight: '400',
      transitionSpeed: '180ms',
    },
    texture: {
      kind: 'stipple',
      opacity: 0.14,
      color: '#EAE6DF',
      scale: '4px',
    },
  },
  imageTreatment: {
    cssFilter: 'grayscale(1) contrast(1.15) brightness(0.95)',
    mixBlendMode: 'screen',
    overlay: 'paper',
    overlayOpacity: 0.18,
    overlays: true,
  },
  ornament: ornamentById('chalk-eraser-ledge'),
  aiDirectives: ai,
});
