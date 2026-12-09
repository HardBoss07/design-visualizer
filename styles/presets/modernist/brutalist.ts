import { corners, definePreset } from '@/styles/presets/_factory';
import { ornamentById } from '@/styles/presets/ornaments';
import type { AiDirectives } from '@/types/theme';

const ai: AiDirectives = {
  vibe: 'RAW CONCRETE - Speckled board-formed concrete gray, massive ultra-bold grotesque typography, stark monochrome contrast, and heavy 4px structural black slabs. Treat Board-Formed Concrete as the governing material and Ultra-Bold Grotesque as the energy source.',
  layoutRules: [
    'Anchor the composition with 4px solid #0E0E0E // Radius: 0px // 10px solid black monolith offset.',
    'Use Ultra-Bold Grotesque only where the interface changes state.',
    'Let 4px Solid Black Slabs carry structure, never decoration.',
    'At 1024px collapse to two columns; at 640px stack to one column with 44px controls.',
  ],
  doRules: [
    'Commit to Board-Formed Concrete and Ultra-Bold Grotesque as the full palette logic.',
    'Repeat Stark Monochrome as a recognizable wayfinding signature.',
    'Keep borders and radii exactly as authored: 4px solid #0E0E0E // Radius: 0px // 10px solid black monolith offset.',
    'Use tabular numerics for all telemetry, indices and timestamps.',
  ],
  dontRules: [
    'Do not import generic SaaS gloss, blur or default indigo gradients.',
    'Do not round every corner; the four-corner radii are part of the identity.',
    'Do not use Ultra-Bold Grotesque for body text or large background fills.',
    'Do not exceed the authored border weight or shadow depth.',
  ],
  iconography: 'Stroke 3px with butt caps and miter joins; square framing, accent-filled.',
};

export const brutalist = definePreset({
  id: 'brutalist',
  number: '40',
  name: '40. Brutalist Concrete & Monolith',
  era: '1950s-1970s',
  kicker: 'BÉTON BRUT // MONOLITH 40',
  headline: 'RAW CONCRETE',
  subline:
    'Speckled board-formed concrete gray, massive ultra-bold grotesque typography, stark monochrome contrast, and heavy 4px structural black slabs.',
  motifs: [
    'Board-Formed Concrete',
    'Ultra-Bold Grotesque',
    '4px Solid Black Slabs',
    'Stark Monochrome',
  ],
  editorial: {
    kicker: 'LE CORBUSIER & TADAO ANDO',
    title: 'Unapologetic Structural Mass',
    excerpt:
      'Béton brut leaves the timber formwork scars visible in poured concrete, celebrating raw material honesty and monumental shadow.',
  },
  fontsLabel: 'Inter (Black 900) + IBM Plex Mono',
  rulesLabel: '4px solid #0E0E0E // Radius: 0px // 10px solid black monolith offset',
  iconStyle: {
    stroke: 3,
    cap: 'butt',
    join: 'miter',
    frame: 'square',
    fillAccent: true,
    glow: 'none',
  },
  polarity: 'light',
  tokens: {
    colors: {
      page: '#B8B8B4',
      surface: '#CECEC9',
      surfaceAlt: '#A3A39E',
      inset: '#0E0E0E',
      textPrimary: '#0E0E0E',
      textSecondary: '#2E2E2C',
      textInverse: '#F2F2EE',
      accentPrimary: '#0E0E0E',
      accentSecondary: '#454542',
      accentHighlight: '#F2F2EE',
      border: '#0E0E0E',
    },
    geometry: {
      card: {
        radius: corners('0px', '0px', '0px', '0px'),
        shadow: '10px 10px 0 #0E0E0E',
        borderWidth: '4px',
        borderStyle: 'solid',
      },
      buttonPrimary: {
        radius: corners('0px', '0px', '0px', '0px'),
        shadow: '4px 4px 0 #0E0E0E',
        borderWidth: '4px',
        borderStyle: 'solid',
      },
      buttonSecondary: {
        radius: corners('0px', '0px', '0px', '0px'),
        shadow: '4px 4px 0 #0E0E0E',
        borderWidth: '4px',
        borderStyle: 'solid',
      },
      badge: {
        radius: corners('0px', '0px', '0px', '0px'),
        shadow: 'none',
        borderWidth: '4px',
        borderStyle: 'solid',
      },
      input: {
        radius: corners('0px', '0px', '0px', '0px'),
        shadow: 'none',
        borderWidth: '4px',
        borderStyle: 'solid',
      },
    },
    typography: {
      display: "'Inter', sans-serif",
      body: "'IBM Plex Mono', monospace",
      mono: "'IBM Plex Mono', monospace",
      headlineTransform: 'uppercase',
      headlineTracking: '-0.05em',
      headlineWeight: '900',
      transitionSpeed: '140ms',
    },
    texture: {
      kind: 'stipple',
      opacity: 0.24,
      color: '#0E0E0E',
      scale: '17px',
    },
  },
  imageTreatment: {
    cssFilter: 'grayscale(1) contrast(1.22)',
    mixBlendMode: 'multiply',
    overlay: 'stipple',
    overlayOpacity: 0.2,
    overlays: true,
  },
  ornament: ornamentById('form-tie'),
  aiDirectives: ai,
});
