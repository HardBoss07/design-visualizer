import { corners, definePreset } from '@/styles/presets/_factory';
import type { AiDirectives } from '@/types/theme';

const ai: AiDirectives = {
  vibe: 'Vignelli Transit Diagram - Pure diagrammatic white field, thick primary red, cobalt blue, and emerald route trunks, crisp station dots, and authoritative Helvetica typography. Treat Diagrammatic White #FFFFFF as the governing material and Primary Route Trunk Lines as the energy source.',
  layoutRules: [
    'Anchor the composition with 2px solid #111111 // Radius: 0px // Thick transit color trunks.',
    'Use Primary Route Trunk Lines only where the interface changes state.',
    'Let 45° & 90° Geometric Paths carry structure, never decoration.',
    'At 1024px collapse to two columns; at 640px stack to one column with 44px controls.',
  ],
  doRules: [
    'Commit to Diagrammatic White #FFFFFF and Primary Route Trunk Lines as the full palette logic.',
    'Repeat Authoritative Helvetica as a recognizable wayfinding signature.',
    'Keep borders and radii exactly as authored: 2px solid #111111 // Radius: 0px // Thick transit color trunks.',
    'Use tabular numerics for all telemetry, indices and timestamps.',
  ],
  dontRules: [
    'Do not import generic SaaS gloss, blur or default indigo gradients.',
    'Do not round every corner; the four-corner radii are part of the identity.',
    'Do not use Primary Route Trunk Lines for body text or large background fills.',
    'Do not exceed the authored border weight or shadow depth.',
  ],
  iconography: 'Stroke 2.5px with round caps and round joins; circle framing, accent-filled.',
};

export const vignelli = definePreset({
  id: 'vignelli',
  number: '52',
  name: '52. Subway Vignelli Transit Map (NYC 1972)',
  era: '1972',
  kicker: 'MTA // EXPRESS A C E // 1 2 3',
  headline: 'Vignelli Transit Diagram',
  subline:
    'Pure diagrammatic white field, thick primary red, cobalt blue, and emerald route trunks, crisp station dots, and authoritative Helvetica typography.',
  motifs: [
    'Diagrammatic White #FFFFFF',
    'Primary Route Trunk Lines',
    '45° & 90° Geometric Paths',
    'Authoritative Helvetica',
  ],
  editorial: {
    kicker: 'MASSIMO VIGNELLI // UNIMARK',
    title: 'Topological Clarity Over Geography',
    excerpt:
      'Vignelli’s 1972 New York subway diagram abstracted the city’s geography into color-coded 45-degree trunk lines and numbered station stops.',
  },
  fontsLabel: 'Inter (Helvetica) + IBM Plex Mono',
  rulesLabel: '2px solid #111111 // Radius: 0px // Thick transit color trunks',
  iconStyle: {
    stroke: 2.5,
    cap: 'round',
    join: 'round',
    frame: 'circle',
    fillAccent: true,
    glow: 'none',
  },
  polarity: 'light',
  tokens: {
    colors: {
      page: '#F4F4F4',
      surface: '#FFFFFF',
      surfaceAlt: '#F0F0F0',
      inset: '#111111',
      textPrimary: '#111111',
      textSecondary: '#0039A6',
      textInverse: '#FFFFFF',
      accentPrimary: '#EE352E',
      accentSecondary: '#0039A6',
      accentHighlight: '#00933C',
      border: '#111111',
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
      display: "'Inter', sans-serif",
      body: "'Inter', sans-serif",
      mono: "'IBM Plex Mono', monospace",
      headlineTransform: 'none',
      headlineTracking: '-0.03em',
      headlineWeight: '900',
      transitionSpeed: '150ms',
    },
    texture: {
      kind: 'grid',
      opacity: 0.12,
      color: '#9CA3AF',
      scale: '32px',
    },
  },
  imageTreatment: {
    cssFilter: 'saturate(1.05) contrast(1.1)',
    mixBlendMode: 'normal',
    overlay: 'none',
    overlayOpacity: 0,
    overlays: false,
  },
  aiDirectives: ai,
});
