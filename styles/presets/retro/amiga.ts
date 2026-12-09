import { corners, definePreset } from '@/styles/presets/_factory';
import { ornamentById } from '@/styles/presets/ornaments';
import type { AiDirectives } from '@/types/theme';

const ai: AiDirectives = {
  vibe: 'AMIGA WORKBENCH - Iconic high-contrast 4-color 640×200 pixel desktop palette: royal Amiga blue (#0055AA), vivid tangerine orange (#FF8800), pure white, and black. Treat Amiga Royal Blue #0055AA as the governing material and Tangerine Orange #FF8800 as the energy source.',
  layoutRules: [
    'Anchor the composition with 2px solid #FFFFFF // Radius: 0px // Hard black pixel shadow.',
    'Use Tangerine Orange #FF8800 only where the interface changes state.',
    'Let 4-Color Pixel Contrast carry structure, never decoration.',
    'At 1024px collapse to two columns; at 640px stack to one column with 44px controls.',
  ],
  doRules: [
    'Commit to Amiga Royal Blue #0055AA and Tangerine Orange #FF8800 as the full palette logic.',
    'Repeat Topaz Bitmap Spirit as a recognizable wayfinding signature.',
    'Keep borders and radii exactly as authored: 2px solid #FFFFFF // Radius: 0px // Hard black pixel shadow.',
    'Use tabular numerics for all telemetry, indices and timestamps.',
  ],
  dontRules: [
    'Do not import generic SaaS gloss, blur or default indigo gradients.',
    'Do not round every corner; the four-corner radii are part of the identity.',
    'Do not use Tangerine Orange #FF8800 for body text or large background fills.',
    'Do not exceed the authored border weight or shadow depth.',
  ],
  iconography: 'Stroke 2.5px with square caps and miter joins; square framing, accent-filled.',
};

export const amiga = definePreset({
  id: 'amiga',
  number: '33',
  name: '34. Amiga Workbench 1.3 (1985)',
  era: '1985-1990',
  kicker: 'KICKSTART 1.3 // 512KB CHIP RAM',
  headline: 'AMIGA WORKBENCH',
  subline:
    'Iconic high-contrast 4-color 640×200 pixel desktop palette: royal Amiga blue (#0055AA), vivid tangerine orange (#FF8800), pure white, and black.',
  motifs: [
    'Amiga Royal Blue #0055AA',
    'Tangerine Orange #FF8800',
    '4-Color Pixel Contrast',
    'Topaz Bitmap Spirit',
  ],
  editorial: {
    kicker: 'COMMODORE AMIGA 1000',
    title: 'Preemptive Multitasking in Four Colors',
    excerpt:
      'Designed for maximum legibility on composite NTSC televisions, Workbench 1.3’s bold blue-and-orange GUI became an icon of 1980s computing.',
  },
  fontsLabel: 'Press Start 2P + IBM Plex Mono',
  rulesLabel: '2px solid #FFFFFF // Radius: 0px // Hard black pixel shadow',
  iconStyle: {
    stroke: 2.5,
    cap: 'square',
    join: 'miter',
    frame: 'square',
    fillAccent: true,
    glow: 'none',
  },
  polarity: 'dark',
  ornament: ornamentById('amiga-titlebar'),
  tokens: {
    colors: {
      page: '#004A94',
      surface: '#0055AA',
      surfaceAlt: '#003E7E',
      inset: '#000000',
      textPrimary: '#FFFFFF',
      textSecondary: '#FF8800',
      textInverse: '#FF8800',
      accentPrimary: '#FF8800',
      accentSecondary: '#FFFFFF',
      accentHighlight: '#FF8800',
      border: '#FFFFFF',
    },
    geometry: {
      card: {
        radius: corners('0px', '0px', '0px', '0px'),
        shadow: '6px 6px 0 #000000',
        borderWidth: '2px',
        borderStyle: 'solid',
      },
      buttonPrimary: {
        radius: corners('0px', '0px', '0px', '0px'),
        shadow: '3px 3px 0 #000000',
        borderWidth: '2px',
        borderStyle: 'solid',
      },
      buttonSecondary: {
        radius: corners('0px', '0px', '0px', '0px'),
        shadow: '3px 3px 0 #000000',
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
      headlineTracking: '0em',
      headlineWeight: '400',
      transitionSpeed: '0ms',
    },
    texture: {
      kind: 'scanlines',
      opacity: 0.2,
      color: '#FFFFFF',
      scale: '3px',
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
