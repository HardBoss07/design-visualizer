import { corners, definePreset } from '@/styles/presets/_factory';
import { ornamentById } from '@/styles/presets/ornaments';
import type { AiDirectives } from '@/types/theme';

const ai: AiDirectives = {
  vibe: 'DAZZLE CAMOUFLAGE - High-contrast intersecting diagonal black, stark white, and maritime teal stripes engineered to disrupt rangefinder perspective and speed estimation. Treat Intersecting Diagonal Stripes as the governing material and Stark Black & White Contrast as the energy source.',
  layoutRules: [
    'Anchor the composition with 4px solid #111111 // Radius: 0px // 10px solid black offset.',
    'Use Stark Black & White Contrast only where the interface changes state.',
    'Let Maritime Teal #0E7490 carry structure, never decoration.',
    'At 1024px collapse to two columns; at 640px stack to one column with 44px controls.',
  ],
  doRules: [
    'Commit to Intersecting Diagonal Stripes and Stark Black & White Contrast as the full palette logic.',
    'Repeat Optical Disruption as a recognizable wayfinding signature.',
    'Keep borders and radii exactly as authored: 4px solid #111111 // Radius: 0px // 10px solid black offset.',
    'Use tabular numerics for all telemetry, indices and timestamps.',
  ],
  dontRules: [
    'Do not import generic SaaS gloss, blur or default indigo gradients.',
    'Do not round every corner; the four-corner radii are part of the identity.',
    'Do not use Stark Black & White Contrast for body text or large background fills.',
    'Do not exceed the authored border weight or shadow depth.',
  ],
  iconography: 'Stroke 2.75px with butt caps and miter joins; square framing, accent-filled.',
};

export const dazzle = definePreset({
  id: 'dazzle',
  number: '51',
  name: '51. Dazzle Camouflage (WWI Razzle-Dazzle)',
  era: '1917-1919',
  kicker: 'ADMIRALTY // RAZZLE-DAZZLE',
  headline: 'DAZZLE CAMOUFLAGE',
  subline:
    'High-contrast intersecting diagonal black, stark white, and maritime teal stripes engineered to disrupt rangefinder perspective and speed estimation.',
  motifs: [
    'Intersecting Diagonal Stripes',
    'Stark Black & White Contrast',
    'Maritime Teal #0E7490',
    'Optical Disruption',
  ],
  editorial: {
    kicker: 'NORMAN WILKINSON // CUBIST NAVAL',
    title: 'Optical Deception on the High Seas',
    excerpt:
      'Rather than hiding ships, Razzle-Dazzle painted hulls in bold geometric stripes to confuse enemy rangefinders about heading and bow direction.',
  },
  fontsLabel: 'Syne + Space Grotesk',
  rulesLabel: '4px solid #111111 // Radius: 0px // 10px solid black offset',
  iconStyle: {
    stroke: 2.75,
    cap: 'butt',
    join: 'miter',
    frame: 'square',
    fillAccent: true,
    glow: 'none',
  },
  polarity: 'light',
  tokens: {
    colors: {
      page: '#E4E4E7',
      surface: '#FFFFFF',
      surfaceAlt: '#F4F4F5',
      inset: '#111111',
      textPrimary: '#111111',
      textSecondary: '#0E7490',
      textInverse: '#FFFFFF',
      accentPrimary: '#111111',
      accentSecondary: '#0E7490',
      accentHighlight: '#06B6D4',
      border: '#111111',
    },
    geometry: {
      card: {
        radius: corners('0px', '0px', '0px', '0px'),
        shadow: '10px 10px 0 #111111',
        borderWidth: '4px',
        borderStyle: 'solid',
      },
      buttonPrimary: {
        radius: corners('0px', '0px', '0px', '0px'),
        shadow: '4px 4px 0 #0E7490',
        borderWidth: '4px',
        borderStyle: 'solid',
      },
      buttonSecondary: {
        radius: corners('0px', '0px', '0px', '0px'),
        shadow: '4px 4px 0 #0E7490',
        borderWidth: '4px',
        borderStyle: 'solid',
      },
      badge: {
        radius: corners('0px', '0px', '0px', '0px'),
        shadow: 'none',
        borderWidth: '4px',
        borderStyle: 'solid',
      },
      input: {
        radius: corners('0px', '0px', '0px', '0px'),
        shadow: 'none',
        borderWidth: '4px',
        borderStyle: 'solid',
      },
    },
    typography: {
      display: "'Syne', sans-serif",
      body: "'Space Grotesk', sans-serif",
      mono: "'IBM Plex Mono', monospace",
      headlineTransform: 'uppercase',
      headlineTracking: '-0.03em',
      headlineWeight: '800',
      transitionSpeed: '150ms',
    },
    texture: {
      kind: 'diagonal',
      opacity: 0.3,
      color: '#111111',
      scale: '36px',
    },
  },
  imageTreatment: {
    cssFilter: 'saturate(1.2) contrast(1.1)',
    mixBlendMode: 'hard-light',
    overlay: 'halftone',
    overlayOpacity: 0.26,
    overlays: true,
  },
  ornament: ornamentById('dazzle-chevron'),
  aiDirectives: ai,
});
