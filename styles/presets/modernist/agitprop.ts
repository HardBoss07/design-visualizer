import { corners, definePreset } from '@/styles/presets/_factory';
import { ornamentById } from '@/styles/presets/ornaments';
import type { AiDirectives } from '@/types/theme';

const ai: AiDirectives = {
  vibe: 'FORWARD TO THE STARS - Dynamic radiating sunburst rays, monumental crimson red, aged ochre newsprint, stark charcoal silhouettes, and heroic condensed poster typography. Treat Monumental Crimson #D92323 as the governing material and Radiating Sunburst Rays as the energy source.',
  layoutRules: [
    'Anchor the composition with 3px solid #141414 // Radius: 0px // 8px solid black block offset.',
    'Use Radiating Sunburst Rays only where the interface changes state.',
    'Let Aged Ochre Paper carry structure, never decoration.',
    'At 1024px collapse to two columns; at 640px stack to one column with 44px controls.',
  ],
  doRules: [
    'Commit to Monumental Crimson #D92323 and Radiating Sunburst Rays as the full palette logic.',
    'Repeat Heroic Condensed Sans as a recognizable wayfinding signature.',
    'Keep borders and radii exactly as authored: 3px solid #141414 // Radius: 0px // 8px solid black block offset.',
    'Use tabular numerics for all telemetry, indices and timestamps.',
  ],
  dontRules: [
    'Do not import generic SaaS gloss, blur or default indigo gradients.',
    'Do not round every corner; the four-corner radii are part of the identity.',
    'Do not use Radiating Sunburst Rays for body text or large background fills.',
    'Do not exceed the authored border weight or shadow depth.',
  ],
  iconography: 'Stroke 2.75px with butt caps and miter joins; square framing, accent-filled.',
};

export const agitprop = definePreset({
  id: 'agitprop',
  number: '17',
  name: '17. Soviet Space Propaganda / Agitprop',
  era: '1957-1975',
  kicker: 'КОСМОС // SPUTNIK ORBIT 1957',
  headline: 'FORWARD TO THE STARS',
  subline:
    'Dynamic radiating sunburst rays, monumental crimson red, aged ochre newsprint, stark charcoal silhouettes, and heroic condensed poster typography.',
  motifs: [
    'Monumental Crimson #D92323',
    'Radiating Sunburst Rays',
    'Aged Ochre Paper',
    'Heroic Condensed Sans',
  ],
  editorial: {
    kicker: 'COSMISM & POSTER ART',
    title: 'Monumental Graphics of the Space Race',
    excerpt:
      'Constructivist diagonal energy merged with mid-century cosmic optimism in lithographed posters celebrating orbital flight.',
  },
  fontsLabel: 'Oswald + Space Grotesk',
  rulesLabel: '3px solid #141414 // Radius: 0px // 8px solid black block offset',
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
      page: '#EFE2C4',
      surface: '#F7EED8',
      surfaceAlt: '#E5CE9E',
      inset: '#141414',
      textPrimary: '#141414',
      textSecondary: '#991B1B',
      textInverse: '#F7EED8',
      accentPrimary: '#D92323',
      accentSecondary: '#141414',
      accentHighlight: '#EAB308',
      border: '#141414',
    },
    geometry: {
      card: {
        radius: corners('0px', '0px', '0px', '0px'),
        shadow: '8px 8px 0 #141414',
        borderWidth: '3px',
        borderStyle: 'solid',
      },
      buttonPrimary: {
        radius: corners('0px', '0px', '0px', '0px'),
        shadow: '4px 4px 0 #141414',
        borderWidth: '3px',
        borderStyle: 'solid',
      },
      buttonSecondary: {
        radius: corners('0px', '0px', '0px', '0px'),
        shadow: '4px 4px 0 #141414',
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
      display: "'Oswald', sans-serif",
      body: "'Space Grotesk', sans-serif",
      mono: "'IBM Plex Mono', monospace",
      headlineTransform: 'uppercase',
      headlineTracking: '0.02em',
      headlineWeight: '700',
      transitionSpeed: '160ms',
    },
    texture: {
      kind: 'conic',
      opacity: 0.24,
      color: '#D92323',
      scale: '40px',
    },
  },
  imageTreatment: {
    cssFilter: 'saturate(1.2) contrast(1.1)',
    mixBlendMode: 'hard-light',
    overlay: 'halftone',
    overlayOpacity: 0.26,
    overlays: true,
  },
  ornament: ornamentById('constructivist-wedge'),
  aiDirectives: ai,
});
