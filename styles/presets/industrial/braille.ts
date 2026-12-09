import { corners, definePreset } from '@/styles/presets/_factory';
import { ornamentById } from '@/styles/presets/ornaments';
import type { AiDirectives } from '@/types/theme';

const ai: AiDirectives = {
  vibe: 'Tactile Embossed Relief - Monochromatic heavy cotton paper and brushed architectural signage plate featuring raised 6-dot tactile matrix patterns and soft physical embossing. Treat Raised 6-Dot Tactile Grid as the governing material and Heavy Cotton Emboss as the energy source.',
  layoutRules: [
    'Anchor the composition with 1px solid #CBD5E1 // Radius: 12px // Embossed highlight & shadow.',
    'Use Heavy Cotton Emboss only where the interface changes state.',
    'Let Top-Lit Physical Relief carry structure, never decoration.',
    'At 1024px collapse to two columns; at 640px stack to one column with 44px controls.',
  ],
  doRules: [
    'Commit to Raised 6-Dot Tactile Grid and Heavy Cotton Emboss as the full palette logic.',
    'Repeat Monochrome Architectural as a recognizable wayfinding signature.',
    'Keep borders and radii exactly as authored: 1px solid #CBD5E1 // Radius: 12px // Embossed highlight & shadow.',
    'Use tabular numerics for all telemetry, indices and timestamps.',
  ],
  dontRules: [
    'Do not import generic SaaS gloss, blur or default indigo gradients.',
    'Do not round every corner; the four-corner radii are part of the identity.',
    'Do not use Heavy Cotton Emboss for body text or large background fills.',
    'Do not exceed the authored border weight or shadow depth.',
  ],
  iconography: 'Stroke 2px with round caps and round joins; circle framing.',
};

export const braille = definePreset({
  id: 'braille',
  number: '54',
  name: '54. Braille & Tactile Embossed Plate',
  era: '1824-Present',
  kicker: '⠞⠁⠉⠞⠊⠇⠑ // EMBOSSED 6-DOT CELL',
  headline: 'Tactile Embossed Relief',
  subline:
    'Monochromatic heavy cotton paper and brushed architectural signage plate featuring raised 6-dot tactile matrix patterns and soft physical embossing.',
  motifs: [
    'Raised 6-Dot Tactile Grid',
    'Heavy Cotton Emboss',
    'Top-Lit Physical Relief',
    'Monochrome Architectural',
  ],
  editorial: {
    kicker: 'LOUIS BRAILLE // TACTILE TYPOGRAPHY',
    title: 'Reading Information Through Fingertips',
    excerpt:
      'Six-dot raised cells arranged in precise 2×3 matrices turn flat paper and architectural signage into a multidimensional tactile language.',
  },
  fontsLabel: 'Space Grotesk + IBM Plex Mono',
  rulesLabel: '1px solid #CBD5E1 // Radius: 12px // Embossed highlight & shadow',
  iconStyle: {
    stroke: 2,
    cap: 'round',
    join: 'round',
    frame: 'circle',
    fillAccent: false,
    glow: 'none',
  },
  polarity: 'light',
  tokens: {
    colors: {
      page: '#E5E7EB',
      surface: '#F3F4F6',
      surfaceAlt: '#E5E7EB',
      inset: '#374151',
      textPrimary: '#1F2937',
      textSecondary: '#4B5563',
      textInverse: '#F9FAFB',
      accentPrimary: '#374151',
      accentSecondary: '#6B7280',
      accentHighlight: '#111827',
      border: '#D1D5DB',
    },
    geometry: {
      card: {
        radius: corners('14px', '14px', '14px', '14px'),
        shadow: '0 1px 0 rgba(255,255,255,0.8), 0 2px 4px rgba(0,0,0,0.08)',
        borderWidth: '1px',
        borderStyle: 'solid',
      },
      buttonPrimary: {
        radius: corners('10px', '10px', '10px', '10px'),
        shadow: '2px 2px 5px rgba(0,0,0,0.1), -2px -2px 5px #FFFFFF',
        borderWidth: '1px',
        borderStyle: 'solid',
      },
      buttonSecondary: {
        radius: corners('10px', '10px', '10px', '10px'),
        shadow: '2px 2px 5px rgba(0,0,0,0.1), -2px -2px 5px #FFFFFF',
        borderWidth: '1px',
        borderStyle: 'solid',
      },
      badge: {
        radius: corners('6px', '6px', '6px', '6px'),
        shadow: 'none',
        borderWidth: '1px',
        borderStyle: 'solid',
      },
      input: {
        radius: corners('6px', '6px', '6px', '6px'),
        shadow: 'none',
        borderWidth: '1px',
        borderStyle: 'solid',
      },
    },
    typography: {
      display: "'Space Grotesk', sans-serif",
      body: "'Space Grotesk', sans-serif",
      mono: "'IBM Plex Mono', monospace",
      headlineTransform: 'none',
      headlineTracking: '-0.01em',
      headlineWeight: '700',
      transitionSpeed: '200ms',
    },
    texture: {
      kind: 'dots',
      opacity: 0.22,
      color: '#1F2937',
      scale: '6px',
    },
  },
  imageTreatment: {
    cssFilter: 'sepia(0.14) saturate(0.7) contrast(1.04)',
    mixBlendMode: 'multiply',
    overlay: 'paper',
    overlayOpacity: 0.34,
    overlays: true,
  },
  ornament: ornamentById('braille-cell'),
  aiDirectives: ai,
});
