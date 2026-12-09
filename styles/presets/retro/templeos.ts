import { corners, definePreset } from '@/styles/presets/_factory';
import { ornamentById } from '@/styles/presets/ornaments';
import type { AiDirectives } from '@/types/theme';

const ai: AiDirectives = {
  vibe: '16-COLOR VGA KERNEL - Unfiltered 4-bit EGA/VGA primary palette: bright cyan, pure white, navy blue, red, and yellow blocks with zero smoothing and raw system energy. Treat 640x480 16-Color VGA as the governing material and Pure Cyan & Navy as the energy source.',
  layoutRules: [
    'Anchor the composition with 2px solid #0000AA // Radius: 0px // Solid navy offset shadow.',
    'Use Pure Cyan & Navy only where the interface changes state.',
    'Let Zero Anti-Aliasing carry structure, never decoration.',
    'At 1024px collapse to two columns; at 640px stack to one column with 44px controls.',
  ],
  doRules: [
    'Commit to 640x480 16-Color VGA and Pure Cyan & Navy as the full palette logic.',
    'Repeat Raw Bitmap Aesthetic as a recognizable wayfinding signature.',
    'Keep borders and radii exactly as authored: 2px solid #0000AA // Radius: 0px // Solid navy offset shadow.',
    'Use tabular numerics for all telemetry, indices and timestamps.',
  ],
  dontRules: [
    'Do not import generic SaaS gloss, blur or default indigo gradients.',
    'Do not round every corner; the four-corner radii are part of the identity.',
    'Do not use Pure Cyan & Navy for body text or large background fills.',
    'Do not exceed the authored border weight or shadow depth.',
  ],
  iconography: 'Stroke 2.5px with square caps and miter joins; square framing, accent-filled.',
};

export const templeos = definePreset({
  id: 'templeos',
  number: '34',
  name: '34. TempleOS / 16-Color VGA EGA',
  era: '640x480 16-Color',
  kicker: 'RING-0 // 640x480 16-COLOR VGA',
  headline: '16-COLOR VGA KERNEL',
  subline:
    'Unfiltered 4-bit EGA/VGA primary palette: bright cyan, pure white, navy blue, red, and yellow blocks with zero smoothing and raw system energy.',
  motifs: [
    '640x480 16-Color VGA',
    'Pure Cyan & Navy',
    'Zero Anti-Aliasing',
    'Raw Bitmap Aesthetic',
  ],
  editorial: {
    kicker: 'HOLYC & 16-COLOR GRAPHICS',
    title: 'Direct Hardware Framebuffer Simplicity',
    excerpt:
      'Operating directly in 640×480 16-color VGA mode strips away modern abstraction layers in favor of immediate pixel-level control.',
  },
  fontsLabel: 'Press Start 2P + Courier Prime',
  rulesLabel: '2px solid #0000AA // Radius: 0px // Solid navy offset shadow',
  iconStyle: {
    stroke: 2.5,
    cap: 'square',
    join: 'miter',
    frame: 'square',
    fillAccent: true,
    glow: 'none',
  },
  polarity: 'light',
  ornament: ornamentById('templeos-sprite-bar'),
  tokens: {
    colors: {
      page: '#55FFFF',
      surface: '#FFFFFF',
      surfaceAlt: '#FFFF55',
      inset: '#0000AA',
      textPrimary: '#0000AA',
      textSecondary: '#AA0000',
      textInverse: '#FFFF55',
      accentPrimary: '#AA0000',
      accentSecondary: '#0000AA',
      accentHighlight: '#55FF55',
      border: '#0000AA',
    },
    geometry: {
      card: {
        radius: corners('0px', '0px', '0px', '0px'),
        shadow: '6px 6px 0 #0000AA',
        borderWidth: '2px',
        borderStyle: 'solid',
      },
      buttonPrimary: {
        radius: corners('0px', '0px', '0px', '0px'),
        shadow: '3px 3px 0 #0000AA',
        borderWidth: '2px',
        borderStyle: 'solid',
      },
      buttonSecondary: {
        radius: corners('0px', '0px', '0px', '0px'),
        shadow: '3px 3px 0 #0000AA',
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
      body: "'Courier Prime', monospace",
      mono: "'Courier Prime', monospace",
      headlineTransform: 'uppercase',
      headlineTracking: '0em',
      headlineWeight: '400',
      transitionSpeed: '0ms',
    },
    texture: {
      kind: 'grid',
      opacity: 0.12,
      color: '#0000AA',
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
