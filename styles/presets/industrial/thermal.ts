import { corners, definePreset } from '@/styles/presets/_factory';
import { ornamentById } from '@/styles/presets/ornaments';
import type { AiDirectives } from '@/types/theme';

const ai: AiDirectives = {
  vibe: 'THERMAL INFRARED - False-color Ironbow thermography spectrum shifting from deep cold ultraviolet-navy through magenta and fiery orange to incandescent white-yellow heat. Treat Ironbow False-Color Spectrum as the governing material and Cold Violet to White-Hot as the energy source.',
  layoutRules: [
    'Anchor the composition with 2px solid #F77F00 // Radius: 4px // Ironbow heat glow.',
    'Use Cold Violet to White-Hot only where the interface changes state.',
    'Let Radiometric Crosshairs carry structure, never decoration.',
    'At 1024px collapse to two columns; at 640px stack to one column with 44px controls.',
  ],
  doRules: [
    'Commit to Ironbow False-Color Spectrum and Cold Violet to White-Hot as the full palette logic.',
    'Repeat Emissivity Telemetry as a recognizable wayfinding signature.',
    'Keep borders and radii exactly as authored: 2px solid #F77F00 // Radius: 4px // Ironbow heat glow.',
    'Use tabular numerics for all telemetry, indices and timestamps.',
  ],
  dontRules: [
    'Do not import generic SaaS gloss, blur or default indigo gradients.',
    'Do not round every corner; the four-corner radii are part of the identity.',
    'Do not use Cold Violet to White-Hot for body text or large background fills.',
    'Do not exceed the authored border weight or shadow depth.',
  ],
  iconography:
    'Stroke 2px with square caps and miter joins; reticle framing, rgba(252,191,73,0.75) glow, accent-filled.',
};

export const thermal = definePreset({
  id: 'thermal',
  number: '49',
  name: '49. Thermal Infrared Camera (FLIR Ironbow)',
  era: 'Thermography',
  kicker: 'FLIR // EMISSIVITY 0.95 // 38.6°C',
  headline: 'THERMAL INFRARED',
  subline:
    'False-color Ironbow thermography spectrum shifting from deep cold ultraviolet-navy through magenta and fiery orange to incandescent white-yellow heat.',
  motifs: [
    'Ironbow False-Color Spectrum',
    'Cold Violet to White-Hot',
    'Radiometric Crosshairs',
    'Emissivity Telemetry',
  ],
  editorial: {
    kicker: 'LONG-WAVE INFRARED OPTICS',
    title: 'Seeing Blackbody Thermal Radiation',
    excerpt:
      'Microbolometer sensors map invisible infrared wavelengths into high-contrast false-color palettes so thermal anomalies stand out immediately.',
  },
  fontsLabel: 'Orbitron + IBM Plex Mono',
  rulesLabel: '2px solid #F77F00 // Radius: 4px // Ironbow heat glow',
  iconStyle: {
    stroke: 2,
    cap: 'square',
    join: 'miter',
    frame: 'reticle',
    fillAccent: true,
    glow: 'rgba(252,191,73,0.75)',
  },
  polarity: 'dark',
  tokens: {
    colors: {
      page: '#140329',
      surface: '#240747',
      surfaceAlt: '#3B096C',
      inset: '#0A0114',
      textPrimary: '#FFF3B0',
      textSecondary: '#FCBF49',
      textInverse: '#140329',
      accentPrimary: '#F77F00',
      accentSecondary: '#D62828',
      accentHighlight: '#FCBF49',
      border: '#F77F00',
    },
    geometry: {
      card: {
        radius: corners('6px', '6px', '6px', '6px'),
        shadow: '0 0 22px rgba(247, 127, 0, 0.25)',
        borderWidth: '2px',
        borderStyle: 'solid',
      },
      buttonPrimary: {
        radius: corners('4px', '4px', '4px', '4px'),
        shadow: '0 0 10px rgba(252, 191, 73, 0.4)',
        borderWidth: '2px',
        borderStyle: 'solid',
      },
      buttonSecondary: {
        radius: corners('4px', '4px', '4px', '4px'),
        shadow: '0 0 10px rgba(252, 191, 73, 0.4)',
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
      display: "'Orbitron', sans-serif",
      body: "'IBM Plex Mono', monospace",
      mono: "'IBM Plex Mono', monospace",
      headlineTransform: 'uppercase',
      headlineTracking: '0.04em',
      headlineWeight: '800',
      transitionSpeed: '160ms',
    },
    surfaceMaterial: {
      stageGradient:
        'radial-gradient(circle at 18% 22%, rgba(247,127,0,0.24), transparent 52%), radial-gradient(circle at 82% 78%, rgba(214,40,40,0.20), transparent 52%), radial-gradient(circle at 52% 48%, rgba(252,191,73,0.12), transparent 42%), linear-gradient(140deg, #140329 0%, #3B096C 48%, #140329 100%)',
    },
    texture: {
      kind: 'radial',
      opacity: 0.2,
      color: '#F77F00',
      scale: '60px',
    },
  },
  imageTreatment: {
    cssFilter: 'saturate(1.6) contrast(1.2) hue-rotate(305deg)',
    mixBlendMode: 'color-dodge',
    overlay: 'radial',
    overlayOpacity: 0.3,
    overlays: true,
  },
  ornament: ornamentById('thermal-scale'),
  aiDirectives: ai,
});
