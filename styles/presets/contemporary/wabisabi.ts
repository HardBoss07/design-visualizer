import { corners, definePreset } from '@/styles/presets/_factory';
import { ornamentById } from '@/styles/presets/ornaments';
import type { AiDirectives } from '@/types/theme';

const ai: AiDirectives = {
  vibe: 'Wabi-Sabi Craft - Unbleached linen and warm stoneware clay tones, organic deckled edges, vermilion hanko stamp accents, and unhurried literary serif typography. Treat Unbleached Linen #EAE2D3 as the governing material and Organic Asymmetric Edges as the energy source.',
  layoutRules: [
    'Anchor the composition with 1px solid #8C7A65 // Organic asymmetric border-radius // Soft warm shadow.',
    'Use Organic Asymmetric Edges only where the interface changes state.',
    'Let Vermilion Hanko Seal carry structure, never decoration.',
    'At 1024px collapse to two columns; at 640px stack to one column with 44px controls.',
  ],
  doRules: [
    'Commit to Unbleached Linen #EAE2D3 and Organic Asymmetric Edges as the full palette logic.',
    'Repeat Literary Editorial Serif as a recognizable wayfinding signature.',
    'Keep borders and radii exactly as authored: 1px solid #8C7A65 // Organic asymmetric border-radius // Soft warm shadow.',
    'Use tabular numerics for all telemetry, indices and timestamps.',
  ],
  dontRules: [
    'Do not import generic SaaS gloss, blur or default indigo gradients.',
    'Do not round every corner; the four-corner radii are part of the identity.',
    'Do not use Organic Asymmetric Edges for body text or large background fills.',
    'Do not exceed the authored border weight or shadow depth.',
  ],
  iconography: 'Stroke 1.6px with round caps and round joins; circle framing.',
};

export const wabisabi = definePreset({
  id: 'wabisabi',
  number: '41',
  name: '41. Wabi-Sabi & Organic Craft',
  era: '15th Century-Present',
  kicker: '侘寂 // HANDMADE WASHI & CLAY',
  headline: 'Wabi-Sabi Craft',
  subline:
    'Unbleached linen and warm stoneware clay tones, organic deckled edges, vermilion hanko stamp accents, and unhurried literary serif typography.',
  motifs: [
    'Unbleached Linen #EAE2D3',
    'Organic Asymmetric Edges',
    'Vermilion Hanko Seal',
    'Literary Editorial Serif',
  ],
  editorial: {
    kicker: 'TEA CEREMONY & CERAMICS',
    title: 'Beauty in Impermanence & Asymmetry',
    excerpt:
      'Rather than hiding cracks or uneven glazes, wabi-sabi honors the quiet patina of human hands, natural fibers, and time.',
  },
  fontsLabel: 'Cormorant Garamond + Noto Sans JP',
  rulesLabel: '1px solid #8C7A65 // Organic asymmetric border-radius // Soft warm shadow',
  iconStyle: {
    stroke: 1.6,
    cap: 'round',
    join: 'round',
    frame: 'circle',
    fillAccent: false,
    glow: 'none',
  },
  polarity: 'light',
  tokens: {
    colors: {
      page: '#EAE2D3',
      surface: '#F5EFE4',
      surfaceAlt: '#DFD3C0',
      inset: '#382F26',
      textPrimary: '#2E261F',
      textSecondary: '#665748',
      textInverse: '#F5EFE4',
      accentPrimary: '#B83A2D',
      accentSecondary: '#5E6B54',
      accentHighlight: '#D49B4B',
      border: '#9C8973',
    },
    geometry: {
      card: {
        radius: corners('8px', '3px', '6px', '2px'),
        shadow: '0 6px 20px rgba(62, 48, 34, 0.08)',
        borderWidth: '1px',
        borderStyle: 'solid',
      },
      buttonPrimary: {
        radius: corners('12px', '12px', '12px', '12px'),
        shadow: '0 2px 6px rgba(62, 48, 34, 0.12)',
        borderWidth: '1px',
        borderStyle: 'solid',
      },
      buttonSecondary: {
        radius: corners('12px', '12px', '12px', '12px'),
        shadow: '0 2px 6px rgba(62, 48, 34, 0.12)',
        borderWidth: '1px',
        borderStyle: 'solid',
      },
      badge: {
        radius: corners('6px', '6px', '6px', '6px'),
        shadow: 'none',
        borderWidth: '1px',
        borderStyle: 'solid',
      },
      input: {
        radius: corners('6px', '6px', '6px', '6px'),
        shadow: 'none',
        borderWidth: '1px',
        borderStyle: 'solid',
      },
    },
    typography: {
      display: "'Cormorant Garamond', serif",
      body: "'Cormorant Garamond', serif",
      mono: "'IBM Plex Mono', monospace",
      headlineTransform: 'none',
      headlineTracking: '0em',
      headlineWeight: '700',
      transitionSpeed: '280ms',
    },
    texture: {
      kind: 'paper',
      opacity: 0.2,
      color: '#665748',
      scale: '160px',
    },
  },
  imageTreatment: {
    cssFilter: 'sepia(0.14) saturate(0.7) contrast(1.04)',
    mixBlendMode: 'multiply',
    overlay: 'paper',
    overlayOpacity: 0.34,
    overlays: true,
  },
  ornament: ornamentById('washi-fiber'),
  aiDirectives: ai,
});
