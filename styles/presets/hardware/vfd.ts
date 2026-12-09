import { corners, definePreset } from '@/styles/presets/_factory';
import { ornamentById } from '@/styles/presets/ornaments';
import type { AiDirectives } from '@/types/theme';

const ai: AiDirectives = {
  vibe: 'VFD Digital Dash - Smoked black acrylic cluster housing glowing cyan-blue and hot-orange Vacuum Fluorescent Display segments inspired by 1980s Japanese sports coupes. Treat Cyan VFD Phosphor as the governing material and Hot Orange Peak Bars as the energy source.',
  layoutRules: [
    'Anchor the composition with 1px solid #00F0FF // Radius: 4px // Cyan & orange VFD glow.',
    'Use Hot Orange Peak Bars only where the interface changes state.',
    'Let Smoked Acrylic Lens carry structure, never decoration.',
    'At 1024px collapse to two columns; at 640px stack to one column with 44px controls.',
  ],
  doRules: [
    'Commit to Cyan VFD Phosphor and Hot Orange Peak Bars as the full palette logic.',
    'Repeat 14-Segment Numerals as a recognizable wayfinding signature.',
    'Keep borders and radii exactly as authored: 1px solid #00F0FF // Radius: 4px // Cyan & orange VFD glow.',
    'Use tabular numerics for all telemetry, indices and timestamps.',
  ],
  dontRules: [
    'Do not import generic SaaS gloss, blur or default indigo gradients.',
    'Do not round every corner; the four-corner radii are part of the identity.',
    'Do not use Hot Orange Peak Bars for body text or large background fills.',
    'Do not exceed the authored border weight or shadow depth.',
  ],
  iconography:
    'Stroke 2px with square caps and miter joins; bevel framing, rgba(0,240,255,0.75) glow, accent-filled.',
};

export const vfd = definePreset({
  id: 'vfd',
  number: '06',
  name: '6. Automotive VFD Dashboard (1980s)',
  era: '1983-1989',
  kicker: 'TURBO BOOST // 8,500 RPM',
  headline: 'VFD Digital Dash',
  subline:
    'Smoked black acrylic cluster housing glowing cyan-blue and hot-orange Vacuum Fluorescent Display segments inspired by 1980s Japanese sports coupes.',
  motifs: [
    'Cyan VFD Phosphor',
    'Hot Orange Peak Bars',
    'Smoked Acrylic Lens',
    '14-Segment Numerals',
  ],
  editorial: {
    kicker: 'DIGITAL COCKPIT REVOLUTION',
    title: 'Futuristic Telemetry on the Highway',
    excerpt:
      'Vacuum fluorescent displays emitted vibrant blue-green light through tinted dashboard lenses, turning night driving into a sci-fi flight deck.',
  },
  fontsLabel: 'Orbitron + IBM Plex Mono',
  rulesLabel: '1px solid #00F0FF // Radius: 4px // Cyan & orange VFD glow',
  iconStyle: {
    stroke: 2,
    cap: 'square',
    join: 'miter',
    frame: 'bevel',
    fillAccent: true,
    glow: 'rgba(0,240,255,0.75)',
  },
  polarity: 'dark',
  ornament: ornamentById('vfd-filament'),
  tokens: {
    colors: {
      page: '#07090E',
      surface: '#0E121B',
      surfaceAlt: '#161C29',
      inset: '#040609',
      textPrimary: '#00F0FF',
      textSecondary: '#FF6B00',
      textInverse: '#07090E',
      accentPrimary: '#FF6B00',
      accentSecondary: '#00F0FF',
      accentHighlight: '#00F0FF',
      border: '#00F0FF',
    },
    geometry: {
      card: {
        radius: corners('6px', '6px', '6px', '6px'),
        shadow: '0 0 16px rgba(0, 240, 255, 0.16), 0 0 22px rgba(255, 60, 60, 0.1)',
        borderWidth: '1px',
        borderStyle: 'solid',
      },
      buttonPrimary: {
        radius: corners('4px', '4px', '4px', '4px'),
        shadow: '0 0 8px rgba(255, 107, 0, 0.35)',
        borderWidth: '1px',
        borderStyle: 'solid',
      },
      buttonSecondary: {
        radius: corners('4px', '4px', '4px', '4px'),
        shadow: '0 0 8px rgba(255, 107, 0, 0.35)',
        borderWidth: '1px',
        borderStyle: 'solid',
      },
      badge: {
        radius: corners('2px', '2px', '2px', '2px'),
        shadow: 'none',
        borderWidth: '1px',
        borderStyle: 'solid',
      },
      input: {
        radius: corners('2px', '2px', '2px', '2px'),
        shadow: 'none',
        borderWidth: '1px',
        borderStyle: 'solid',
      },
    },
    typography: {
      display: "'Orbitron', sans-serif",
      body: "'IBM Plex Mono', monospace",
      mono: "'IBM Plex Mono', monospace",
      headlineTransform: 'uppercase',
      headlineTracking: '0.04em',
      headlineWeight: '800',
      transitionSpeed: '140ms',
    },
    texture: {
      kind: 'dots',
      opacity: 0.22,
      color: '#00F0FF',
      scale: '6px',
    },
  },
  imageTreatment: {
    cssFilter: 'saturate(1.3) contrast(1.15)',
    mixBlendMode: 'screen',
    overlay: 'scanlines',
    overlayOpacity: 0.32,
    overlays: true,
  },
  aiDirectives: ai,
});
