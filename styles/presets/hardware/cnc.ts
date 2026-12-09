import { corners, definePreset } from '@/styles/presets/_factory';
import { ornamentById } from '@/styles/presets/ornaments';
import type { AiDirectives } from '@/types/theme';

const ai: AiDirectives = {
  vibe: 'CNC Mill Controller - Ruggedized dark gunmetal shop-floor pendant, high-visibility industrial hazard yellow, Digital Readout (DRO) coordinates, and tactile membrane keys. Treat Gunmetal Steel #1E2022 as the governing material and Industrial Safety Yellow as the energy source.',
  layoutRules: [
    'Anchor the composition with 2px solid #FACC15 // Radius: 4px // Diagonal hazard stripe.',
    'Use Industrial Safety Yellow only where the interface changes state.',
    'Let DRO Axis Coordinates carry structure, never decoration.',
    'At 1024px collapse to two columns; at 640px stack to one column with 44px controls.',
  ],
  doRules: [
    'Commit to Gunmetal Steel #1E2022 and Industrial Safety Yellow as the full palette logic.',
    'Repeat Hazard Chevron Strip as a recognizable wayfinding signature.',
    'Add a hazard-stripe edge cue along the pendant header.',
    'Keep borders and radii exactly as authored: 2px solid #FACC15 // Radius: 4px // Diagonal hazard stripe.',
    'Use tabular numerics for all telemetry, indices and timestamps.',
  ],
  dontRules: [
    'Do not import generic SaaS gloss, blur or default indigo gradients.',
    'Do not round every corner; the four-corner radii are part of the identity.',
    'Do not use Industrial Safety Yellow for body text or large background fills.',
    'Do not exceed the authored border weight or shadow depth.',
  ],
  iconography: 'Stroke 2.25px with square caps and miter joins; bevel framing, accent-filled.',
};

export const cnc = definePreset({
  id: 'cnc',
  number: '08',
  name: '8. CNC & Industrial G-Code Pendant',
  era: '1990s-Present',
  kicker: 'G01 X142.80 Y-04.12 Z0.00',
  headline: 'CNC Mill Controller',
  subline:
    'Ruggedized dark gunmetal shop-floor pendant, high-visibility industrial hazard yellow, Digital Readout (DRO) coordinates, and tactile membrane keys.',
  motifs: [
    'Gunmetal Steel #1E2022',
    'Industrial Safety Yellow',
    'DRO Axis Coordinates',
    'Hazard Chevron Strip',
  ],
  editorial: {
    kicker: 'FANUC & HAAS MACHINING',
    title: 'Sub-Micron Subtractive Precision',
    excerpt:
      'Designed for gloved operators beside coolant-mist milling centers, pairing unmistakable yellow emergency accents with crisp axis readouts.',
  },
  fontsLabel: 'Oswald + IBM Plex Mono',
  rulesLabel: '2px solid #FACC15 // Radius: 4px // Diagonal hazard stripe',
  iconStyle: {
    stroke: 2.25,
    cap: 'square',
    join: 'miter',
    frame: 'bevel',
    fillAccent: true,
    glow: 'none',
  },
  polarity: 'dark',
  ornament: ornamentById('cnc-caliper-rule'),
  tokens: {
    colors: {
      page: '#18181B',
      surface: '#27272A',
      surfaceAlt: '#323238',
      inset: '#09090B',
      textPrimary: '#F4F4F5',
      textSecondary: '#FACC15',
      textInverse: '#09090B',
      accentPrimary: '#FACC15',
      accentSecondary: '#D92B2B',
      accentHighlight: '#22C55E',
      border: '#52525B',
    },
    geometry: {
      card: {
        radius: corners('6px', '6px', '6px', '6px'),
        shadow: '0 5px 0 #09090B',
        borderWidth: '2px',
        borderStyle: 'solid',
      },
      buttonPrimary: {
        radius: corners('4px', '4px', '4px', '4px'),
        shadow: '0 3px 0 #09090B',
        borderWidth: '2px',
        borderStyle: 'solid',
      },
      buttonSecondary: {
        radius: corners('4px', '4px', '4px', '4px'),
        shadow: '0 3px 0 #09090B',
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
      display: "'Oswald', sans-serif",
      body: "'IBM Plex Mono', monospace",
      mono: "'IBM Plex Mono', monospace",
      headlineTransform: 'uppercase',
      headlineTracking: '0.03em',
      headlineWeight: '700',
      transitionSpeed: '140ms',
    },
    texture: {
      kind: 'diagonal',
      opacity: 0.18,
      color: '#52525B',
      scale: '14px',
    },
  },
  imageTreatment: {
    cssFilter: 'contrast(1.12) saturate(0.9)',
    mixBlendMode: 'normal',
    overlay: 'grid',
    overlayOpacity: 0.14,
    overlays: true,
  },
  aiDirectives: ai,
});
