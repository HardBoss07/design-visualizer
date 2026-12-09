import { corners, definePreset } from '@/styles/presets/_factory';
import { ornamentById } from '@/styles/presets/ornaments';
import type { AiDirectives } from '@/types/theme';

const ai: AiDirectives = {
  vibe: 'Archival Cabinet - Deep forest-mahogany backdrop, aged parchment folios, antique brass double-hairline frames, Roman numerals, and scholarly museum catalog typography. Treat Deep Forest Green #18221D as the governing material and Aged Parchment #EFE6D5 as the energy source.',
  layoutRules: [
    'Anchor the composition with 1px solid #B89652 // Double inset brass frame // Deep library shadow.',
    'Use Aged Parchment #EFE6D5 only where the interface changes state.',
    'Let Antique Brass Borders carry structure, never decoration.',
    'At 1024px collapse to two columns; at 640px stack to one column with 44px controls.',
  ],
  doRules: [
    'Commit to Deep Forest Green #18221D and Aged Parchment #EFE6D5 as the full palette logic.',
    'Repeat Classical Roman Numerals as a recognizable wayfinding signature.',
    'Tear parchment section edges with a soft deckle, never a clean crop.',
    'Keep borders and radii exactly as authored: 1px solid #B89652 // Double inset brass frame // Deep library shadow.',
    'Use tabular numerics for all telemetry, indices and timestamps.',
  ],
  dontRules: [
    'Do not import generic SaaS gloss, blur or default indigo gradients.',
    'Do not round every corner; the four-corner radii are part of the identity.',
    'Do not use Aged Parchment #EFE6D5 for body text or large background fills.',
    'Do not exceed the authored border weight or shadow depth.',
  ],
  iconography: 'Stroke 1.5px with round caps and round joins; dial framing.',
};

export const academia = definePreset({
  id: 'academia',
  number: '42',
  name: '42. Dark Academia & Archival Museum',
  era: '18th-19th Century',
  kicker: 'BIBLIOTHECA // SPECIMEN XXIV',
  headline: 'Archival Cabinet',
  subline:
    'Deep forest-mahogany backdrop, aged parchment folios, antique brass double-hairline frames, Roman numerals, and scholarly museum catalog typography.',
  motifs: [
    'Deep Forest Green #18221D',
    'Aged Parchment #EFE6D5',
    'Antique Brass Borders',
    'Classical Roman Numerals',
  ],
  editorial: {
    kicker: 'NATURAL HISTORY ARCHIVE',
    title: 'Curating Rare Folios & Botanicals',
    excerpt:
      'Inspired by 19th-century wunderkammern and wood-paneled rare book reading rooms illuminated by green glass banker’s lamps.',
  },
  fontsLabel: 'Playfair Display + Cormorant Garamond',
  rulesLabel: '1px solid #B89652 // Double inset brass frame // Deep library shadow',
  iconStyle: {
    stroke: 1.5,
    cap: 'round',
    join: 'round',
    frame: 'dial',
    fillAccent: false,
    glow: 'none',
  },
  polarity: 'dark',
  tokens: {
    colors: {
      page: '#18221D',
      surface: '#EFE6D5',
      surfaceAlt: '#E3D6BE',
      inset: '#1C2822',
      textPrimary: '#241C15',
      textSecondary: '#594836',
      textInverse: '#E5C675',
      accentPrimary: '#6E2626',
      accentSecondary: '#234736',
      accentHighlight: '#B89652',
      border: '#B89652',
    },
    geometry: {
      card: {
        radius: corners('4px', '4px', '4px', '4px'),
        shadow: '0 12px 28px rgba(0, 0, 0, 0.45)',
        borderWidth: '2px',
        borderStyle: 'solid',
      },
      buttonPrimary: {
        radius: corners('4px', '4px', '4px', '4px'),
        shadow: '0 3px 8px rgba(0, 0, 0, 0.25)',
        borderWidth: '2px',
        borderStyle: 'solid',
      },
      buttonSecondary: {
        radius: corners('4px', '4px', '4px', '4px'),
        shadow: '0 3px 8px rgba(0, 0, 0, 0.25)',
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
      display: "'Playfair Display', serif",
      body: "'Cormorant Garamond', serif",
      mono: "'Courier Prime', monospace",
      headlineTransform: 'none',
      headlineTracking: '0em',
      headlineWeight: '700',
      transitionSpeed: '240ms',
    },
    texture: {
      kind: 'paper',
      opacity: 0.16,
      color: '#594836',
      scale: '6px',
    },
  },
  imageTreatment: {
    cssFilter: 'sepia(0.14) saturate(0.7) contrast(1.04)',
    mixBlendMode: 'multiply',
    overlay: 'paper',
    overlayOpacity: 0.34,
    overlays: true,
  },
  ornament: ornamentById('library-catalog-stamp'),
  aiDirectives: ai,
});
