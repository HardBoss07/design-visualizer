import { corners, definePreset } from '@/styles/presets/_factory';
import type { AiDirectives } from '@/types/theme';

const ai: AiDirectives = {
  vibe: 'Cassette Futurism - Beige ABS plastic consoles, recessed toggle switches, chunky segmented displays, and amber CRT phosphor telemetry built for deep-space orbital transit. Treat Beige Formica Plastic as the governing material and Amber CRT Phosphor as the energy source.',
  layoutRules: [
    'Anchor the composition with 2px solid #3B362E // Radius: 6px // Hard block shadow.',
    'Use Amber CRT Phosphor only where the interface changes state.',
    'Let Recessed Switches carry structure, never decoration.',
    'At 1024px collapse to two columns; at 640px stack to one column with 44px controls.',
  ],
  doRules: [
    'Commit to Beige Formica Plastic and Amber CRT Phosphor as the full palette logic.',
    'Repeat Warning Stripes as a recognizable wayfinding signature.',
    'Keep borders and radii exactly as authored: 2px solid #3B362E // Radius: 6px // Hard block shadow.',
    'Use tabular numerics for all telemetry, indices and timestamps.',
  ],
  dontRules: [
    'Do not import generic SaaS gloss, blur or default indigo gradients.',
    'Do not round every corner; the four-corner radii are part of the identity.',
    'Do not use Amber CRT Phosphor for body text or large background fills.',
    'Do not exceed the authored border weight or shadow depth.',
  ],
  iconography:
    'Stroke 2.25px with square caps and miter joins; bevel framing, rgba(255,176,0,0.45) glow, accent-filled.',
};

export const cassette = definePreset({
  id: 'cassette',
  number: '01',
  name: '1. Cassette Futurism (Formicapunk)',
  era: '1970s-1982',
  kicker: 'NOSTROMO // DECK-04',
  headline: 'Cassette Futurism',
  subline:
    'Beige ABS plastic consoles, recessed toggle switches, chunky segmented displays, and amber CRT phosphor telemetry built for deep-space orbital transit.',
  motifs: ['Beige Formica Plastic', 'Amber CRT Phosphor', 'Recessed Switches', 'Warning Stripes'],
  editorial: {
    kicker: 'APOLLO & ALIEN CONSOLES',
    title: 'Tactile Switches in Zero Gravity',
    excerpt:
      'Before touchscreens flattened cockpits into glass, sci-fi envisioned spaceflight as banks of clacking mechanical rockers and warm phosphor tubes.',
  },
  fontsLabel: 'Space Grotesk + IBM Plex Mono',
  rulesLabel: '2px solid #3B362E // Radius: 6px // Hard block shadow',
  iconStyle: {
    stroke: 2.25,
    cap: 'square',
    join: 'miter',
    frame: 'bevel',
    fillAccent: true,
    glow: 'rgba(255,176,0,0.45)',
  },
  polarity: 'light',
  tokens: {
    colors: {
      page: '#E6DEC8',
      surface: '#F2ECE1',
      surfaceAlt: '#D9CFB8',
      inset: '#1A1814',
      textPrimary: '#1D1B18',
      textSecondary: '#524C42',
      textInverse: '#FFB000',
      accentPrimary: '#D9531E',
      accentSecondary: '#2B6E5C',
      accentHighlight: '#33FF66',
      border: '#3B362E',
    },
    geometry: {
      card: {
        radius: corners('8px', '8px', '8px', '8px'),
        shadow: '0 5px 0 #3B362E, 0 0 28px rgba(255,138,30,0.28)',
        borderWidth: '2px',
        borderStyle: 'solid',
      },
      buttonPrimary: {
        radius: corners('5px', '5px', '5px', '5px'),
        shadow: '0 3px 0 #3B362E',
        borderWidth: '2px',
        borderStyle: 'solid',
      },
      buttonSecondary: {
        radius: corners('5px', '5px', '5px', '5px'),
        shadow: '0 3px 0 #3B362E',
        borderWidth: '2px',
        borderStyle: 'solid',
      },
      badge: {
        radius: corners('3px', '3px', '3px', '3px'),
        shadow: 'none',
        borderWidth: '2px',
        borderStyle: 'solid',
      },
      input: {
        radius: corners('3px', '3px', '3px', '3px'),
        shadow: 'none',
        borderWidth: '2px',
        borderStyle: 'solid',
      },
    },
    typography: {
      display: "'Space Grotesk', sans-serif",
      body: "'IBM Plex Mono', monospace",
      mono: "'IBM Plex Mono', monospace",
      headlineTransform: 'uppercase',
      headlineTracking: '-0.02em',
      headlineWeight: '700',
      transitionSpeed: '200ms',
    },
    texture: {
      kind: 'dots',
      opacity: 0.18,
      color: '#3B362E',
      scale: '12px',
    },
  },
  imageTreatment: {
    cssFilter: 'saturate(1.1) contrast(1.05)',
    mixBlendMode: 'overlay',
    overlay: 'dots',
    overlayOpacity: 0.18,
    overlays: true,
  },
  aiDirectives: ai,
});
