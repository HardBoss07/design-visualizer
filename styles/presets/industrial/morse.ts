import { corners, definePreset } from '@/styles/presets/_factory';
import { ornamentById } from '@/styles/presets/ornaments';
import type { AiDirectives } from '@/types/theme';

const ai: AiDirectives = {
  vibe: 'TELEGRAPH TICKER - Perforated yellow oiled-paper telegraph tape, dotted sprocket holes, brass telegraph key accents, and bold Western Union uppercase telegram type. Treat Oiled Yellow Paper Tape as the governing material and Sprocket Feed Perforations as the energy source.',
  layoutRules: [
    'Anchor the composition with 3px dotted #78350F // Radius: 4px // Perforated paper tape.',
    'Use Sprocket Feed Perforations only where the interface changes state.',
    'Let Dot-Dash Dotted Rules carry structure, never decoration.',
    'At 1024px collapse to two columns; at 640px stack to one column with 44px controls.',
  ],
  doRules: [
    'Commit to Oiled Yellow Paper Tape and Sprocket Feed Perforations as the full palette logic.',
    'Repeat Western Union Brass as a recognizable wayfinding signature.',
    'Keep borders and radii exactly as authored: 3px dotted #78350F // Radius: 4px // Perforated paper tape.',
    'Use tabular numerics for all telemetry, indices and timestamps.',
  ],
  dontRules: [
    'Do not import generic SaaS gloss, blur or default indigo gradients.',
    'Do not round every corner; the four-corner radii are part of the identity.',
    'Do not use Sprocket Feed Perforations for body text or large background fills.',
    'Do not exceed the authored border weight or shadow depth.',
  ],
  iconography: 'Stroke 2px with round caps and round joins; square framing, accent-filled.',
};

export const morse = definePreset({
  id: 'morse',
  number: '53',
  name: '53. Morse Code & Telegraph Ticker Tape',
  era: '1844-1950s',
  kicker: '−·−· −−·− // WESTERN UNION',
  headline: 'TELEGRAPH TICKER',
  subline:
    'Perforated yellow oiled-paper telegraph tape, dotted sprocket holes, brass telegraph key accents, and bold Western Union uppercase telegram type.',
  motifs: [
    'Oiled Yellow Paper Tape',
    'Sprocket Feed Perforations',
    'Dot-Dash Dotted Rules',
    'Western Union Brass',
  ],
  editorial: {
    kicker: 'SAMUEL MORSE // 1844',
    title: 'Binary Pulses Across Copper Wire',
    excerpt:
      'Five-hole Baudot and Morse ticker tapes punched electrical impulses into narrow yellow paper strips that clattered out news across continents.',
  },
  fontsLabel: 'Courier Prime + Oswald',
  rulesLabel: '3px dotted #78350F // Radius: 4px // Perforated paper tape',
  iconStyle: {
    stroke: 2,
    cap: 'round',
    join: 'round',
    frame: 'square',
    fillAccent: true,
    glow: 'none',
  },
  polarity: 'light',
  tokens: {
    colors: {
      page: '#FDE68A',
      surface: '#FEF3C7',
      surfaceAlt: '#FCD34D',
      inset: '#451A03',
      textPrimary: '#451A03',
      textSecondary: '#92400E',
      textInverse: '#FDE68A',
      accentPrimary: '#92400E',
      accentSecondary: '#B45309',
      accentHighlight: '#D97706',
      border: '#78350F',
    },
    geometry: {
      card: {
        radius: corners('6px', '6px', '6px', '6px'),
        shadow: '0 4px 0 #92400E',
        borderWidth: '3px',
        borderStyle: 'dotted',
      },
      buttonPrimary: {
        radius: corners('4px', '4px', '4px', '4px'),
        shadow: '0 2px 0 #78350F',
        borderWidth: '3px',
        borderStyle: 'dotted',
      },
      buttonSecondary: {
        radius: corners('4px', '4px', '4px', '4px'),
        shadow: '0 2px 0 #78350F',
        borderWidth: '3px',
        borderStyle: 'dotted',
      },
      badge: {
        radius: corners('2px', '2px', '2px', '2px'),
        shadow: 'none',
        borderWidth: '3px',
        borderStyle: 'dotted',
      },
      input: {
        radius: corners('2px', '2px', '2px', '2px'),
        shadow: 'none',
        borderWidth: '3px',
        borderStyle: 'dotted',
      },
    },
    typography: {
      display: "'Courier Prime', monospace",
      body: "'Courier Prime', monospace",
      mono: "'Courier Prime', monospace",
      headlineTransform: 'uppercase',
      headlineTracking: '0.06em',
      headlineWeight: '700',
      transitionSpeed: '160ms',
    },
    texture: {
      kind: 'stipple',
      opacity: 0.18,
      color: '#92400E',
      scale: '18px',
    },
  },
  imageTreatment: {
    cssFilter: 'sepia(0.2) saturate(0.8) contrast(1.08)',
    mixBlendMode: 'multiply',
    overlay: 'halftone',
    overlayOpacity: 0.28,
    overlays: true,
  },
  ornament: ornamentById('morse-tape'),
  aiDirectives: ai,
});
