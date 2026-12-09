import { corners, definePreset } from '@/styles/presets/_factory';
import { ornamentById } from '@/styles/presets/ornaments';
import type { AiDirectives } from '@/types/theme';

const ai: AiDirectives = {
  vibe: 'DMG-01 POCKET LCD - Authentic 4-shade olive pea-soup reflective LCD palette (#9BBC0F to #0F380F), crisp sub-pixel grid lines, and chunky 8-bit bitmap typography. Treat 4-Shade Pea-Soup LCD as the governing material and Sub-Pixel Grid Matrix as the energy source.',
  layoutRules: [
    'Anchor the composition with 3px solid #0F380F // Radius: 2px // 4-shade olive LCD palette.',
    'Use Sub-Pixel Grid Matrix only where the interface changes state.',
    'Let Zero Backlight Contrast carry structure, never decoration.',
    'At 1024px collapse to two columns; at 640px stack to one column with 44px controls.',
  ],
  doRules: [
    'Commit to 4-Shade Pea-Soup LCD and Sub-Pixel Grid Matrix as the full palette logic.',
    'Repeat 8-Bit Bitmap Type as a recognizable wayfinding signature.',
    'Keep borders and radii exactly as authored: 3px solid #0F380F // Radius: 2px // 4-shade olive LCD palette.',
    'Use tabular numerics for all telemetry, indices and timestamps.',
  ],
  dontRules: [
    'Do not import generic SaaS gloss, blur or default indigo gradients.',
    'Do not round every corner; the four-corner radii are part of the identity.',
    'Do not use Sub-Pixel Grid Matrix for body text or large background fills.',
    'Do not exceed the authored border weight or shadow depth.',
  ],
  iconography: 'Stroke 2.5px with square caps and miter joins; square framing, accent-filled.',
};

export const gameboy = definePreset({
  id: 'gameboy',
  number: '32',
  name: '32. Game Boy DMG-01 Dot-Matrix LCD',
  era: '1989-1996',
  kicker: 'DOT MATRIX WITH STEREO SOUND',
  headline: 'DMG-01 POCKET LCD',
  subline:
    'Authentic 4-shade olive pea-soup reflective LCD palette (#9BBC0F to #0F380F), crisp sub-pixel grid lines, and chunky 8-bit bitmap typography.',
  motifs: [
    '4-Shade Pea-Soup LCD',
    'Sub-Pixel Grid Matrix',
    'Zero Backlight Contrast',
    '8-Bit Bitmap Type',
  ],
  editorial: {
    kicker: 'GUNPEI YOKOI // NINTENDO 1989',
    title: 'Lateral Thinking with Withered Technology',
    excerpt:
      'By choosing a low-power 4-shade reflective dot-matrix screen over power-hungry color displays, the DMG-01 achieved unmatched battery life.',
  },
  fontsLabel: 'Press Start 2P + Courier Prime',
  rulesLabel: '3px solid #0F380F // Radius: 2px // 4-shade olive LCD palette',
  iconStyle: {
    stroke: 2.5,
    cap: 'square',
    join: 'miter',
    frame: 'square',
    fillAccent: true,
    glow: 'none',
  },
  polarity: 'light',
  ornament: ornamentById('gameboy-bezel-led'),
  tokens: {
    colors: {
      page: '#8BAC0F',
      surface: '#9BBC0F',
      surfaceAlt: '#8BAC0F',
      inset: '#0F380F',
      textPrimary: '#0F380F',
      textSecondary: '#306230',
      textInverse: '#9BBC0F',
      accentPrimary: '#0F380F',
      accentSecondary: '#306230',
      accentHighlight: '#9BBC0F',
      border: '#0F380F',
    },
    geometry: {
      card: {
        radius: corners('4px', '4px', '4px', '4px'),
        shadow: '4px 4px 0 #306230',
        borderWidth: '3px',
        borderStyle: 'solid',
      },
      buttonPrimary: {
        radius: corners('2px', '2px', '2px', '2px'),
        shadow: '2px 2px 0 #0F380F',
        borderWidth: '3px',
        borderStyle: 'solid',
      },
      buttonSecondary: {
        radius: corners('2px', '2px', '2px', '2px'),
        shadow: '2px 2px 0 #0F380F',
        borderWidth: '3px',
        borderStyle: 'solid',
      },
      badge: {
        radius: corners('0px', '0px', '0px', '0px'),
        shadow: 'none',
        borderWidth: '3px',
        borderStyle: 'solid',
      },
      input: {
        radius: corners('0px', '0px', '0px', '0px'),
        shadow: 'none',
        borderWidth: '3px',
        borderStyle: 'solid',
      },
    },
    typography: {
      display: "'Press Start 2P', monospace",
      body: "'Courier Prime', monospace",
      mono: "'Courier Prime', monospace",
      headlineTransform: 'uppercase',
      headlineTracking: '0em',
      headlineWeight: '400',
      transitionSpeed: '0ms',
    },
    texture: {
      kind: 'grid',
      opacity: 0.14,
      color: '#0F380F',
      scale: '6px',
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
