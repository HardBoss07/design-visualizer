import { corners, definePreset } from '@/styles/presets/_factory';
import { ornamentById } from '@/styles/presets/ornaments';
import type { AiDirectives } from '@/types/theme';

const ai: AiDirectives = {
  vibe: 'E-Ink Calm Tech - Zero-glare warm paper-white (#F4F1EA), deep charcoal micro-capsule ink (#1A1A1A), zero shadows, zero gradients, and instant 0ms state transitions. Treat Warm Paper #F4F1EA as the governing material and Charcoal Ink #1A1A1A as the energy source.',
  layoutRules: [
    'Anchor the composition with 2px solid #1A1A1A // Radius: 4px // Zero drop shadow, 0ms motion.',
    'Use Charcoal Ink #1A1A1A only where the interface changes state.',
    'Let Zero Shadows or Gradients carry structure, never decoration.',
    'At 1024px collapse to two columns; at 640px stack to one column with 44px controls.',
  ],
  doRules: [
    'Commit to Warm Paper #F4F1EA and Charcoal Ink #1A1A1A as the full palette logic.',
    'Repeat Instant 0ms Refresh as a recognizable wayfinding signature.',
    'Frame full-bleed images with a torn deckle crop on one edge.',
    'Keep borders and radii exactly as authored: 2px solid #1A1A1A // Radius: 4px // Zero drop shadow, 0ms motion.',
    'Use tabular numerics for all telemetry, indices and timestamps.',
  ],
  dontRules: [
    'Do not import generic SaaS gloss, blur or default indigo gradients.',
    'Do not round every corner; the four-corner radii are part of the identity.',
    'Do not use Charcoal Ink #1A1A1A for body text or large background fills.',
    'Do not exceed the authored border weight or shadow depth.',
  ],
  iconography: 'Stroke 2px with round caps and round joins; square framing.',
};

export const eink = definePreset({
  id: 'eink',
  number: '38',
  name: '38. E-Ink & Paperlike Calm Tech',
  era: '2007-Present',
  kicker: 'REFLECTIVE DISPLAY // 300 PPI',
  headline: 'E-Ink Calm Tech',
  subline:
    'Zero-glare warm paper-white (#F4F1EA), deep charcoal micro-capsule ink (#1A1A1A), zero shadows, zero gradients, and instant 0ms state transitions.',
  motifs: [
    'Warm Paper #F4F1EA',
    'Charcoal Ink #1A1A1A',
    'Zero Shadows or Gradients',
    'Instant 0ms Refresh',
  ],
  editorial: {
    kicker: 'KINDLE & DAYLIGHT COMPUTER',
    title: 'Ambient Computing Without Eye Strain',
    excerpt:
      'Reflective electrophoretic ink mimics physical paper under direct sunlight, eliminating backlight flicker and motion-induced distraction.',
  },
  fontsLabel: 'Cormorant Garamond + IBM Plex Mono',
  rulesLabel: '2px solid #1A1A1A // Radius: 4px // Zero drop shadow, 0ms motion',
  iconStyle: {
    stroke: 2,
    cap: 'round',
    join: 'round',
    frame: 'square',
    fillAccent: false,
    glow: 'none',
  },
  polarity: 'light',
  ornament: ornamentById('eink-folio-mark'),
  tokens: {
    colors: {
      page: '#F4F1EA',
      surface: '#F8F6F0',
      surfaceAlt: '#EAE5D9',
      inset: '#1A1A1A',
      textPrimary: '#1A1A1A',
      textSecondary: '#45433E',
      textInverse: '#F4F1EA',
      accentPrimary: '#1A1A1A',
      accentSecondary: '#45433E',
      accentHighlight: '#F4F1EA',
      border: '#1A1A1A',
      success: '#3F5F4A',
      warning: '#6B5A2E',
      danger: '#7A3A34',
    },
    geometry: {
      card: {
        radius: corners('6px', '6px', '6px', '6px'),
        shadow: 'none',
        borderWidth: '2px',
        borderStyle: 'solid',
      },
      buttonPrimary: {
        radius: corners('4px', '4px', '4px', '4px'),
        shadow: 'none',
        borderWidth: '2px',
        borderStyle: 'solid',
      },
      buttonSecondary: {
        radius: corners('4px', '4px', '4px', '4px'),
        shadow: 'none',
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
      display: "'Cormorant Garamond', serif",
      body: "'Inter', sans-serif",
      mono: "'IBM Plex Mono', monospace",
      headlineTransform: 'none',
      headlineTracking: '-0.01em',
      headlineWeight: '700',
      transitionSpeed: '0ms',
    },
    texture: {
      kind: 'paper',
      opacity: 0.12,
      color: '#1A1A1A',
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
  aiDirectives: ai,
});
