import { corners, definePreset } from '@/styles/presets/_factory';
import { ornamentById } from '@/styles/presets/ornaments';
import type { AiDirectives } from '@/types/theme';

const ai: AiDirectives = {
  vibe: 'The Financial Broadsheet - Warm salmon-pink newsprint stock, high-contrast editorial serifs, crisp 1px horizontal and vertical column rules, and strict tabular ledger numbers. Treat Salmon Newsprint #FFF1E5 as the governing material and High-Contrast Editorial Serif as the energy source.',
  layoutRules: [
    'Anchor the composition with Top 4px rule / 1px hairlines // Radius: 0px // Zero drop shadow.',
    'Use High-Contrast Editorial Serif only where the interface changes state.',
    'Let 1px Column Rules carry structure, never decoration.',
    'At 1024px collapse to two columns; at 640px stack to one column with 44px controls.',
  ],
  doRules: [
    'Commit to Salmon Newsprint #FFF1E5 and High-Contrast Editorial Serif as the full palette logic.',
    'Repeat Accounting Ledger Rows as a recognizable wayfinding signature.',
    'Keep crisp 1px column hairlines between newspaper columns.',
    'Keep borders and radii exactly as authored: Top 4px rule / 1px hairlines // Radius: 0px // Zero drop shadow.',
    'Use tabular numerics for all telemetry, indices and timestamps.',
  ],
  dontRules: [
    'Do not import generic SaaS gloss, blur or default indigo gradients.',
    'Do not round every corner; the four-corner radii are part of the identity.',
    'Do not use High-Contrast Editorial Serif for body text or large background fills.',
    'Do not exceed the authored border weight or shadow depth.',
  ],
  iconography: 'Stroke 1.5px with butt caps and miter joins; square framing.',
};

export const broadsheet = definePreset({
  id: 'broadsheet',
  number: '13',
  name: '13. Newspaper Broadsheet & Financial Ledger',
  era: '1888-Present',
  kicker: 'LONDON & ZÜRICH // FINAL EDITION',
  headline: 'The Financial Broadsheet',
  subline:
    'Warm salmon-pink newsprint stock, high-contrast editorial serifs, crisp 1px horizontal and vertical column rules, and strict tabular ledger numbers.',
  motifs: [
    'Salmon Newsprint #FFF1E5',
    'High-Contrast Editorial Serif',
    '1px Column Rules',
    'Accounting Ledger Rows',
  ],
  editorial: {
    kicker: 'MARKETS & MONETARY POLICY',
    title: 'Authority Through Typographic Density',
    excerpt:
      'Distinctive salmon-tinted paper originally reduced printing costs in 1893 while instantly distinguishing financial broadsheets on crowded newsstands.',
  },
  fontsLabel: 'Playfair Display + IBM Plex Mono',
  rulesLabel: 'Top 4px rule / 1px hairlines // Radius: 0px // Zero drop shadow',
  iconStyle: {
    stroke: 1.5,
    cap: 'butt',
    join: 'miter',
    frame: 'square',
    fillAccent: false,
    glow: 'none',
  },
  polarity: 'light',
  tokens: {
    colors: {
      page: '#FFF1E5',
      surface: '#FFF7F0',
      surfaceAlt: '#F5E2D3',
      inset: '#1A1817',
      textPrimary: '#1A1817',
      textSecondary: '#544D48',
      textInverse: '#FFF1E5',
      accentPrimary: '#990F3D',
      accentSecondary: '#0D7680',
      accentHighlight: '#0D7680',
      border: '#1A1817',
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
      display: "'Playfair Display', serif",
      body: "'Source Serif 4', 'Playfair Display', serif",
      mono: "'IBM Plex Mono', monospace",
      headlineTransform: 'none',
      headlineTracking: '-0.02em',
      headlineWeight: '900',
      transitionSpeed: '160ms',
    },
    texture: {
      kind: 'paper',
      opacity: 0.16,
      color: '#8A7360',
      scale: '140px',
    },
  },
  imageTreatment: {
    cssFilter: 'sepia(0.2) saturate(0.8) contrast(1.08)',
    mixBlendMode: 'multiply',
    overlay: 'halftone',
    overlayOpacity: 0.28,
    overlays: true,
  },
  ornament: ornamentById('broadsheet-masthead'),
  aiDirectives: ai,
});
