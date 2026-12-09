import { corners, definePreset } from '@/styles/presets/_factory';
import { ornamentById } from '@/styles/presets/ornaments';
import type { AiDirectives } from '@/types/theme';

const ai: AiDirectives = {
  vibe: 'VAULT-TEC BIOMETRICS - Phosphor green monochrome CRT screen, horizontal scanline raster overlay, ruggedized bracket borders, and atompunk survival telemetry. Treat RobCo Phosphor Green as the governing material and Horizontal Scanlines as the energy source.',
  layoutRules: [
    'Anchor the composition with 2px solid #18FF6D // Radius: 4px // Phosphor CRT scanlines.',
    'Use Horizontal Scanlines only where the interface changes state.',
    'Let Ruggedized Tabs carry structure, never decoration.',
    'At 1024px collapse to two columns; at 640px stack to one column with 44px controls.',
  ],
  doRules: [
    'Commit to RobCo Phosphor Green and Horizontal Scanlines as the full palette logic.',
    'Repeat Atompunk Telemetry as a recognizable wayfinding signature.',
    'Keep borders and radii exactly as authored: 2px solid #18FF6D // Radius: 4px // Phosphor CRT scanlines.',
    'Use tabular numerics for all telemetry, indices and timestamps.',
  ],
  dontRules: [
    'Do not import generic SaaS gloss, blur or default indigo gradients.',
    'Do not round every corner; the four-corner radii are part of the identity.',
    'Do not use Horizontal Scanlines for body text or large background fills.',
    'Do not exceed the authored border weight or shadow depth.',
  ],
  iconography:
    'Stroke 2px with square caps and miter joins; reticle framing, rgba(24,255,109,0.75) glow.',
};

export const pipboy = definePreset({
  id: 'pipboy',
  number: '31',
  name: '31. Pip-Boy / Vault-Tec Monochromic CRT',
  era: '2077 / Retro-Atompunk',
  kicker: 'ROBCO INDUSTRIES // PIP-BOY 3000',
  headline: 'VAULT-TEC BIOMETRICS',
  subline:
    'Phosphor green monochrome CRT screen, horizontal scanline raster overlay, ruggedized bracket borders, and atompunk survival telemetry.',
  motifs: ['RobCo Phosphor Green', 'Horizontal Scanlines', 'Ruggedized Tabs', 'Atompunk Telemetry'],
  editorial: {
    kicker: 'ROBCO UNIFIED OS v2.0',
    title: 'Wrist-Mounted Wasteland Diagnostics',
    excerpt:
      'Ruggedized vacuum-tube computing built to survive nuclear fallout while tracking radiation, inventory, and vital biometrics.',
  },
  fontsLabel: 'VT323 + IBM Plex Mono',
  rulesLabel: '2px solid #18FF6D // Radius: 4px // Phosphor CRT scanlines',
  iconStyle: {
    stroke: 2,
    cap: 'square',
    join: 'miter',
    frame: 'reticle',
    fillAccent: false,
    glow: 'rgba(24,255,109,0.75)',
  },
  polarity: 'dark',
  tokens: {
    colors: {
      page: '#051208',
      surface: '#09210F',
      surfaceAlt: '#0E3117',
      inset: '#030B05',
      textPrimary: '#18FF6D',
      textSecondary: '#4ADE80',
      textInverse: '#051208',
      accentPrimary: '#18FF6D',
      accentSecondary: '#86EFAC',
      accentHighlight: '#18FF6D',
      border: '#18FF6D',
    },
    geometry: {
      card: {
        radius: corners('6px', '6px', '6px', '6px'),
        shadow: '0 0 18px rgba(24, 255, 109, 0.2), inset 0 0 80px rgba(0, 0, 0, 0.55)',
        borderWidth: '2px',
        borderStyle: 'solid',
      },
      buttonPrimary: {
        radius: corners('4px', '4px', '4px', '4px'),
        shadow: '0 0 8px rgba(24, 255, 109, 0.35)',
        borderWidth: '2px',
        borderStyle: 'solid',
      },
      buttonSecondary: {
        radius: corners('4px', '4px', '4px', '4px'),
        shadow: '0 0 8px rgba(24, 255, 109, 0.35)',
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
      display: "'VT323', monospace",
      body: "'IBM Plex Mono', monospace",
      mono: "'IBM Plex Mono', monospace",
      headlineTransform: 'uppercase',
      headlineTracking: '0.04em',
      headlineWeight: '400',
      transitionSpeed: '100ms',
    },
    texture: {
      kind: 'scanlines',
      opacity: 0.2,
      color: '#18FF6D',
      scale: '3px',
    },
  },
  imageTreatment: {
    cssFilter: 'saturate(1.3) contrast(1.15)',
    mixBlendMode: 'screen',
    overlay: 'scanlines',
    overlayOpacity: 0.32,
    overlays: true,
  },
  ornament: ornamentById('pipboy-vats-reticle'),
  aiDirectives: ai,
});
