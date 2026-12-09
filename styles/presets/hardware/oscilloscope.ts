import { corners, definePreset } from '@/styles/presets/_factory';
import { ornamentById } from '@/styles/presets/ornaments';
import type { AiDirectives } from '@/types/theme';

const ai: AiDirectives = {
  vibe: 'Phosphor Oscilloscope - High-persistence P31 green electron beam bloom over a calibrated 1cm graticule grid, razor-sharp vector traces, and laboratory probe telemetry. Treat P31 Phosphor Bloom as the governing material and Calibrated Graticule Grid as the energy source.',
  layoutRules: [
    'Anchor the composition with 1px solid #39FF14 // Radius: 6px // Phosphor beam bloom.',
    'Use Calibrated Graticule Grid only where the interface changes state.',
    'Let Electron Beam Glow carry structure, never decoration.',
    'At 1024px collapse to two columns; at 640px stack to one column with 44px controls.',
  ],
  doRules: [
    'Commit to P31 Phosphor Bloom and Calibrated Graticule Grid as the full palette logic.',
    'Repeat 50mV/DIV Probe Spec as a recognizable wayfinding signature.',
    'Keep borders and radii exactly as authored: 1px solid #39FF14 // Radius: 6px // Phosphor beam bloom.',
    'Use tabular numerics for all telemetry, indices and timestamps.',
  ],
  dontRules: [
    'Do not import generic SaaS gloss, blur or default indigo gradients.',
    'Do not round every corner; the four-corner radii are part of the identity.',
    'Do not use Calibrated Graticule Grid for body text or large background fills.',
    'Do not exceed the authored border weight or shadow depth.',
  ],
  iconography:
    'Stroke 1.75px with round caps and round joins; reticle framing, rgba(57,255,20,0.8) glow.',
};

export const oscilloscope = definePreset({
  id: 'oscilloscope',
  number: '05',
  name: '5. Oscilloscope & Vector CRT (Tektronix)',
  era: '1960s-1980s',
  kicker: 'CH1 50mV/DIV // TIME 10µs',
  headline: 'Phosphor Oscilloscope',
  subline:
    'High-persistence P31 green electron beam bloom over a calibrated 1cm graticule grid, razor-sharp vector traces, and laboratory probe telemetry.',
  motifs: [
    'P31 Phosphor Bloom',
    'Calibrated Graticule Grid',
    'Electron Beam Glow',
    '50mV/DIV Probe Spec',
  ],
  editorial: {
    kicker: 'TEKTRONIX 465B LAB BENCH',
    title: 'Visualizing Voltage in Real Time',
    excerpt:
      'Cathode-ray oscilloscopes paint analog waveforms directly with focused electron beams, producing luminous persistence trails on etched glass.',
  },
  fontsLabel: 'IBM Plex Mono + Orbitron',
  rulesLabel: '1px solid #39FF14 // Radius: 6px // Phosphor beam bloom',
  iconStyle: {
    stroke: 1.75,
    cap: 'round',
    join: 'round',
    frame: 'reticle',
    fillAccent: false,
    glow: 'rgba(57,255,20,0.8)',
  },
  polarity: 'dark',
  ornament: ornamentById('oscilloscope-graticule'),
  tokens: {
    colors: {
      page: '#030B05',
      surface: '#06150A',
      surfaceAlt: '#092110',
      inset: '#020703',
      textPrimary: '#39FF14',
      textSecondary: '#86EFAC',
      textInverse: '#030B05',
      accentPrimary: '#39FF14',
      accentSecondary: '#A3E635',
      accentHighlight: '#39FF14',
      border: '#39FF14',
    },
    geometry: {
      card: {
        radius: corners('8px', '8px', '8px', '8px'),
        shadow: '0 0 18px rgba(57, 255, 20, 0.2), 0 0 36px rgba(57, 255, 20, 0.12)',
        borderWidth: '1px',
        borderStyle: 'solid',
      },
      buttonPrimary: {
        radius: corners('6px', '6px', '6px', '6px'),
        shadow: '0 0 8px rgba(57, 255, 20, 0.35)',
        borderWidth: '1px',
        borderStyle: 'solid',
      },
      buttonSecondary: {
        radius: corners('6px', '6px', '6px', '6px'),
        shadow: '0 0 8px rgba(57, 255, 20, 0.35)',
        borderWidth: '1px',
        borderStyle: 'solid',
      },
      badge: {
        radius: corners('4px', '4px', '4px', '4px'),
        shadow: 'none',
        borderWidth: '1px',
        borderStyle: 'solid',
      },
      input: {
        radius: corners('4px', '4px', '4px', '4px'),
        shadow: 'none',
        borderWidth: '1px',
        borderStyle: 'solid',
      },
    },
    typography: {
      display: "'Orbitron', sans-serif",
      body: "'IBM Plex Mono', monospace",
      mono: "'IBM Plex Mono', monospace",
      headlineTransform: 'uppercase',
      headlineTracking: '0.05em',
      headlineWeight: '800',
      transitionSpeed: '120ms',
    },
    texture: {
      kind: 'grid',
      opacity: 0.22,
      color: '#39FF14',
      scale: '32px',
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
