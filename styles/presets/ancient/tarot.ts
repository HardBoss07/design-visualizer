import { corners, definePreset } from '@/styles/presets/_factory';
import { ornamentById } from '@/styles/presets/ornaments';
import type { AiDirectives } from '@/types/theme';

const ai: AiDirectives = {
  vibe: 'Woodcut Arcana - Jet-black relief block ink pressed into antique cream cotton rag paper, fine diagonal hatching lines, Roman numerals, and celestial double borders. Treat Jet Black Block Ink as the governing material and Antique Cotton Rag as the energy source.',
  layoutRules: [
    'Anchor the composition with 2px solid #181411 // Double inset woodcut rule // Hard ink shadow.',
    'Use Antique Cotton Rag only where the interface changes state.',
    'Let Woodcut Hatching carry structure, never decoration.',
    'At 1024px collapse to two columns; at 640px stack to one column with 44px controls.',
  ],
  doRules: [
    'Commit to Jet Black Block Ink and Antique Cotton Rag as the full palette logic.',
    'Repeat Roman Numeral Cartouche as a recognizable wayfinding signature.',
    'Rule a gilded inner hairline inset 8px from every card edge.',
    'Keep borders and radii exactly as authored: 3px double #181411 // Double inset woodcut rule // Hard ink shadow.',
    'Use tabular numerics for all telemetry, indices and timestamps.',
  ],
  dontRules: [
    'Do not import generic SaaS gloss, blur or default indigo gradients.',
    'Do not round every corner; the four-corner radii are part of the identity.',
    'Do not use Antique Cotton Rag for body text or large background fills.',
    'Do not exceed the authored border weight or shadow depth.',
  ],
  iconography: 'Stroke 1.75px with round caps and miter joins; dial framing.',
};

export const tarot = definePreset({
  id: 'tarot',
  number: '20',
  name: '20. Tarot & Occult Woodcut Engraving',
  era: '15th-19th Century',
  kicker: 'ARCANA MAJOR // XXI - THE WORLD',
  headline: 'Woodcut Arcana',
  subline:
    'Jet-black relief block ink pressed into antique cream cotton rag paper, fine diagonal hatching lines, Roman numerals, and celestial double borders.',
  motifs: [
    'Jet Black Block Ink',
    'Antique Cotton Rag',
    'Woodcut Hatching',
    'Roman Numeral Cartouche',
  ],
  editorial: {
    kicker: 'TAROT DE MARSEILLE',
    title: 'Symbolic Allegory in Relief Print',
    excerpt:
      'Carved into pearwood blocks and hand-stamped onto rag paper, traditional tarot decks distill archetypes into stark linework.',
  },
  fontsLabel: 'Cinzel + Cormorant Garamond',
  rulesLabel: '2px solid #181411 // Double inset woodcut rule // Hard ink shadow',
  iconStyle: {
    stroke: 1.75,
    cap: 'round',
    join: 'miter',
    frame: 'dial',
    fillAccent: false,
    glow: 'none',
  },
  polarity: 'light',
  tokens: {
    colors: {
      page: '#E8DEC8',
      surface: '#F4ECD8',
      surfaceAlt: '#E2D5B7',
      inset: '#181411',
      textPrimary: '#181411',
      textSecondary: '#4A3F35',
      textInverse: '#F4ECD8',
      accentPrimary: '#181411',
      accentSecondary: '#854D0E',
      accentHighlight: '#CA8A04',
      border: '#181411',
    },
    geometry: {
      card: {
        radius: corners('6px', '6px', '6px', '6px'),
        shadow: '6px 6px 0 #181411',
        borderWidth: '3px',
        borderStyle: 'double',
      },
      buttonPrimary: {
        radius: corners('4px', '4px', '4px', '4px'),
        shadow: '3px 3px 0 #181411',
        borderWidth: '2px',
        borderStyle: 'solid',
      },
      buttonSecondary: {
        radius: corners('4px', '4px', '4px', '4px'),
        shadow: '3px 3px 0 #181411',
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
      display: "'Cinzel', serif",
      body: "'Cormorant Garamond', serif",
      mono: "'Courier Prime', monospace",
      headlineTransform: 'uppercase',
      headlineTracking: '0.06em',
      headlineWeight: '800',
      transitionSpeed: '200ms',
    },
    texture: {
      kind: 'stipple',
      opacity: 0.12,
      color: '#181411',
      scale: '3px',
    },
  },
  imageTreatment: {
    cssFilter: 'sepia(0.14) saturate(0.7) contrast(1.04)',
    mixBlendMode: 'multiply',
    overlay: 'paper',
    overlayOpacity: 0.34,
    overlays: true,
  },
  ornament: ornamentById('tarot-arcana-frame'),
  aiDirectives: ai,
});
