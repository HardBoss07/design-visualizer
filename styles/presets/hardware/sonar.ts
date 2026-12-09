import { corners, definePreset } from '@/styles/presets/_factory';
import type { AiDirectives } from '@/types/theme';

const ai: AiDirectives = {
  vibe: 'Abyssal Sonar Sweep - Deep ocean abyssal navy backdrop, concentric radial range rings, luminous cyan acoustic ping highlights, and hydrographic bearing readouts. Treat Abyssal Trench Navy as the governing material and Concentric Range Rings as the energy source.',
  layoutRules: [
    'Anchor the composition with 1px solid #22D3EE // Radius: 8px // Concentric radar rings.',
    'Use Concentric Range Rings only where the interface changes state.',
    'Let Acoustic Ping Cyan carry structure, never decoration.',
    'At 1024px collapse to two columns; at 640px stack to one column with 44px controls.',
  ],
  doRules: [
    'Commit to Abyssal Trench Navy and Concentric Range Rings as the full palette logic.',
    'Repeat Bathymetric Telemetry as a recognizable wayfinding signature.',
    'Grade range rings at fixed intervals to read distance at a glance.',
    'Keep borders and radii exactly as authored: 1px solid #22D3EE // Radius: 8px // Concentric radar rings.',
    'Use tabular numerics for all telemetry, indices and timestamps.',
  ],
  dontRules: [
    'Do not import generic SaaS gloss, blur or default indigo gradients.',
    'Do not round every corner; the four-corner radii are part of the identity.',
    'Do not use Concentric Range Rings for body text or large background fills.',
    'Do not exceed the authored border weight or shadow depth.',
  ],
  iconography:
    'Stroke 1.75px with round caps and round joins; circle framing, rgba(34,211,238,0.65) glow.',
};

export const sonar = definePreset({
  id: 'sonar',
  number: '09',
  name: '9. Submarine Sonar & Bathymetry',
  era: 'Cold War-Present',
  kicker: 'BEARING 248° // DEPTH 1,420m',
  headline: 'Abyssal Sonar Sweep',
  subline:
    'Deep ocean abyssal navy backdrop, concentric radial range rings, luminous cyan acoustic ping highlights, and hydrographic bearing readouts.',
  motifs: [
    'Abyssal Trench Navy',
    'Concentric Range Rings',
    'Acoustic Ping Cyan',
    'Bathymetric Telemetry',
  ],
  editorial: {
    kicker: 'HYDROGRAPHIC ACOUSTICS',
    title: 'Mapping the Unseen Ocean Floor',
    excerpt:
      'Active and passive sonar consoles translate underwater pressure waves into radial polar plots and waterfall frequency spectrograms.',
  },
  fontsLabel: 'Space Grotesk + IBM Plex Mono',
  rulesLabel: '1px solid #22D3EE // Radius: 8px // Concentric radar rings',
  iconStyle: {
    stroke: 1.75,
    cap: 'round',
    join: 'round',
    frame: 'circle',
    fillAccent: false,
    glow: 'rgba(34,211,238,0.65)',
  },
  polarity: 'dark',
  tokens: {
    colors: {
      page: '#03111E',
      surface: '#061C30',
      surfaceAlt: '#0A2742',
      inset: '#020A12',
      textPrimary: '#CFFAFE',
      textSecondary: '#22D3EE',
      textInverse: '#03111E',
      accentPrimary: '#22D3EE',
      accentSecondary: '#2DD4BF',
      accentHighlight: '#2DD4BF',
      border: '#0E7490',
    },
    geometry: {
      card: {
        radius: corners('10px', '10px', '10px', '10px'),
        shadow: '0 0 20px rgba(34, 211, 238, 0.14)',
        borderWidth: '1px',
        borderStyle: 'solid',
      },
      buttonPrimary: {
        radius: corners('6px', '6px', '6px', '6px'),
        shadow: '0 0 10px rgba(34, 211, 238, 0.25)',
        borderWidth: '1px',
        borderStyle: 'solid',
      },
      buttonSecondary: {
        radius: corners('6px', '6px', '6px', '6px'),
        shadow: '0 0 10px rgba(34, 211, 238, 0.25)',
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
      display: "'Space Grotesk', sans-serif",
      body: "'IBM Plex Mono', monospace",
      mono: "'IBM Plex Mono', monospace",
      headlineTransform: 'uppercase',
      headlineTracking: '0.04em',
      headlineWeight: '700',
      transitionSpeed: '200ms',
    },
    texture: {
      kind: 'rings',
      opacity: 0.22,
      color: '#2DD4BF',
      scale: '60px',
    },
  },
  imageTreatment: {
    cssFilter: 'grayscale(0.65) contrast(1.25) brightness(0.95)',
    mixBlendMode: 'screen',
    overlay: 'radial',
    overlayOpacity: 0.24,
    overlays: true,
  },
  aiDirectives: ai,
});
