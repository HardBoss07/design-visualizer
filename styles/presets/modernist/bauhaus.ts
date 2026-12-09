import { corners, definePreset } from '@/styles/presets/_factory';
import { ornamentById } from '@/styles/presets/ornaments';
import type { AiDirectives } from '@/types/theme';

const ai: AiDirectives = {
  vibe: 'Bauhaus & Avant-Garde - Primary red, yellow, and blue geometric blocks anchored to cream archival paper with stark black structural rules and ideological clarity. Treat Primary Red/Yellow/Blue as the governing material and Cream Paper #F2EAD3 as the energy source.',
  layoutRules: [
    'Anchor the composition with 3px solid #111111 // Radius: 0px // 8px solid black block shadow.',
    'Use Cream Paper #F2EAD3 only where the interface changes state.',
    'Let Heavy Black Rules carry structure, never decoration.',
    'At 1024px collapse to two columns; at 640px stack to one column with 44px controls.',
  ],
  doRules: [
    'Commit to Primary Red/Yellow/Blue and Cream Paper #F2EAD3 as the full palette logic.',
    'Repeat Geometric Reduction as a recognizable wayfinding signature.',
    'Keep borders and radii exactly as authored: 3px solid #111111 // Radius: 0px // 8px solid black block shadow.',
    'Use tabular numerics for all telemetry, indices and timestamps.',
  ],
  dontRules: [
    'Do not import generic SaaS gloss, blur or default indigo gradients.',
    'Do not round every corner; the four-corner radii are part of the identity.',
    'Do not use Cream Paper #F2EAD3 for body text or large background fills.',
    'Do not exceed the authored border weight or shadow depth.',
  ],
  iconography: 'Stroke 2.75px with butt caps and miter joins; square framing, accent-filled.',
};

export const bauhaus = definePreset({
  id: 'bauhaus',
  number: '11',
  name: '11. Constructivism & Bauhaus',
  era: '1919-1933',
  kicker: 'FORM + FUNKTION // WEIMAR',
  headline: 'Bauhaus & Avant-Garde',
  subline:
    'Primary red, yellow, and blue geometric blocks anchored to cream archival paper with stark black structural rules and ideological clarity.',
  motifs: [
    'Primary Red/Yellow/Blue',
    'Cream Paper #F2EAD3',
    'Heavy Black Rules',
    'Geometric Reduction',
  ],
  editorial: {
    kicker: 'DESSAU WORKSHOPS',
    title: 'Unity of Art and Industrial Craft',
    excerpt:
      'Stripping away bourgeois ornament in favor of universal geometric forms-circle, square, and triangle-set in bold sans-serif typography.',
  },
  fontsLabel: 'Syne + Space Grotesk',
  rulesLabel: '3px solid #111111 // Radius: 0px // 8px solid black block shadow',
  iconStyle: {
    stroke: 2.75,
    cap: 'butt',
    join: 'miter',
    frame: 'square',
    fillAccent: true,
    glow: 'none',
  },
  polarity: 'light',
  tokens: {
    colors: {
      page: '#F2EAD3',
      surface: '#FAF5E6',
      surfaceAlt: '#F2B705',
      inset: '#111111',
      textPrimary: '#111111',
      textSecondary: '#2E2B26',
      textInverse: '#F2EAD3',
      accentPrimary: '#D92B2B',
      accentSecondary: '#1D4E89',
      accentHighlight: '#F2B705',
      border: '#111111',
    },
    geometry: {
      card: {
        radius: corners('0px', '0px', '0px', '0px'),
        shadow: '8px 8px 0 #111111',
        borderWidth: '3px',
        borderStyle: 'solid',
      },
      buttonPrimary: {
        radius: corners('0px', '0px', '0px', '0px'),
        shadow: '4px 4px 0 #111111',
        borderWidth: '3px',
        borderStyle: 'solid',
      },
      buttonSecondary: {
        radius: corners('0px', '0px', '0px', '0px'),
        shadow: '4px 4px 0 #111111',
        borderWidth: '3px',
        borderStyle: 'solid',
      },
      badge: {
        radius: corners('0px', '0px', '0px', '0px'),
        shadow: 'none',
        borderWidth: '3px',
        borderStyle: 'solid',
      },
      input: {
        radius: corners('0px', '0px', '0px', '0px'),
        shadow: 'none',
        borderWidth: '3px',
        borderStyle: 'solid',
      },
    },
    typography: {
      display: "'Syne', sans-serif",
      body: "'Space Grotesk', sans-serif",
      mono: "'IBM Plex Mono', monospace",
      headlineTransform: 'uppercase',
      headlineTracking: '-0.02em',
      headlineWeight: '800',
      transitionSpeed: '180ms',
    },
    texture: {
      kind: 'diagonal',
      opacity: 0.18,
      color: '#D92B2B',
      scale: '48px',
    },
  },
  imageTreatment: {
    cssFilter: 'saturate(1.2) contrast(1.1)',
    mixBlendMode: 'hard-light',
    overlay: 'halftone',
    overlayOpacity: 0.26,
    overlays: true,
  },
  ornament: ornamentById('bauhaus-triad'),
  aiDirectives: ai,
});
