import { corners, definePreset } from '@/styles/presets/_factory';
import { ornamentById } from '@/styles/presets/ornaments';
import type { AiDirectives } from '@/types/theme';

const ai: AiDirectives = {
  vibe: 'SOLARI DEPARTURES - Matte charcoal split-flap tiles bisected by a crisp horizontal mechanical hinge crease, high-contrast white condensed type, and golden status flags. Treat Matte Charcoal Flap Tiles as the governing material and Horizontal Split Crease as the energy source.',
  layoutRules: [
    'Anchor the composition with 2px solid #3F3F46 // Radius: 4px // Horizontal split-flap seam.',
    'Use Horizontal Split Crease only where the interface changes state.',
    'Let White Condensed Grotesk carry structure, never decoration.',
    'At 1024px collapse to two columns; at 640px stack to one column with 44px controls.',
  ],
  doRules: [
    'Commit to Matte Charcoal Flap Tiles and Horizontal Split Crease as the full palette logic.',
    'Repeat Solari Mechanical Rhythm as a recognizable wayfinding signature.',
    'Cut a center hinge shadow line through every split-flap character cell.',
    'Keep borders and radii exactly as authored: 2px solid #3F3F46 // Radius: 4px // Horizontal split-flap seam.',
    'Use tabular numerics for all telemetry, indices and timestamps.',
  ],
  dontRules: [
    'Do not import generic SaaS gloss, blur or default indigo gradients.',
    'Do not round every corner; the four-corner radii are part of the identity.',
    'Do not use Horizontal Split Crease for body text or large background fills.',
    'Do not exceed the authored border weight or shadow depth.',
  ],
  iconography: 'Stroke 2.25px with butt caps and miter joins; square framing, accent-filled.',
};

export const splitflap = definePreset({
  id: 'splitflap',
  number: '37',
  name: '37. Flip-Dot / Split-Flap Departure Board',
  era: '1956-1990s',
  kicker: 'TRACK 04 // ZÜRICH HB // ON TIME',
  headline: 'SOLARI DEPARTURES',
  subline:
    'Matte charcoal split-flap tiles bisected by a crisp horizontal mechanical hinge crease, high-contrast white condensed type, and golden status flags.',
  motifs: [
    'Matte Charcoal Flap Tiles',
    'Horizontal Split Crease',
    'White Condensed Grotesk',
    'Solari Mechanical Rhythm',
  ],
  editorial: {
    kicker: 'SOLARI DI UDINE',
    title: 'The Kinetic Clatter of Transit Halls',
    excerpt:
      'Electromechanical split-flap displays flip dozens of printed PVC leaves in rapid succession, creating an unmistakable acoustic wave across terminals.',
  },
  fontsLabel: 'Oswald + IBM Plex Mono',
  rulesLabel: '2px solid #3F3F46 // Radius: 4px // Horizontal split-flap seam',
  iconStyle: {
    stroke: 2.25,
    cap: 'butt',
    join: 'miter',
    frame: 'square',
    fillAccent: true,
    glow: 'none',
  },
  polarity: 'dark',
  ornament: ornamentById('splitflap-header'),
  tokens: {
    colors: {
      page: '#121214',
      surface: '#1C1C1F',
      surfaceAlt: '#27272B',
      inset: '#09090B',
      textPrimary: '#F4F4F5',
      textSecondary: '#FACC15',
      textInverse: '#F4F4F5',
      accentPrimary: '#EAB308',
      accentSecondary: '#F4F4F5',
      accentHighlight: '#FACC15',
      border: '#3F3F46',
    },
    geometry: {
      card: {
        radius: corners('6px', '6px', '6px', '6px'),
        shadow: '0 6px 0 #09090B',
        borderWidth: '2px',
        borderStyle: 'solid',
      },
      buttonPrimary: {
        radius: corners('4px', '4px', '4px', '4px'),
        shadow: '0 3px 0 #09090B',
        borderWidth: '2px',
        borderStyle: 'solid',
      },
      buttonSecondary: {
        radius: corners('4px', '4px', '4px', '4px'),
        shadow: '0 3px 0 #09090B',
        borderWidth: '2px',
        borderStyle: 'solid',
      },
      badge: {
        radius: corners('3px', '3px', '3px', '3px'),
        shadow: 'none',
        borderWidth: '2px',
        borderStyle: 'solid',
      },
      input: {
        radius: corners('3px', '3px', '3px', '3px'),
        shadow: 'none',
        borderWidth: '2px',
        borderStyle: 'solid',
      },
    },
    typography: {
      display: "'Oswald', sans-serif",
      body: "'IBM Plex Mono', monospace",
      mono: "'IBM Plex Mono', monospace",
      headlineTransform: 'uppercase',
      headlineTracking: '0.06em',
      headlineWeight: '700',
      transitionSpeed: '140ms',
    },
    texture: {
      kind: 'scanlines',
      opacity: 0.12,
      color: '#F4F4F5',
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
  aiDirectives: ai,
});
