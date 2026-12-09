import { corners, definePreset } from '@/styles/presets/_factory';
import type { AiDirectives } from '@/types/theme';

const ai: AiDirectives = {
  vibe: 'THERMAL POS RECEIPT - Crisp white thermal receipt paper, dashed tear-off dividers, dot-matrix POS printer typography, itemized SKU columns, and faded charcoal thermal ink. Treat Thermal Roll White as the governing material and Dashed Tear-Off Rules as the energy source.',
  layoutRules: [
    'Anchor the composition with 2px dashed #374151 // Radius: 0px // Thermal paper roll style.',
    'Use Dashed Tear-Off Rules only where the interface changes state.',
    'Let Dot-Matrix POS Font carry structure, never decoration.',
    'At 1024px collapse to two columns; at 640px stack to one column with 44px controls.',
  ],
  doRules: [
    'Commit to Thermal Roll White and Dashed Tear-Off Rules as the full palette logic.',
    'Repeat Itemized SKU Ledger as a recognizable wayfinding signature.',
    'Separate line items with thermal dashed rules, never solid dividers.',
    'Keep borders and radii exactly as authored: 2px dashed #374151 // Radius: 0px // Thermal paper roll style.',
    'Use tabular numerics for all telemetry, indices and timestamps.',
  ],
  dontRules: [
    'Do not import generic SaaS gloss, blur or default indigo gradients.',
    'Do not round every corner; the four-corner radii are part of the identity.',
    'Do not use Dashed Tear-Off Rules for body text or large background fills.',
    'Do not exceed the authored border weight or shadow depth.',
  ],
  iconography: 'Stroke 1.75px with square caps and miter joins; square framing.',
};

export const receipt = definePreset({
  id: 'receipt',
  number: '56',
  name: '56. Supermarket Receipt / Thermal POS Printout',
  era: '1980s-Present',
  kicker: 'REG #04 // CASHIER: 019 // THANK YOU',
  headline: 'THERMAL POS RECEIPT',
  subline:
    'Crisp white thermal receipt paper, dashed tear-off dividers, dot-matrix POS printer typography, itemized SKU columns, and faded charcoal thermal ink.',
  motifs: [
    'Thermal Roll White',
    'Dashed Tear-Off Rules',
    'Dot-Matrix POS Font',
    'Itemized SKU Ledger',
  ],
  editorial: {
    kicker: 'POINT-OF-SALE EPHEMERA',
    title: 'Everyday Transactions on Heat-Sensitive Paper',
    excerpt:
      'Thermal printheads burn dark charcoal characters directly onto coated paper rolls without ink ribbons, creating ubiquitous everyday records.',
  },
  fontsLabel: 'VT323 + Courier Prime',
  rulesLabel: '2px dashed #374151 // Radius: 0px // Thermal paper roll style',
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
      page: '#D1D5DB',
      surface: '#FAFAFA',
      surfaceAlt: '#F3F4F6',
      inset: '#1F2937',
      textPrimary: '#1F2937',
      textSecondary: '#4B5563',
      textInverse: '#FAFAFA',
      accentPrimary: '#1F2937',
      accentSecondary: '#6B7280',
      accentHighlight: '#1F2937',
      border: '#4B5563',
    },
    geometry: {
      card: {
        radius: corners('0px', '0px', '0px', '0px'),
        shadow: '0 8px 20px rgba(0, 0, 0, 0.12)',
        borderWidth: '2px',
        borderStyle: 'dashed',
      },
      buttonPrimary: {
        radius: corners('0px', '0px', '0px', '0px'),
        shadow: 'none',
        borderWidth: '2px',
        borderStyle: 'dashed',
      },
      buttonSecondary: {
        radius: corners('0px', '0px', '0px', '0px'),
        shadow: 'none',
        borderWidth: '2px',
        borderStyle: 'dashed',
      },
      badge: {
        radius: corners('0px', '0px', '0px', '0px'),
        shadow: 'none',
        borderWidth: '2px',
        borderStyle: 'dashed',
      },
      input: {
        radius: corners('0px', '0px', '0px', '0px'),
        shadow: 'none',
        borderWidth: '2px',
        borderStyle: 'dashed',
      },
    },
    typography: {
      display: "'VT323', monospace",
      body: "'Courier Prime', monospace",
      mono: "'Courier Prime', monospace",
      headlineTransform: 'uppercase',
      headlineTracking: '0.05em',
      headlineWeight: '400',
      transitionSpeed: '140ms',
    },
    texture: {
      kind: 'dots',
      opacity: 0.3,
      color: '#1F2937',
      scale: '6px',
    },
  },
  imageTreatment: {
    cssFilter: 'grayscale(1) contrast(1.32)',
    mixBlendMode: 'multiply',
    overlay: 'halftone',
    overlayOpacity: 0.28,
    overlays: true,
  },
  aiDirectives: ai,
});
