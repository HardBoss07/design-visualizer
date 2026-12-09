import { corners, definePreset } from '@/styles/presets/_factory';
import type { AiDirectives } from '@/types/theme';

const ai: AiDirectives = {
  vibe: 'Tactile Hardware - Matte anodized aluminum chassis, micro-perforated speaker grids, high-visibility safety orange encoders, and ultra-crisp 1px technical markings. Treat Anodized Aluminum as the governing material and Safety Orange #FF5500 as the energy source.',
  layoutRules: [
    'Anchor the composition with 1px solid #9FA2AA // Radius: 4px // Anodized inset bevel.',
    'Use Safety Orange #FF5500 only where the interface changes state.',
    'Let Perforated Speaker Grid carry structure, never decoration.',
    'At 1024px collapse to two columns; at 640px stack to one column with 44px controls.',
  ],
  doRules: [
    'Commit to Anodized Aluminum and Safety Orange #FF5500 as the full palette logic.',
    'Repeat 1px Vector Precision as a recognizable wayfinding signature.',
    'Keep borders and radii exactly as authored: 1px solid #9FA2AA // Radius: 4px // Anodized inset bevel.',
    'Use tabular numerics for all telemetry, indices and timestamps.',
  ],
  dontRules: [
    'Do not import generic SaaS gloss, blur or default indigo gradients.',
    'Do not round every corner; the four-corner radii are part of the identity.',
    'Do not use Safety Orange #FF5500 for body text or large background fills.',
    'Do not exceed the authored border weight or shadow depth.',
  ],
  iconography: 'Stroke 1.75px with round caps and round joins; circle framing.',
};

export const tactile = definePreset({
  id: 'tactile',
  number: '02',
  name: '2. Tactile Hardware Minimalism (Braun / TE)',
  era: '1960s & 2010s',
  kicker: 'OP-1 // FIELD UNIT',
  headline: 'Tactile Hardware',
  subline:
    'Matte anodized aluminum chassis, micro-perforated speaker grids, high-visibility safety orange encoders, and ultra-crisp 1px technical markings.',
  motifs: [
    'Anodized Aluminum',
    'Safety Orange #FF5500',
    'Perforated Speaker Grid',
    '1px Vector Precision',
  ],
  editorial: {
    kicker: 'DIETER RAMS FUNCTIONALISM',
    title: 'Less, But Better Engineered',
    excerpt:
      'Every chamfered corner, monospaced label, and recessed rotary cap serves an immediate acoustic or mechanical purpose without ornament.',
  },
  fontsLabel: 'Inter + IBM Plex Mono',
  rulesLabel: '1px solid #9FA2AA // Radius: 4px // Anodized inset bevel',
  iconStyle: {
    stroke: 1.75,
    cap: 'round',
    join: 'round',
    frame: 'circle',
    fillAccent: false,
    glow: 'none',
  },
  polarity: 'light',
  tokens: {
    colors: {
      page: '#D8D9DD',
      surface: '#E6E7EB',
      surfaceAlt: '#CFD1D6',
      inset: '#18181A',
      textPrimary: '#18181A',
      textSecondary: '#52545C',
      textInverse: '#FFFFFF',
      accentPrimary: '#FF5500',
      accentSecondary: '#2B2D33',
      accentHighlight: '#FF5500',
      border: '#9FA2AA',
      success: '#2E7D32',
      danger: '#C62828',
    },
    geometry: {
      card: {
        radius: corners('6px', '6px', '6px', '6px'),
        shadow: '0 2px 0 #A5A7AE',
        borderWidth: '1px',
        borderStyle: 'solid',
      },
      buttonPrimary: {
        radius: corners('4px', '4px', '4px', '4px'),
        shadow: '0 2px 0 #8E9098',
        borderWidth: '1px',
        borderStyle: 'solid',
      },
      buttonSecondary: {
        radius: corners('4px', '4px', '4px', '4px'),
        shadow: '0 2px 0 #8E9098',
        borderWidth: '1px',
        borderStyle: 'solid',
      },
      badge: {
        radius: corners('3px', '3px', '3px', '3px'),
        shadow: 'none',
        borderWidth: '1px',
        borderStyle: 'solid',
      },
      input: {
        radius: corners('3px', '3px', '3px', '3px'),
        shadow: 'none',
        borderWidth: '1px',
        borderStyle: 'solid',
      },
    },
    typography: {
      display: "'Inter', sans-serif",
      body: "'Inter', sans-serif",
      mono: "'IBM Plex Mono', monospace",
      headlineTransform: 'none',
      headlineTracking: '-0.03em',
      headlineWeight: '700',
      transitionSpeed: '160ms',
    },
    texture: {
      kind: 'halftone',
      opacity: 0.2,
      color: '#52545C',
      scale: '8px',
    },
  },
  imageTreatment: {
    cssFilter: 'saturate(0.95) contrast(1.06)',
    mixBlendMode: 'normal',
    overlay: 'dots',
    overlayOpacity: 0.12,
    overlays: true,
  },
  aiDirectives: ai,
});
