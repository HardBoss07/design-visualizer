import { corners, definePreset } from '@/styles/presets/_factory';
import { ornamentById } from '@/styles/presets/ornaments';
import type { AiDirectives } from '@/types/theme';

const ai: AiDirectives = {
  vibe: 'ACID CHROME 99 - Liquid metallic chrome typography, warped cyber checkerboard backdrops, acid lime (#CCFF00) and magenta accents, and translucent smoked polycarbonate. Treat Liquid Chrome Type as the governing material and Acid Lime #CCFF00 as the energy source.',
  layoutRules: [
    'Anchor the composition with 1px solid #CCFF00 // Radius: 12px // Chrome gradient + magenta drop.',
    'Use Acid Lime #CCFF00 only where the interface changes state.',
    'Let Warped Checkerboard carry structure, never decoration.',
    'At 1024px collapse to two columns; at 640px stack to one column with 44px controls.',
  ],
  doRules: [
    'Commit to Liquid Chrome Type and Acid Lime #CCFF00 as the full palette logic.',
    'Repeat Frosted Smoked Plastic as a recognizable wayfinding signature.',
    'Keep borders and radii exactly as authored: 1px solid #CCFF00 // Radius: 12px // Chrome gradient + magenta drop.',
    'Use tabular numerics for all telemetry, indices and timestamps.',
  ],
  dontRules: [
    'Do not import generic SaaS gloss, blur or default indigo gradients.',
    'Do not round every corner; the four-corner radii are part of the identity.',
    'Do not use Acid Lime #CCFF00 for body text or large background fills.',
    'Do not exceed the authored border weight or shadow depth.',
  ],
  iconography:
    'Stroke 2px with round caps and miter joins; bevel framing, rgba(204,255,0,0.6) glow, accent-filled.',
};

export const acid = definePreset({
  id: 'acid',
  number: '26',
  name: '26. Gen-X Soft Club / Acid Graphics (90s)',
  era: '1995-2001',
  kicker: 'WIPEOUT // ANTI-GRAVITY LEAGUE',
  headline: 'ACID CHROME 99',
  subline:
    'Liquid metallic chrome typography, warped cyber checkerboard backdrops, acid lime (#CCFF00) and magenta accents, and translucent smoked polycarbonate.',
  motifs: [
    'Liquid Chrome Type',
    'Acid Lime #CCFF00',
    'Warped Checkerboard',
    'Frosted Smoked Plastic',
  ],
  editorial: {
    kicker: 'THE DESIGNERS REPUBLIC™',
    title: 'Hyper-Kinetic Y2K Club Futurism',
    excerpt:
      'Blending corporate vector iconography, Japanese katakana barcodes, and high-voltage rave flyers into sleek futuristic brand systems.',
  },
  fontsLabel: 'Rubik Glitch / Syne + Space Grotesk + IBM Plex Mono',
  rulesLabel: '1px solid #CCFF00 // Radius: 12px // Chrome gradient + magenta drop',
  iconStyle: {
    stroke: 2,
    cap: 'round',
    join: 'miter',
    frame: 'bevel',
    fillAccent: true,
    glow: 'rgba(204,255,0,0.6)',
  },
  polarity: 'dark',
  tokens: {
    colors: {
      page: '#0D0D12',
      surface: '#181822',
      surfaceAlt: '#222230',
      inset: '#07070A',
      textPrimary: '#F4F4F8',
      textSecondary: '#CCFF00',
      textInverse: '#0D0D12',
      accentPrimary: '#CCFF00',
      accentSecondary: '#FF00AA',
      accentHighlight: '#FF00AA',
      border: '#CCFF00',
    },
    geometry: {
      card: {
        radius: corners('14px', '14px', '14px', '14px'),
        shadow: '-2px 0 0 #FF00FF, 2px 0 0 #00FFFF',
        borderWidth: '1px',
        borderStyle: 'solid',
      },
      buttonPrimary: {
        radius: corners('10px', '10px', '10px', '10px'),
        shadow: '0 0 12px rgba(204, 255, 0, 0.4)',
        borderWidth: '1px',
        borderStyle: 'solid',
      },
      buttonSecondary: {
        radius: corners('10px', '10px', '10px', '10px'),
        shadow: '0 0 12px rgba(204, 255, 0, 0.4)',
        borderWidth: '1px',
        borderStyle: 'solid',
      },
      badge: {
        radius: corners('6px', '6px', '6px', '6px'),
        shadow: 'none',
        borderWidth: '1px',
        borderStyle: 'solid',
      },
      input: {
        radius: corners('6px', '6px', '6px', '6px'),
        shadow: 'none',
        borderWidth: '1px',
        borderStyle: 'solid',
      },
    },
    typography: {
      display: "'Rubik Glitch', 'Syne', sans-serif",
      body: "'Space Grotesk', sans-serif",
      mono: "'IBM Plex Mono', monospace",
      headlineTransform: 'uppercase',
      headlineTracking: '-0.02em',
      headlineWeight: '400',
      transitionSpeed: '200ms',
    },
    texture: {
      kind: 'diagonal',
      opacity: 0.18,
      color: '#CCFF00',
      scale: '32px',
    },
    surfaceMaterial: {
      backdropBlur: 'blur(10px)',
      stageGradient:
        'radial-gradient(circle at 80% 15%, rgba(255, 0, 170, 0.22) 0%, rgba(204, 255, 0, 0.08) 45%, #0D0D12 80%)',
      surfaceGradient:
        'linear-gradient(180deg, rgba(34, 34, 48, 0.92) 0%, rgba(18, 18, 28, 0.96) 100%)',
    },
  },
  imageTreatment: {
    cssFilter: 'saturate(1.2) contrast(1.1)',
    mixBlendMode: 'hard-light',
    overlay: 'halftone',
    overlayOpacity: 0.26,
    overlays: true,
  },
  ornament: ornamentById('acid-chrome-shard'),
  aiDirectives: ai,
});
