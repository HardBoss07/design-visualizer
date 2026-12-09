import { corners, definePreset } from '@/styles/presets/_factory';
import { ornamentById } from '@/styles/presets/ornaments';
import type { AiDirectives } from '@/types/theme';

const ai: AiDirectives = {
  vibe: 'Tokyo Editorial Grid - Crisp gallery white paired with structured hairline specification tables, vertical katakana badges, generous breathing room, and vermilion stamp accents. Treat Gallery White #FAFAFA as the governing material and Vertical Katakana Strip as the energy source.',
  layoutRules: [
    'Anchor the composition with 1px solid #141414 // Vertical writing-mode badge // Crisp grid.',
    'Use Vertical Katakana Strip only where the interface changes state.',
    'Let Spec Table Hairlines carry structure, never decoration.',
    'At 1024px collapse to two columns; at 640px stack to one column with 44px controls.',
  ],
  doRules: [
    'Commit to Gallery White #FAFAFA and Vertical Katakana Strip as the full palette logic.',
    'Repeat Vermilion Hanko Red as a recognizable wayfinding signature.',
    'Set supporting labels in vertical tategaki runs along the right margin.',
    'Keep borders and radii exactly as authored: 1px solid #141414 // Vertical writing-mode badge // Crisp grid.',
    'Use tabular numerics for all telemetry, indices and timestamps.',
  ],
  dontRules: [
    'Do not import generic SaaS gloss, blur or default indigo gradients.',
    'Do not round every corner; the four-corner radii are part of the identity.',
    'Do not use Vertical Katakana Strip for body text or large background fills.',
    'Do not exceed the authored border weight or shadow depth.',
  ],
  iconography: 'Stroke 1.75px with square caps and miter joins; square framing.',
};

export const japanese = definePreset({
  id: 'japanese',
  number: '14',
  name: '14. Japanese Packaging & Editorial Grid',
  era: '1980s-Present',
  kicker: '東京仕様 // MODULAR SPEC 14',
  headline: 'Tokyo Editorial Grid',
  subline:
    'Crisp gallery white paired with structured hairline specification tables, vertical katakana badges, generous breathing room, and vermilion stamp accents.',
  motifs: [
    'Gallery White #FAFAFA',
    'Vertical Katakana Strip',
    'Spec Table Hairlines',
    'Vermilion Hanko Red',
  ],
  editorial: {
    kicker: 'MUJI & POPEYE MAGAZINE',
    title: 'Harmonizing Density and Ma (間)',
    excerpt:
      'Japanese editorial and industrial packaging balances dense technical spec tables with deliberate negative space and bilingual typographic hierarchy.',
  },
  fontsLabel: 'Noto Sans JP + Inter + IBM Plex Mono',
  rulesLabel: '1px solid #141414 // Vertical writing-mode badge // Crisp grid',
  iconStyle: {
    stroke: 1.75,
    cap: 'square',
    join: 'miter',
    frame: 'square',
    fillAccent: false,
    glow: 'none',
  },
  polarity: 'light',
  tokens: {
    colors: {
      page: '#F4F4F2',
      surface: '#FFFFFF',
      surfaceAlt: '#F7F7F5',
      inset: '#141414',
      textPrimary: '#141414',
      textSecondary: '#595959',
      textInverse: '#FFFFFF',
      accentPrimary: '#D62828',
      accentSecondary: '#141414',
      accentHighlight: '#D62828',
      border: '#141414',
    },
    geometry: {
      card: {
        radius: corners('0px', '0px', '0px', '0px'),
        shadow: 'none',
        borderWidth: '1px',
        borderStyle: 'solid',
      },
      buttonPrimary: {
        radius: corners('0px', '0px', '0px', '0px'),
        shadow: 'none',
        borderWidth: '1px',
        borderStyle: 'solid',
      },
      buttonSecondary: {
        radius: corners('0px', '0px', '0px', '0px'),
        shadow: 'none',
        borderWidth: '1px',
        borderStyle: 'solid',
      },
      badge: {
        radius: corners('0px', '0px', '0px', '0px'),
        shadow: 'none',
        borderWidth: '1px',
        borderStyle: 'solid',
      },
      input: {
        radius: corners('0px', '0px', '0px', '0px'),
        shadow: 'none',
        borderWidth: '1px',
        borderStyle: 'solid',
      },
    },
    typography: {
      display: "'Noto Sans JP', 'Inter', sans-serif",
      body: "'Noto Sans JP', 'Inter', sans-serif",
      mono: "'IBM Plex Mono', monospace",
      headlineTransform: 'none',
      headlineTracking: '-0.02em',
      headlineWeight: '900',
      transitionSpeed: '160ms',
    },
    texture: {
      kind: 'none',
      opacity: 0.2,
      color: '#141414',
      scale: '24px',
    },
  },
  imageTreatment: {
    cssFilter: 'contrast(1.06) saturate(0.95)',
    mixBlendMode: 'normal',
    overlay: 'none',
    overlayOpacity: 0,
    overlays: false,
  },
  ornament: ornamentById('tategaki-rule'),
  aiDirectives: ai,
});
