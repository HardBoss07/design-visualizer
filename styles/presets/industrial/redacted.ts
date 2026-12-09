import { corners, definePreset } from '@/styles/presets/_factory';
import type { AiDirectives } from '@/types/theme';

const ai: AiDirectives = {
  vibe: "DECLASSIFIED DOSSIER - Manila folder cardstock, stark Courier typewriter text, heavy black marker redaction bars, and tilted crimson 'TOP SECRET' rubber-stamp ink. Treat Manila Folder #E6DCB8 as the governing material and Courier Typewriter Ink as the energy source.",
  layoutRules: [
    'Anchor the composition with 2px solid #18181B // Radius: 0px // Tilted crimson classification stamp.',
    'Use Courier Typewriter Ink only where the interface changes state.',
    'Let Black Marker Redactions carry structure, never decoration.',
    'At 1024px collapse to two columns; at 640px stack to one column with 44px controls.',
  ],
  doRules: [
    'Commit to Manila Folder #E6DCB8 and Courier Typewriter Ink as the full palette logic.',
    'Repeat Crimson Rubber Stamp as a recognizable wayfinding signature.',
    'Mask sensitive strings with solid black censorship bars, not gray boxes.',
    'Keep borders and radii exactly as authored: 2px solid #18181B // Radius: 0px // Tilted crimson classification stamp.',
    'Use tabular numerics for all telemetry, indices and timestamps.',
  ],
  dontRules: [
    'Do not import generic SaaS gloss, blur or default indigo gradients.',
    'Do not round every corner; the four-corner radii are part of the identity.',
    'Do not use Courier Typewriter Ink for body text or large background fills.',
    'Do not exceed the authored border weight or shadow depth.',
  ],
  iconography: 'Stroke 2px with square caps and miter joins; square framing, accent-filled.',
};

export const redacted = definePreset({
  id: 'redacted',
  number: '55',
  name: '55. Legal Contract & Redacted CIA Dossier',
  era: 'FOIA // Declassified',
  kicker: 'TOP SECRET // NOFORN // FOIA-78',
  headline: 'DECLASSIFIED DOSSIER',
  subline:
    "Manila folder cardstock, stark Courier typewriter text, heavy black marker redaction bars, and tilted crimson 'TOP SECRET' rubber-stamp ink.",
  motifs: [
    'Manila Folder #E6DCB8',
    'Courier Typewriter Ink',
    'Black Marker Redactions',
    'Crimson Rubber Stamp',
  ],
  editorial: {
    kicker: 'FREEDOM OF INFORMATION ACT',
    title: 'Bureaucracy, Secrecy & Typewritten Memos',
    excerpt:
      'Declassified Cold War dossiers pair mundane carbon-copy Courier typing with stark black censoring bars and stamped security classifications.',
  },
  fontsLabel: 'Courier Prime (Typewriter)',
  rulesLabel: '2px solid #18181B // Radius: 0px // Tilted crimson classification stamp',
  iconStyle: {
    stroke: 2,
    cap: 'square',
    join: 'miter',
    frame: 'square',
    fillAccent: true,
    glow: 'none',
  },
  polarity: 'light',
  tokens: {
    colors: {
      page: '#D8CCA6',
      surface: '#EFE8CE',
      surfaceAlt: '#E2D7B5',
      inset: '#111111',
      textPrimary: '#18181B',
      textSecondary: '#B91C1C',
      textInverse: '#FFFFFF',
      accentPrimary: '#B91C1C',
      accentSecondary: '#111111',
      accentHighlight: '#111111',
      border: '#18181B',
    },
    geometry: {
      card: {
        radius: corners('0px', '0px', '0px', '0px'),
        shadow: '4px 4px 0 rgba(24, 24, 27, 0.25)',
        borderWidth: '2px',
        borderStyle: 'solid',
      },
      buttonPrimary: {
        radius: corners('0px', '0px', '0px', '0px'),
        shadow: '2px 2px 0 #18181B',
        borderWidth: '2px',
        borderStyle: 'solid',
      },
      buttonSecondary: {
        radius: corners('0px', '0px', '0px', '0px'),
        shadow: '2px 2px 0 #18181B',
        borderWidth: '2px',
        borderStyle: 'solid',
      },
      badge: {
        radius: corners('0px', '0px', '0px', '0px'),
        shadow: 'none',
        borderWidth: '2px',
        borderStyle: 'solid',
      },
      input: {
        radius: corners('0px', '0px', '0px', '0px'),
        shadow: 'none',
        borderWidth: '2px',
        borderStyle: 'solid',
      },
    },
    typography: {
      display: "'Courier Prime', monospace",
      body: "'Courier Prime', monospace",
      mono: "'Courier Prime', monospace",
      headlineTransform: 'uppercase',
      headlineTracking: '0.02em',
      headlineWeight: '700',
      transitionSpeed: '140ms',
    },
    texture: {
      kind: 'paper',
      opacity: 0.2,
      color: '#6E5F42',
      scale: '120px',
    },
  },
  imageTreatment: {
    cssFilter: 'grayscale(1) contrast(1.25)',
    mixBlendMode: 'multiply',
    overlay: 'halftone',
    overlayOpacity: 0.24,
    overlays: true,
  },
  aiDirectives: ai,
});
