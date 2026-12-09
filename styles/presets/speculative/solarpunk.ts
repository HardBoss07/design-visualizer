import { corners, definePreset } from '@/styles/presets/_factory';
import { ornamentById } from '@/styles/presets/ornaments';
import type { AiDirectives } from '@/types/theme';

const ai: AiDirectives = {
  vibe: 'Solarpunk Canopy - Warm sunlight cream, deep botanical leaf green, terracotta earth accents, golden solar highlights, and Art Nouveau inspired arched card framing. Treat Sunlight Cream #FAF5E6 as the governing material and Botanical Green #1E4D3B as the energy source.',
  layoutRules: [
    'Anchor the composition with 2px solid #1E4D3B // Arched top radius (28px) // Golden solar tint.',
    'Use Botanical Green #1E4D3B only where the interface changes state.',
    'Let Terracotta #C85A32 carry structure, never decoration.',
    'At 1024px collapse to two columns; at 640px stack to one column with 44px controls.',
  ],
  doRules: [
    'Commit to Sunlight Cream #FAF5E6 and Botanical Green #1E4D3B as the full palette logic.',
    'Repeat Art Nouveau Arch Frame as a recognizable wayfinding signature.',
    'Bind every solar panel with stained-glass lead lines between cells.',
    'Keep borders and radii exactly as authored: 2px solid #1E4D3B // Arched top radius (28px) // Golden solar tint.',
    'Use tabular numerics for all telemetry, indices and timestamps.',
  ],
  dontRules: [
    'Do not import generic SaaS gloss, blur or default indigo gradients.',
    'Do not round every corner; the four-corner radii are part of the identity.',
    'Do not use Botanical Green #1E4D3B for body text or large background fills.',
    'Do not exceed the authored border weight or shadow depth.',
  ],
  iconography:
    'Stroke 1.85px with round caps and round joins; circle framing, rgba(230,168,46,0.3) glow, accent-filled.',
};

export const solarpunk = definePreset({
  id: 'solarpunk',
  number: '43',
  name: '43. Solarpunk / Botanical Tech',
  era: '2030s-Future',
  kicker: 'MICROGRID // CANOPY HARVEST',
  headline: 'Solarpunk Canopy',
  subline:
    'Warm sunlight cream, deep botanical leaf green, terracotta earth accents, golden solar highlights, and Art Nouveau inspired arched card framing.',
  motifs: [
    'Sunlight Cream #FAF5E6',
    'Botanical Green #1E4D3B',
    'Terracotta #C85A32',
    'Art Nouveau Arch Frame',
  ],
  editorial: {
    kicker: 'REGENERATIVE ECOLOGY',
    title: 'Symbiosis of Civic Tech and Flora',
    excerpt:
      'Reimagining sustainable cities where terraced living roofs, community solar microgrids, and transparent ecological telemetry thrive together.',
  },
  fontsLabel: 'Cormorant Garamond + Space Grotesk',
  rulesLabel: '2px solid #1E4D3B // Arched top radius (28px) // Golden solar tint',
  iconStyle: {
    stroke: 1.85,
    cap: 'round',
    join: 'round',
    frame: 'circle',
    fillAccent: true,
    glow: 'rgba(230,168,46,0.3)',
  },
  polarity: 'light',
  tokens: {
    colors: {
      page: '#FAF5E6',
      surface: '#FFFDF7',
      surfaceAlt: '#EFE7D1',
      inset: '#163A2C',
      textPrimary: '#163A2C',
      textSecondary: '#3D6352',
      textInverse: '#F5C249',
      accentPrimary: '#1E4D3B',
      accentSecondary: '#C85A32',
      accentHighlight: '#E6A82E',
      border: '#1E4D3B',
    },
    geometry: {
      card: {
        radius: corners('28px', '28px', '10px', '10px'),
        shadow: '0 8px 20px rgba(30, 77, 59, 0.1)',
        borderWidth: '2px',
        borderStyle: 'solid',
      },
      buttonPrimary: {
        radius: corners('14px', '14px', '14px', '14px'),
        shadow: '0 3px 0 #163A2C',
        borderWidth: '2px',
        borderStyle: 'solid',
      },
      buttonSecondary: {
        radius: corners('14px', '14px', '14px', '14px'),
        shadow: '0 3px 0 #163A2C',
        borderWidth: '2px',
        borderStyle: 'solid',
      },
      badge: {
        radius: corners('8px', '8px', '8px', '8px'),
        shadow: 'none',
        borderWidth: '2px',
        borderStyle: 'solid',
      },
      input: {
        radius: corners('8px', '8px', '8px', '8px'),
        shadow: 'none',
        borderWidth: '2px',
        borderStyle: 'solid',
      },
    },
    typography: {
      display: "'Cormorant Garamond', serif",
      body: "'Space Grotesk', sans-serif",
      mono: "'IBM Plex Mono', monospace",
      headlineTransform: 'none',
      headlineTracking: '-0.01em',
      headlineWeight: '700',
      transitionSpeed: '220ms',
    },
    texture: {
      kind: 'diagonal',
      opacity: 0.14,
      color: '#1E4D3B',
      scale: '18px',
    },
  },
  imageTreatment: {
    cssFilter: 'sepia(0.14) saturate(0.7) contrast(1.04)',
    mixBlendMode: 'multiply',
    overlay: 'paper',
    overlayOpacity: 0.34,
    overlays: true,
  },
  ornament: ornamentById('solarpunk-leaf-panel'),
  aiDirectives: ai,
});
