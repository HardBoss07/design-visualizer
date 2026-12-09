import { corners, definePreset } from '@/styles/presets/_factory';
import { ornamentById } from '@/styles/presets/ornaments';
import type { AiDirectives } from '@/types/theme';

const ai: AiDirectives = {
  vibe: 'VAPORWAVE PLAZA - Sunset pastel teal, salmon, and lavender gradients paired with beveled Windows 95 dialog boxes, Japanese katakana subtitles, and VHS scanline tracking. Treat Sunset Pastel Gradient as the governing material and Win95 Beveled Chrome as the energy source.',
  layoutRules: [
    'Anchor the composition with 3px outset Win95 bevels // Pastel sunset gradient // Scanlines.',
    'Use Win95 Beveled Chrome only where the interface changes state.',
    'Let Katakana エステティック carry structure, never decoration.',
    'At 1024px collapse to two columns; at 640px stack to one column with 44px controls.',
  ],
  doRules: [
    'Commit to Sunset Pastel Gradient and Win95 Beveled Chrome as the full palette logic.',
    'Repeat VHS Scanline Tracking as a recognizable wayfinding signature.',
    'Lay a pastel perspective grid along the lower third as a vanishing plane.',
    'Keep borders and radii exactly as authored: 3px outset Win95 bevels // Pastel sunset gradient // Scanlines.',
    'Use tabular numerics for all telemetry, indices and timestamps.',
  ],
  dontRules: [
    'Do not import generic SaaS gloss, blur or default indigo gradients.',
    'Do not round every corner; the four-corner radii are part of the identity.',
    'Do not use Win95 Beveled Chrome for body text or large background fills.',
    'Do not exceed the authored border weight or shadow depth.',
  ],
  iconography:
    'Stroke 2px with square caps and miter joins; offset framing, rgba(255,0,170,0.4) glow, accent-filled.',
};

export const vaporwave = definePreset({
  id: 'vaporwave',
  number: '28',
  name: '28. Vaporwave / Mallsoft (1980s-90s Nostalgia)',
  era: '1988-1995 / 2012',
  kicker: 'エステティック // PLAZA VIRTUAL 1994',
  headline: 'VAPORWAVE PLAZA',
  subline:
    'Sunset pastel teal, salmon, and lavender gradients paired with beveled Windows 95 dialog boxes, Japanese katakana subtitles, and VHS scanline tracking.',
  motifs: [
    'Sunset Pastel Gradient',
    'Win95 Beveled Chrome',
    'Katakana エステティック',
    'VHS Scanline Tracking',
  ],
  editorial: {
    kicker: 'FLORAL SHOPPE & MALLSOFT',
    title: 'Dreaming of Empty Atrium Fountains',
    excerpt:
      'Recombining late-80s Japanese city pop, marble Roman busts, and early-90s desktop dialog windows into surreal nostalgic hyperreality.',
  },
  fontsLabel: 'Playfair Display + Noto Sans JP + Courier Prime',
  rulesLabel: '3px outset Win95 bevels // Pastel sunset gradient // Scanlines',
  iconStyle: {
    stroke: 2,
    cap: 'square',
    join: 'miter',
    frame: 'offset',
    fillAccent: true,
    glow: 'rgba(255,0,170,0.4)',
  },
  polarity: 'light',
  tokens: {
    colors: {
      page: '#FF8DA1',
      surface: '#E6E0EC',
      surfaceAlt: '#D5CBE0',
      inset: '#1A0B2E',
      textPrimary: '#1A0B2E',
      textSecondary: '#6B21A8',
      textInverse: '#4ADEDE',
      accentPrimary: '#008080',
      accentSecondary: '#D946EF',
      accentHighlight: '#4ADEDE',
      border: '#7A7A7A',
    },
    geometry: {
      card: {
        radius: corners('0px', '0px', '0px', '0px'),
        shadow: '6px 6px 0 rgba(26, 11, 46, 0.45)',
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
      display: "'Playfair Display', serif",
      body: "'Noto Sans JP', sans-serif",
      mono: "'Courier Prime', monospace",
      headlineTransform: 'uppercase',
      headlineTracking: '0.1em',
      headlineWeight: '900',
      transitionSpeed: '180ms',
    },
    texture: {
      kind: 'scanlines',
      opacity: 0.16,
      color: '#1A0B2E',
      scale: '4px',
    },
    surfaceMaterial: {
      stageGradient: 'linear-gradient(165deg, #FF71CE 0%, #FFB5A7 42%, #B967FF 72%, #01CDFE 100%)',
    },
  },
  imageTreatment: {
    cssFilter: 'saturate(1.35) contrast(1.1) brightness(1.04)',
    mixBlendMode: 'overlay',
    overlay: 'radial',
    overlayOpacity: 0.24,
    overlays: true,
  },
  ornament: ornamentById('vaporwave-bust-win'),
  aiDirectives: ai,
});
