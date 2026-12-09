import { corners, definePreset } from '@/styles/presets/_factory';
import { ornamentById } from '@/styles/presets/ornaments';
import type { AiDirectives } from '@/types/theme';

const ai: AiDirectives = {
  vibe: 'CEEFAX TELETEXT - Pure black broadcast screen with ultra-saturated 8-color RGB primaries, blocky 40×24 character grid discipline, and rainbow mosaic header strips. Treat Pure Black #000000 as the governing material and 8-Color RGB Primaries as the energy source.',
  layoutRules: [
    'Anchor the composition with 2px solid #00FFFF // Radius: 0px // 8-color RGB primary palette.',
    'Use 8-Color RGB Primaries only where the interface changes state.',
    'Let 40x24 Character Grid carry structure, never decoration.',
    'At 1024px collapse to two columns; at 640px stack to one column with 44px controls.',
  ],
  doRules: [
    'Commit to Pure Black #000000 and 8-Color RGB Primaries as the full palette logic.',
    'Repeat Block Mosaic Bars as a recognizable wayfinding signature.',
    'Keep borders and radii exactly as authored: 2px solid #00FFFF // Radius: 0px // 8-color RGB primary palette.',
    'Use tabular numerics for all telemetry, indices and timestamps.',
  ],
  dontRules: [
    'Do not import generic SaaS gloss, blur or default indigo gradients.',
    'Do not round every corner; the four-corner radii are part of the identity.',
    'Do not use 8-Color RGB Primaries for body text or large background fills.',
    'Do not exceed the authored border weight or shadow depth.',
  ],
  iconography: 'Stroke 2.5px with square caps and miter joins; square framing, accent-filled.',
};

export const teletext = definePreset({
  id: 'teletext',
  number: '23',
  name: '23. Teletext & Ceefax (Broadcast TV)',
  era: '1974-2012',
  kicker: 'P100 CEEFAX 1 100 20:58/42',
  headline: 'CEEFAX TELETEXT',
  subline:
    'Pure black broadcast screen with ultra-saturated 8-color RGB primaries, blocky 40×24 character grid discipline, and rainbow mosaic header strips.',
  motifs: [
    'Pure Black #000000',
    '8-Color RGB Primaries',
    '40x24 Character Grid',
    'Block Mosaic Bars',
  ],
  editorial: {
    kicker: 'BBC CEEFAX // SWISS TELETEXT',
    title: 'News at the Speed of Vertical Blanking',
    excerpt:
      'Transmitted inside unused scanlines of analog television signals, Teletext delivered instant weather, sports, and headlines using 3-bit RGB color.',
  },
  fontsLabel: 'Press Start 2P + IBM Plex Mono',
  rulesLabel: '2px solid #00FFFF // Radius: 0px // 8-color RGB primary palette',
  iconStyle: {
    stroke: 2.5,
    cap: 'square',
    join: 'miter',
    frame: 'square',
    fillAccent: true,
    glow: 'none',
  },
  polarity: 'dark',
  ornament: ornamentById('teletext-header'),
  tokens: {
    colors: {
      page: '#000000',
      surface: '#08080A',
      surfaceAlt: '#0000AA',
      inset: '#000000',
      textPrimary: '#FFFF00',
      textSecondary: '#00FFFF',
      textInverse: '#000000',
      accentPrimary: '#FF0000',
      accentSecondary: '#00FF00',
      accentHighlight: '#00FF00',
      border: '#00FFFF',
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
      display: "'Press Start 2P', monospace",
      body: "'IBM Plex Mono', monospace",
      mono: "'IBM Plex Mono', monospace",
      headlineTransform: 'uppercase',
      headlineTracking: '0.02em',
      headlineWeight: '400',
      transitionSpeed: '0ms',
    },
    texture: {
      kind: 'scanlines',
      opacity: 0.2,
      color: '#FFFF00',
      scale: '8px',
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
