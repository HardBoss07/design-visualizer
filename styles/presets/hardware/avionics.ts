import { corners, definePreset } from '@/styles/presets/_factory';
import type { AiDirectives } from '@/types/theme';

const ai: AiDirectives = {
  vibe: 'Avionics HUD - Pitch-black night-vision field, razor-thin 1px phosphor green and cyan vector reticles, pitch-ladder ticks, and zero-shift tabular numerics. Treat Pitch Black #030806 as the governing material and 1px Phosphor Green as the energy source.',
  layoutRules: [
    'Anchor the composition with 1px solid #00FF66 // Radius: 0px // Crosshair corner reticles.',
    'Use 1px Phosphor Green only where the interface changes state.',
    'Let Cyan Targeting Reticles carry structure, never decoration.',
    'At 1024px collapse to two columns; at 640px stack to one column with 44px controls.',
  ],
  doRules: [
    'Commit to Pitch Black #030806 and 1px Phosphor Green as the full palette logic.',
    'Repeat Tabular Numerics as a recognizable wayfinding signature.',
    'Run cyan airspeed tapes left and magenta altitude tapes right of the horizon.',
    'Keep borders and radii exactly as authored: 1px solid #00FF66 // Radius: 0px // Crosshair corner reticles.',
    'Use tabular numerics for all telemetry, indices and timestamps.',
  ],
  dontRules: [
    'Do not import generic SaaS gloss, blur or default indigo gradients.',
    'Do not round every corner; the four-corner radii are part of the identity.',
    'Do not use 1px Phosphor Green for body text or large background fills.',
    'Do not exceed the authored border weight or shadow depth.',
  ],
  iconography:
    'Stroke 1.5px with square caps and miter joins; reticle framing, rgba(0,255,102,0.65) glow.',
};

export const avionics = definePreset({
  id: 'avionics',
  number: '03',
  name: '3. Avionics & Cockpit HUD (MIL-STD)',
  era: 'MIL-STD-1787',
  kicker: 'ALT 32,400 // MACH 1.84',
  headline: 'Avionics HUD',
  subline:
    'Pitch-black night-vision field, razor-thin 1px phosphor green and cyan vector reticles, pitch-ladder ticks, and zero-shift tabular numerics.',
  motifs: [
    'Pitch Black #030806',
    '1px Phosphor Green',
    'Cyan Targeting Reticles',
    'Tabular Numerics',
  ],
  editorial: {
    kicker: 'FLIGHT INSTRUMENTATION',
    title: 'Zero-Latency Situational Awareness',
    excerpt:
      'High-contrast collimated symbology projected directly into the pilot’s forward line of sight eliminates decorative padding entirely.',
  },
  fontsLabel: 'IBM Plex Mono (Strict Tabular)',
  rulesLabel: '1px solid #00FF66 // Radius: 0px // Crosshair corner reticles',
  iconStyle: {
    stroke: 1.5,
    cap: 'square',
    join: 'miter',
    frame: 'reticle',
    fillAccent: false,
    glow: 'rgba(0,255,102,0.65)',
  },
  polarity: 'dark',
  tokens: {
    colors: {
      page: '#030806',
      surface: '#06110D',
      surfaceAlt: '#0A1B14',
      inset: '#020504',
      textPrimary: '#00FF66',
      textSecondary: '#00E5FF',
      textInverse: '#030806',
      accentPrimary: '#00FF66',
      accentSecondary: '#00E5FF',
      accentHighlight: '#00E5FF',
      border: '#00FF66',
    },
    geometry: {
      card: {
        radius: corners('0px', '0px', '0px', '0px'),
        shadow: '0 0 12px rgba(0, 255, 102, 0.15)',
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
      display: "'IBM Plex Mono', monospace",
      body: "'IBM Plex Mono', monospace",
      mono: "'IBM Plex Mono', monospace",
      headlineTransform: 'uppercase',
      headlineTracking: '0.06em',
      headlineWeight: '700',
      transitionSpeed: '100ms',
    },
    texture: {
      kind: 'grid',
      opacity: 0.18,
      color: '#00FF66',
      scale: '48px',
    },
    surfaceMaterial: {
      stageGradient: 'linear-gradient(180deg, #0B2A4A 0%, #1D5C8A 46%, #6B4A2A 54%, #2A1B0E 100%)',
    },
  },
  imageTreatment: {
    cssFilter: 'saturate(1.3) contrast(1.15)',
    mixBlendMode: 'screen',
    overlay: 'scanlines',
    overlayOpacity: 0.32,
    overlays: true,
  },
  aiDirectives: ai,
});
