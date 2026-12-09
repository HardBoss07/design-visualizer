import { corners, definePreset } from '@/styles/presets/_factory';
import type { AiDirectives } from '@/types/theme';

const ai: AiDirectives = {
  vibe: 'Analog Hi-Fi - Brushed silver aluminum faceplates, warm incandescent VU meter amber glow, cyan-blue backlit tuning dials, and precision etched typography. Treat Brushed Silver Plate as the governing material and Incandescent Amber VU as the energy source.',
  layoutRules: [
    'Anchor the composition with 1px solid #6E7680 // Brushed metallic gradient // Glowing dial inset.',
    'Use Incandescent Amber VU only where the interface changes state.',
    'Let Backlit Cyan Scale carry structure, never decoration.',
    'At 1024px collapse to two columns; at 640px stack to one column with 44px controls.',
  ],
  doRules: [
    'Commit to Brushed Silver Plate and Incandescent Amber VU as the full palette logic.',
    'Repeat Etched Engraving as a recognizable wayfinding signature.',
    'Keep borders and radii exactly as authored: 1px solid #6E7680 // Brushed metallic gradient // Glowing dial inset.',
    'Use tabular numerics for all telemetry, indices and timestamps.',
  ],
  dontRules: [
    'Do not import generic SaaS gloss, blur or default indigo gradients.',
    'Do not round every corner; the four-corner radii are part of the identity.',
    'Do not use Incandescent Amber VU for body text or large background fills.',
    'Do not exceed the authored border weight or shadow depth.',
  ],
  iconography:
    'Stroke 2px with round caps and round joins; dial framing, rgba(255,157,46,0.5) glow, accent-filled.',
};

export const hifi = definePreset({
  id: 'hifi',
  number: '04',
  name: '4. Analog Hi-Fi & Rackmount Audio',
  era: '1972-1979',
  kicker: 'STEREO RECEIVER // 104.5 MHz',
  headline: 'Analog Hi-Fi',
  subline:
    'Brushed silver aluminum faceplates, warm incandescent VU meter amber glow, cyan-blue backlit tuning dials, and precision etched typography.',
  motifs: [
    'Brushed Silver Plate',
    'Incandescent Amber VU',
    'Backlit Cyan Scale',
    'Etched Engraving',
  ],
  editorial: {
    kicker: 'MARANTZ & MCINTOSH ERA',
    title: 'Warmth of Discrete Class-A Circuits',
    excerpt:
      'Heavy milled aluminum knobs and gyro-touch tuning wheels paired with glass dial scales illuminated by warm pilot lamps.',
  },
  fontsLabel: 'Space Grotesk + IBM Plex Mono',
  rulesLabel: '1px solid #6E7680 // Brushed metallic gradient // Glowing dial inset',
  iconStyle: {
    stroke: 2,
    cap: 'round',
    join: 'round',
    frame: 'dial',
    fillAccent: true,
    glow: 'rgba(255,157,46,0.5)',
  },
  polarity: 'light',
  tokens: {
    colors: {
      page: '#9EA5AE',
      surface: '#CFD4DA',
      surfaceAlt: '#B6BDC5',
      inset: '#0F2940',
      textPrimary: '#1A1F26',
      textSecondary: '#3D4550',
      textInverse: '#FF9D2E',
      accentPrimary: '#1D5B8C',
      accentSecondary: '#FF9D2E',
      accentHighlight: '#FF9D2E',
      border: '#6E7680',
    },
    geometry: {
      card: {
        radius: corners('4px', '4px', '4px', '4px'),
        shadow: '0 4px 10px rgba(0, 0, 0, 0.25)',
        borderWidth: '1px',
        borderStyle: 'solid',
      },
      buttonPrimary: {
        radius: corners('4px', '4px', '4px', '4px'),
        shadow: '0 2px 4px rgba(0, 0, 0, 0.25)',
        borderWidth: '1px',
        borderStyle: 'solid',
      },
      buttonSecondary: {
        radius: corners('4px', '4px', '4px', '4px'),
        shadow: '0 2px 4px rgba(0, 0, 0, 0.25)',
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
      display: "'Space Grotesk', sans-serif",
      body: "'Inter', sans-serif",
      mono: "'IBM Plex Mono', monospace",
      headlineTransform: 'uppercase',
      headlineTracking: '0.04em',
      headlineWeight: '700',
      transitionSpeed: '220ms',
    },
    texture: {
      kind: 'scanlines',
      opacity: 0.14,
      color: '#1A1F26',
      scale: '3px',
    },
    surfaceMaterial: {
      stageGradient: 'linear-gradient(180deg, #A9B0B9 0%, #8C939D 100%)',
      surfaceGradient:
        'repeating-linear-gradient(90deg, rgba(255,255,255,0.16) 0 1px, transparent 1px 3px), linear-gradient(180deg, #D9DDE2 0%, #C6CCD3 100%)',
    },
  },
  imageTreatment: {
    cssFilter: 'saturate(1.08) contrast(1.08)',
    mixBlendMode: 'normal',
    overlay: 'scanlines',
    overlayOpacity: 0.16,
    overlays: true,
  },
  aiDirectives: ai,
});
