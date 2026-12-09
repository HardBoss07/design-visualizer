import { corners, definePreset } from '@/styles/presets/_factory';
import { ornamentById } from '@/styles/presets/ornaments';
import type { AiDirectives } from '@/types/theme';

const ai: AiDirectives = {
  vibe: 'Codex Illuminatus - Warm calfskin vellum parchment, burnished gold leaf double-rules, vermilion rubrication ink, ultramarine lapis accents, and Gothic blackletter script. Treat Calfskin Vellum #F3E7C8 as the governing material and Burnished Gold Leaf as the energy source.',
  layoutRules: [
    'Anchor the composition with 2px solid #C59B27 // Double inset gold leaf border // Vellum tint.',
    'Use Burnished Gold Leaf only where the interface changes state.',
    'Let Vermilion Rubrication carry structure, never decoration.',
    'At 1024px collapse to two columns; at 640px stack to one column with 44px controls.',
  ],
  doRules: [
    'Commit to Calfskin Vellum #F3E7C8 and Burnished Gold Leaf as the full palette logic.',
    'Repeat Gothic Blackletter as a recognizable wayfinding signature.',
    'Keep borders and radii exactly as authored: 2px solid #C59B27 // Double inset gold leaf border // Vellum tint.',
    'Use tabular numerics for all telemetry, indices and timestamps.',
  ],
  dontRules: [
    'Do not import generic SaaS gloss, blur or default indigo gradients.',
    'Do not round every corner; the four-corner radii are part of the identity.',
    'Do not use Burnished Gold Leaf for body text or large background fills.',
    'Do not exceed the authored border weight or shadow depth.',
  ],
  iconography:
    'Stroke 1.75px with round caps and round joins; dial framing, rgba(197,155,39,0.4) glow, accent-filled.',
};

export const medieval = definePreset({
  id: 'medieval',
  number: '16',
  name: '16. Illuminated Medieval Manuscript',
  era: '12th-15th Century',
  kicker: 'SCRIPTORIUM // FOLIO XII VERSO',
  headline: 'Codex Illuminatus',
  subline:
    'Warm calfskin vellum parchment, burnished gold leaf double-rules, vermilion rubrication ink, ultramarine lapis accents, and Gothic blackletter script.',
  motifs: [
    'Calfskin Vellum #F3E7C8',
    'Burnished Gold Leaf',
    'Vermilion Rubrication',
    'Gothic Blackletter',
  ],
  editorial: {
    kicker: 'MONASTIC SCRIPTORIUM',
    title: 'Gold Leaf & Lapis Lazuli on Vellum',
    excerpt:
      'Medieval scribes combined iron-gall ink calligraphy with hammered gold leaf initials that caught candlelight as pages turned.',
  },
  fontsLabel: 'UnifrakturMaguntia + Cormorant Garamond',
  rulesLabel: '2px solid #C59B27 // Double inset gold leaf border // Vellum tint',
  iconStyle: {
    stroke: 1.75,
    cap: 'round',
    join: 'round',
    frame: 'dial',
    fillAccent: true,
    glow: 'rgba(197,155,39,0.4)',
  },
  polarity: 'light',
  tokens: {
    colors: {
      page: '#E7D5AE',
      surface: '#F7EED6',
      surfaceAlt: '#EADAB7',
      inset: '#2C1810',
      textPrimary: '#24150E',
      textSecondary: '#6B2D1A',
      textInverse: '#F5D061',
      accentPrimary: '#B91C1C',
      accentSecondary: '#1E3A8A',
      accentHighlight: '#D97706',
      border: '#C59B27',
    },
    geometry: {
      card: {
        radius: corners('6px', '6px', '6px', '6px'),
        shadow: '0 2px 0 rgba(45, 26, 12, 0.25)',
        borderWidth: '3px',
        borderStyle: 'double',
      },
      buttonPrimary: {
        radius: corners('4px', '4px', '4px', '4px'),
        shadow: '0 3px 0 #78350F',
        borderWidth: '2px',
        borderStyle: 'solid',
      },
      buttonSecondary: {
        radius: corners('4px', '4px', '4px', '4px'),
        shadow: '0 3px 0 #78350F',
        borderWidth: '2px',
        borderStyle: 'solid',
      },
      badge: {
        radius: corners('2px', '2px', '2px', '2px'),
        shadow: 'none',
        borderWidth: '2px',
        borderStyle: 'solid',
      },
      input: {
        radius: corners('2px', '2px', '2px', '2px'),
        shadow: 'none',
        borderWidth: '2px',
        borderStyle: 'solid',
      },
    },
    typography: {
      display: "'UnifrakturMaguntia', serif",
      body: "'Cormorant Garamond', serif",
      mono: "'Courier Prime', monospace",
      headlineTransform: 'none',
      headlineTracking: '0.01em',
      headlineWeight: '400',
      transitionSpeed: '240ms',
    },
    texture: {
      kind: 'paper',
      opacity: 0.22,
      color: '#8A6A3A',
      scale: '140px',
    },
  },
  imageTreatment: {
    cssFilter: 'sepia(0.14) saturate(0.7) contrast(1.04)',
    mixBlendMode: 'multiply',
    overlay: 'paper',
    overlayOpacity: 0.34,
    overlays: true,
  },
  ornament: ornamentById('rubric-dropcap'),
  aiDirectives: ai,
});
