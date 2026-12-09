import { corners, definePreset } from '@/styles/presets/_factory';
import { ornamentById } from '@/styles/presets/ornaments';
import type { AiDirectives } from '@/types/theme';

const ai: AiDirectives = {
  vibe: '1-Bit Macintosh - Pure #FFFFFF and #000000 pixels with zero anti-aliasing, classic checkerboard Atkinson dithering, pinstriped window title bars, and hard 2px shadows. Treat Pure 1-Bit Black & White as the governing material and Atkinson Dither Pattern as the energy source.',
  layoutRules: [
    'Anchor the composition with 2px solid #000000 // Radius: 0px // Hard 4px black window shadow.',
    'Use Atkinson Dither Pattern only where the interface changes state.',
    'Let Pinstripe Title Bars carry structure, never decoration.',
    'At 1024px collapse to two columns; at 640px stack to one column with 44px controls.',
  ],
  doRules: [
    'Commit to Pure 1-Bit Black & White and Atkinson Dither Pattern as the full palette logic.',
    'Repeat Zero Anti-Aliasing as a recognizable wayfinding signature.',
    'Keep borders and radii exactly as authored: 2px solid #000000 // Radius: 0px // Hard 4px black window shadow.',
    'Use tabular numerics for all telemetry, indices and timestamps.',
  ],
  dontRules: [
    'Do not import generic SaaS gloss, blur or default indigo gradients.',
    'Do not round every corner; the four-corner radii are part of the identity.',
    'Do not use Atkinson Dither Pattern for body text or large background fills.',
    'Do not exceed the authored border weight or shadow depth.',
  ],
  iconography: 'Stroke 2.5px with square caps and miter joins; square framing, accent-filled.',
};

export const mac1bit = definePreset({
  id: 'mac1bit',
  number: '22',
  name: '22. 1-Bit Macintosh / HyperCard (1984)',
  era: '1984-1991',
  kicker: 'SYSTEM 1.0 // HYPERCARD STACK',
  headline: '1-Bit Macintosh',
  subline:
    'Pure #FFFFFF and #000000 pixels with zero anti-aliasing, classic checkerboard Atkinson dithering, pinstriped window title bars, and hard 2px shadows.',
  motifs: [
    'Pure 1-Bit Black & White',
    'Atkinson Dither Pattern',
    'Pinstripe Title Bars',
    'Zero Anti-Aliasing',
  ],
  editorial: {
    kicker: 'SUSAN KARE & BILL ATKINSON',
    title: 'Humanizing the Personal Computer',
    excerpt:
      'Working within a strict 1-bit monochrome pixel grid, Susan Kare’s Chicago typeface and iconic bitmaps gave early personal computing warmth and wit.',
  },
  fontsLabel: 'Press Start 2P + Courier Prime',
  rulesLabel: '2px solid #000000 // Radius: 0px // Hard 4px black window shadow',
  iconStyle: {
    stroke: 2.5,
    cap: 'square',
    join: 'miter',
    frame: 'square',
    fillAccent: true,
    glow: 'none',
  },
  polarity: 'light',
  tokens: {
    colors: {
      page: '#FFFFFF',
      surface: '#FFFFFF',
      surfaceAlt: '#FFFFFF',
      inset: '#000000',
      textPrimary: '#000000',
      textSecondary: '#000000',
      textInverse: '#FFFFFF',
      accentPrimary: '#000000',
      accentSecondary: '#000000',
      accentHighlight: '#FFFFFF',
      border: '#000000',
    },
    geometry: {
      card: {
        radius: corners('0px', '0px', '0px', '0px'),
        shadow: '4px 4px 0 #000000',
        borderWidth: '2px',
        borderStyle: 'solid',
      },
      buttonPrimary: {
        radius: corners('0px', '0px', '0px', '0px'),
        shadow: '2px 2px 0 #000000',
        borderWidth: '2px',
        borderStyle: 'solid',
      },
      buttonSecondary: {
        radius: corners('0px', '0px', '0px', '0px'),
        shadow: '2px 2px 0 #000000',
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
      headlineTransform: 'none',
      headlineTracking: '0em',
      headlineWeight: '400',
      transitionSpeed: '0ms',
    },
    texture: {
      kind: 'checker',
      opacity: 0.12,
      color: '#000000',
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
  ornament: ornamentById('mac-pixel-cursor'),
  aiDirectives: ai,
});
