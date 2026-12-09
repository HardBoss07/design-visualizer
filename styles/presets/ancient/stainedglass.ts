import { corners, definePreset } from '@/styles/presets/_factory';
import { ornamentById } from '@/styles/presets/ornaments';
import type { AiDirectives } from '@/types/theme';

const ai: AiDirectives = {
  vibe: 'Cathedral Leadlight - Luminous jewel-tone ruby, sapphire cobalt, emerald, and amber glass cells bound together by heavy 3px dark lead cames. Treat Jewel-Tone Ruby & Cobalt as the governing material and 3px Dark Lead Cames as the energy source.',
  layoutRules: [
    'Anchor the composition with 3px solid #090A0F // Radius: 10px // Jewel-tone backlit glow.',
    'Use 3px Dark Lead Cames only where the interface changes state.',
    'Let Backlit Amber Radiance carry structure, never decoration.',
    'At 1024px collapse to two columns; at 640px stack to one column with 44px controls.',
  ],
  doRules: [
    'Commit to Jewel-Tone Ruby & Cobalt and 3px Dark Lead Cames as the full palette logic.',
    'Repeat Gothic Lancet Geometry as a recognizable wayfinding signature.',
    'Keep borders and radii exactly as authored: 3px solid #090A0F // Radius: 10px // Jewel-tone backlit glow.',
    'Use tabular numerics for all telemetry, indices and timestamps.',
  ],
  dontRules: [
    'Do not import generic SaaS gloss, blur or default indigo gradients.',
    'Do not round every corner; the four-corner radii are part of the identity.',
    'Do not use 3px Dark Lead Cames for body text or large background fills.',
    'Do not exceed the authored border weight or shadow depth.',
  ],
  iconography:
    'Stroke 2.25px with round caps and miter joins; dial framing, rgba(251,191,36,0.55) glow, accent-filled.',
};

export const stainedglass = definePreset({
  id: 'stainedglass',
  number: '47',
  name: '47. Stained Glass & Cathedral Leadlight',
  era: '12th Century / Art Nouveau',
  kicker: 'CHARTRES & TIFFANY // LEADLIGHT',
  headline: 'Cathedral Leadlight',
  subline:
    'Luminous jewel-tone ruby, sapphire cobalt, emerald, and amber glass cells bound together by heavy 3px dark lead cames.',
  motifs: [
    'Jewel-Tone Ruby & Cobalt',
    '3px Dark Lead Cames',
    'Backlit Amber Radiance',
    'Gothic Lancet Geometry',
  ],
  editorial: {
    kicker: 'ARCHITECTURAL GLASSWORK',
    title: 'Painting with Transmitted Sunlight',
    excerpt:
      'Metallic oxides fused into molten glass turn church windows and Tiffany lamps into glowing kaleidoscopes framed by H-section lead cames.',
  },
  fontsLabel: 'Cinzel + Cormorant Garamond',
  rulesLabel: '3px solid #090A0F // Radius: 10px // Jewel-tone backlit glow',
  iconStyle: {
    stroke: 2.25,
    cap: 'round',
    join: 'miter',
    frame: 'dial',
    fillAccent: true,
    glow: 'rgba(251,191,36,0.35)',
  },
  polarity: 'dark',
  tokens: {
    colors: {
      page: '#0B0D14',
      surface: '#172038',
      surfaceAlt: '#1E2947',
      inset: '#3B0D11',
      textPrimary: '#FEF3C7',
      textSecondary: '#FBBF24',
      textInverse: '#FDE68A',
      accentPrimary: '#DC2626',
      accentSecondary: '#2563EB',
      accentHighlight: '#F59E0B',
      border: '#090A0F',
    },
    geometry: {
      card: {
        radius: corners('12px', '12px', '12px', '12px'),
        shadow: 'inset 0 0 0 2px #090A0F',
        borderWidth: '4px',
        borderStyle: 'double',
      },
      buttonPrimary: {
        radius: corners('8px', '8px', '8px', '8px'),
        shadow: '0 3px 0 #090A0F',
        borderWidth: '3px',
        borderStyle: 'solid',
      },
      buttonSecondary: {
        radius: corners('8px', '8px', '8px', '8px'),
        shadow: '0 3px 0 #090A0F',
        borderWidth: '3px',
        borderStyle: 'solid',
      },
      badge: {
        radius: corners('4px', '4px', '4px', '4px'),
        shadow: 'none',
        borderWidth: '3px',
        borderStyle: 'solid',
      },
      input: {
        radius: corners('4px', '4px', '4px', '4px'),
        shadow: 'none',
        borderWidth: '3px',
        borderStyle: 'solid',
      },
    },
    typography: {
      display: "'Cinzel', serif",
      body: "'Cormorant Garamond', serif",
      mono: "'Courier Prime', monospace",
      headlineTransform: 'uppercase',
      headlineTracking: '0.04em',
      headlineWeight: '800',
      transitionSpeed: '220ms',
    },
    surfaceMaterial: {
      stageGradient:
        'radial-gradient(circle at 20% 20%, rgba(37,99,235,0.22), transparent 55%), radial-gradient(circle at 80% 75%, rgba(220,38,38,0.18), transparent 55%)',
    },
    texture: {
      kind: 'crosshatch',
      opacity: 0.2,
      color: '#090A0F',
      scale: '28px',
    },
  },
  imageTreatment: {
    cssFilter: 'saturate(1.2) contrast(1.1)',
    mixBlendMode: 'hard-light',
    overlay: 'halftone',
    overlayOpacity: 0.26,
    overlays: true,
  },
  ornament: ornamentById('stained-rose-window'),
  aiDirectives: ai,
});
