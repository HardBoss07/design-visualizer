import { corners, definePreset } from '@/styles/presets/_factory';
import { ornamentById } from '@/styles/presets/ornaments';
import type { AiDirectives } from '@/types/theme';

const ai: AiDirectives = {
  vibe: 'WINAMP CLASSIC 2.9 - Brushed dark gunmetal chassis, glowing neon-green LED spectrum analyzer readouts, beveled metallic transport buttons, and late-90s MP3 nostalgia. Treat Dark Slate Brushed Chassis as the governing material and Neon Green LED Readout as the energy source.',
  layoutRules: [
    'Anchor the composition with 3px outset #64748B // Radius: 0px // Recessed LED readout.',
    'Use Neon Green LED Readout only where the interface changes state.',
    'Let Beveled 3D Mini-Buttons carry structure, never decoration.',
    'At 1024px collapse to two columns; at 640px stack to one column with 44px controls.',
  ],
  doRules: [
    'Commit to Dark Slate Brushed Chassis and Neon Green LED Readout as the full palette logic.',
    'Repeat 128kbps MP3 Telemetry as a recognizable wayfinding signature.',
    'Keep borders and radii exactly as authored: 3px outset #64748B // Radius: 0px // Recessed LED readout.',
    'Use tabular numerics for all telemetry, indices and timestamps.',
  ],
  dontRules: [
    'Do not import generic SaaS gloss, blur or default indigo gradients.',
    'Do not round every corner; the four-corner radii are part of the identity.',
    'Do not use Neon Green LED Readout for body text or large background fills.',
    'Do not exceed the authored border weight or shadow depth.',
  ],
  iconography:
    'Stroke 2px with square caps and miter joins; bevel framing, rgba(0,255,0,0.6) glow, accent-filled.',
};

export const winamp = definePreset({
  id: 'winamp',
  number: '36',
  name: '36. Winamp 2.9 Classic Skin',
  era: '1997-2003',
  kicker: '128 KBPS // 44 KHZ // STEREO',
  headline: 'WINAMP CLASSIC 2.9',
  subline:
    'Brushed dark gunmetal chassis, glowing neon-green LED spectrum analyzer readouts, beveled metallic transport buttons, and late-90s MP3 nostalgia.',
  motifs: [
    'Dark Slate Brushed Chassis',
    'Neon Green LED Readout',
    'Beveled 3D Mini-Buttons',
    '128kbps MP3 Telemetry',
  ],
  editorial: {
    kicker: 'NULLSOFT // LLAMA TESTED',
    title: 'Custom Skins & Desktop Audio',
    excerpt:
      'Winamp turned desktop MP3 playback into a customizable hardware rack with glowing green time displays and tactile beveled transport controls.',
  },
  fontsLabel: 'VT323 + IBM Plex Mono',
  rulesLabel: '3px outset #64748B // Radius: 0px // Recessed LED readout',
  iconStyle: {
    stroke: 2,
    cap: 'square',
    join: 'miter',
    frame: 'bevel',
    fillAccent: true,
    glow: 'rgba(0,255,0,0.6)',
  },
  polarity: 'dark',
  ornament: ornamentById('winamp-eq-bar'),
  tokens: {
    colors: {
      page: '#191B22',
      surface: '#292D38',
      surfaceAlt: '#373C4A',
      inset: '#000000',
      textPrimary: '#E2E8F0',
      textSecondary: '#00FF00',
      textInverse: '#00FF00',
      accentPrimary: '#00FF00',
      accentSecondary: '#FACC15',
      accentHighlight: '#00FF00',
      border: '#64748B',
    },
    geometry: {
      card: {
        radius: corners('0px', '0px', '0px', '0px'),
        shadow: '4px 4px 0 #090A0D',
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
      display: "'VT323', monospace",
      body: "'IBM Plex Mono', monospace",
      mono: "'IBM Plex Mono', monospace",
      headlineTransform: 'uppercase',
      headlineTracking: '0.04em',
      headlineWeight: '400',
      transitionSpeed: '80ms',
    },
    texture: {
      kind: 'scanlines',
      opacity: 0.14,
      color: '#64748B',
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
