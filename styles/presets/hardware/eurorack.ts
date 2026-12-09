import { corners, definePreset } from '@/styles/presets/_factory';
import type { AiDirectives } from '@/types/theme';

const ai: AiDirectives = {
  vibe: 'Modular Eurorack - Brushed aluminum 3U faceplates, rack-mounting screw holes, silkscreened black legends, and high-contrast patch-jack rings for analog voltage synthesis. Treat Brushed 3U Aluminum as the governing material and Rack Screw Corners as the energy source.',
  layoutRules: [
    'Anchor the composition with 2px solid #18181B // Radius: 2px // Corner rack-screw glyphs.',
    'Use Rack Screw Corners only where the interface changes state.',
    'Let Silkscreened Legends carry structure, never decoration.',
    'At 1024px collapse to two columns; at 640px stack to one column with 44px controls.',
  ],
  doRules: [
    'Commit to Brushed 3U Aluminum and Rack Screw Corners as the full palette logic.',
    'Repeat Voltage Patch Rings as a recognizable wayfinding signature.',
    'Space patch jacks on a strict 8HP grid with consistent gutters.',
    'Keep borders and radii exactly as authored: 2px solid #18181B // Radius: 2px // Corner rack-screw glyphs.',
    'Use tabular numerics for all telemetry, indices and timestamps.',
  ],
  dontRules: [
    'Do not import generic SaaS gloss, blur or default indigo gradients.',
    'Do not round every corner; the four-corner radii are part of the identity.',
    'Do not use Rack Screw Corners for body text or large background fills.',
    'Do not exceed the authored border weight or shadow depth.',
  ],
  iconography: 'Stroke 2.2px with round caps and round joins; dial framing, accent-filled.',
};

export const eurorack = definePreset({
  id: 'eurorack',
  number: '07',
  name: '7. Modular Eurorack Synthesizer',
  era: '1995-Present',
  kicker: '3U // 84HP // CV/GATE PATCH',
  headline: 'Modular Eurorack',
  subline:
    'Brushed aluminum 3U faceplates, rack-mounting screw holes, silkscreened black legends, and high-contrast patch-jack rings for analog voltage synthesis.',
  motifs: [
    'Brushed 3U Aluminum',
    'Rack Screw Corners',
    'Silkscreened Legends',
    'Voltage Patch Rings',
  ],
  editorial: {
    kicker: 'DOEPFER A-100 STANDARD',
    title: 'Tactile Signal Flow & Patch Cables',
    excerpt:
      'Every oscillator, filter, and envelope generator exposes raw control voltages via 3.5mm jacks, inviting endless physical reconfiguration.',
  },
  fontsLabel: 'Space Grotesk + IBM Plex Mono',
  rulesLabel: '2px solid #18181B // Radius: 2px // Corner rack-screw glyphs',
  iconStyle: {
    stroke: 2.2,
    cap: 'round',
    join: 'round',
    frame: 'dial',
    fillAccent: true,
    glow: 'none',
  },
  polarity: 'light',
  tokens: {
    colors: {
      page: '#D4D4D8',
      surface: '#EAEAEF',
      surfaceAlt: '#C4C4CC',
      inset: '#18181B',
      textPrimary: '#18181B',
      textSecondary: '#3F3F46',
      textInverse: '#FACC15',
      accentPrimary: '#DC2626',
      accentSecondary: '#2563EB',
      accentHighlight: '#FACC15',
      border: '#18181B',
    },
    geometry: {
      card: {
        radius: corners('2px', '2px', '2px', '2px'),
        shadow: '0 3px 0 #71717A',
        borderWidth: '2px',
        borderStyle: 'solid',
      },
      buttonPrimary: {
        radius: corners('2px', '2px', '2px', '2px'),
        shadow: '0 2px 0 #18181B',
        borderWidth: '2px',
        borderStyle: 'solid',
      },
      buttonSecondary: {
        radius: corners('2px', '2px', '2px', '2px'),
        shadow: '0 2px 0 #18181B',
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
      display: "'Space Grotesk', sans-serif",
      body: "'IBM Plex Mono', monospace",
      mono: "'IBM Plex Mono', monospace",
      headlineTransform: 'uppercase',
      headlineTracking: '0.02em',
      headlineWeight: '700',
      transitionSpeed: '160ms',
    },
    texture: {
      kind: 'stripes',
      opacity: 0.14,
      color: '#18181B',
      scale: '4px',
    },
  },
  imageTreatment: {
    cssFilter: 'grayscale(0.35) contrast(1.08)',
    mixBlendMode: 'normal',
    overlay: 'dots',
    overlayOpacity: 0.1,
    overlays: true,
  },
  aiDirectives: ai,
});
