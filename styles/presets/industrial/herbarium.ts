import { corners, definePreset } from '@/styles/presets/_factory';
import { ornamentById } from '@/styles/presets/ornaments';
import type { AiDirectives } from '@/types/theme';

const ai: AiDirectives = {
  vibe: 'Herbarium Catalog - Pressed cotton herbarium mounting sheets, sepia iron-gall ink borders, Latin binomial taxonomy tags, and muted sage botanical accents. Treat Cotton Mounting Sheet as the governing material and Sepia Iron-Gall Ink as the energy source.',
  layoutRules: [
    'Anchor the composition with 1px solid #4A3F2F // Radius: 2px // Catalog specimen grid.',
    'Use Sepia Iron-Gall Ink only where the interface changes state.',
    'Let Latin Taxonomy Tags carry structure, never decoration.',
    'At 1024px collapse to two columns; at 640px stack to one column with 44px controls.',
  ],
  doRules: [
    'Commit to Cotton Mounting Sheet and Sepia Iron-Gall Ink as the full palette logic.',
    'Repeat Pressed Sage Green as a recognizable wayfinding signature.',
    'Hinge each specimen with two linen mounting-tape corners.',
    'Keep borders and radii exactly as authored: 1px solid #4A3F2F // Radius: 2px // Catalog specimen grid.',
    'Use tabular numerics for all telemetry, indices and timestamps.',
  ],
  dontRules: [
    'Do not import generic SaaS gloss, blur or default indigo gradients.',
    'Do not round every corner; the four-corner radii are part of the identity.',
    'Do not use Sepia Iron-Gall Ink for body text or large background fills.',
    'Do not exceed the authored border weight or shadow depth.',
  ],
  iconography: 'Stroke 1.5px with round caps and round joins; square framing.',
};

export const herbarium = definePreset({
  id: 'herbarium',
  number: '21',
  name: '21. Botanical Herbarium & Apothecary Label',
  era: '18th-19th Century',
  kicker: 'FLORA HELVETICA // SPECIMEN No. 412',
  headline: 'Herbarium Catalog',
  subline:
    'Pressed cotton herbarium mounting sheets, sepia iron-gall ink borders, Latin binomial taxonomy tags, and muted sage botanical accents.',
  motifs: [
    'Cotton Mounting Sheet',
    'Sepia Iron-Gall Ink',
    'Latin Taxonomy Tags',
    'Pressed Sage Green',
  ],
  editorial: {
    kicker: 'ROYAL BOTANIC ARCHIVES',
    title: 'Preserving Specimens for Centuries',
    excerpt:
      'Dried botanical specimens mounted with linen tape and annotated in crisp copperplate script form the foundation of plant taxonomy.',
  },
  fontsLabel: 'Cormorant Garamond + Courier Prime',
  rulesLabel: '1px solid #4A3F2F // Radius: 2px // Catalog specimen grid',
  iconStyle: {
    stroke: 1.5,
    cap: 'round',
    join: 'round',
    frame: 'square',
    fillAccent: false,
    glow: 'none',
  },
  polarity: 'light',
  tokens: {
    colors: {
      page: '#EFE9DC',
      surface: '#F9F6EE',
      surfaceAlt: '#E5DEC9',
      inset: '#2F3A2C',
      textPrimary: '#2C241B',
      textSecondary: '#4D5D46',
      textInverse: '#F9F6EE',
      accentPrimary: '#4D5D46',
      accentSecondary: '#8C583A',
      accentHighlight: '#8C583A',
      border: '#5C4E3C',
    },
    geometry: {
      card: {
        radius: corners('2px', '2px', '2px', '2px'),
        shadow: '0 2px 6px rgba(44, 36, 27, 0.08)',
        borderWidth: '1px',
        borderStyle: 'solid',
      },
      buttonPrimary: {
        radius: corners('2px', '2px', '2px', '2px'),
        shadow: 'none',
        borderWidth: '1px',
        borderStyle: 'solid',
      },
      buttonSecondary: {
        radius: corners('2px', '2px', '2px', '2px'),
        shadow: 'none',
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
      display: "'Cormorant Garamond', serif",
      body: "'Cormorant Garamond', serif",
      mono: "'Courier Prime', monospace",
      headlineTransform: 'none',
      headlineTracking: '0em',
      headlineWeight: '700',
      transitionSpeed: '200ms',
    },
    texture: {
      kind: 'paper',
      opacity: 0.18,
      color: '#5C4E3C',
      scale: '120px',
    },
  },
  imageTreatment: {
    cssFilter: 'sepia(0.14) saturate(0.7) contrast(1.04)',
    mixBlendMode: 'multiply',
    overlay: 'paper',
    overlayOpacity: 0.34,
    overlays: true,
  },
  ornament: ornamentById('botanical-specimen-tag'),
  aiDirectives: ai,
});
