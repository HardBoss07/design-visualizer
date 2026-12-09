import { corners, definePreset } from '@/styles/presets/_factory';
import { ornamentById } from '@/styles/presets/ornaments';
import type { AiDirectives } from '@/types/theme';

const ai: AiDirectives = {
  vibe: 'Topographic Survey - Concentric elevation contour lines across warm cartographic parchment, alpine forest greens, ochre ridge tints, and surveyor benchmark coordinates. Treat Concentric Contour Lines as the governing material and Cartographic Parchment as the energy source.',
  layoutRules: [
    'Anchor the composition with 1px solid #5C704A // Radius: 4px // Concentric elevation contours.',
    'Use Cartographic Parchment only where the interface changes state.',
    'Let Alpine Forest & Ochre carry structure, never decoration.',
    'At 1024px collapse to two columns; at 640px stack to one column with 44px controls.',
  ],
  doRules: [
    'Commit to Concentric Contour Lines and Cartographic Parchment as the full palette logic.',
    'Repeat Surveyor Benchmarks as a recognizable wayfinding signature.',
    'Keep borders and radii exactly as authored: 1px solid #5C704A // Radius: 4px // Concentric elevation contours.',
    'Use tabular numerics for all telemetry, indices and timestamps.',
  ],
  dontRules: [
    'Do not import generic SaaS gloss, blur or default indigo gradients.',
    'Do not round every corner; the four-corner radii are part of the identity.',
    'Do not use Cartographic Parchment for body text or large background fills.',
    'Do not exceed the authored border weight or shadow depth.',
  ],
  iconography: 'Stroke 1.75px with round caps and round joins; reticle framing.',
};

export const topographic = definePreset({
  id: 'topographic',
  number: '48',
  name: '48. Topographic Relief Map (Cartography)',
  era: '18th Century-Present',
  kicker: "SWISSTOPO // ELEV. 2,840m // 47°30'N",
  headline: 'Topographic Survey',
  subline:
    'Concentric elevation contour lines across warm cartographic parchment, alpine forest greens, ochre ridge tints, and surveyor benchmark coordinates.',
  motifs: [
    'Concentric Contour Lines',
    'Cartographic Parchment',
    'Alpine Forest & Ochre',
    'Surveyor Benchmarks',
  ],
  editorial: {
    kicker: 'SWISS FEDERAL TOPOGRAPHY',
    title: 'Translating 3D Terrain onto Flat Paper',
    excerpt:
      'Index contour intervals, hachures, and relief shading allow mountaineers and geologists to read steepness and elevation at a glance.',
  },
  fontsLabel: 'Space Grotesk + IBM Plex Mono',
  rulesLabel: '1px solid #5C704A // Radius: 4px // Concentric elevation contours',
  iconStyle: {
    stroke: 1.75,
    cap: 'round',
    join: 'round',
    frame: 'reticle',
    fillAccent: false,
    glow: 'none',
  },
  polarity: 'light',
  tokens: {
    colors: {
      page: '#EAE4D0',
      surface: '#F6F2E4',
      surfaceAlt: '#DFD7BE',
      inset: '#2C3A24',
      textPrimary: '#262E20',
      textSecondary: '#4D633C',
      textInverse: '#F6F2E4',
      accentPrimary: '#B45309',
      accentSecondary: '#3F6212',
      accentHighlight: '#D97706',
      border: '#6B7C59',
    },
    geometry: {
      card: {
        radius: corners('6px', '6px', '6px', '6px'),
        shadow: '0 3px 10px rgba(44, 58, 36, 0.1)',
        borderWidth: '1px',
        borderStyle: 'solid',
      },
      buttonPrimary: {
        radius: corners('4px', '4px', '4px', '4px'),
        shadow: '0 2px 0 #4D633C',
        borderWidth: '1px',
        borderStyle: 'solid',
      },
      buttonSecondary: {
        radius: corners('4px', '4px', '4px', '4px'),
        shadow: '0 2px 0 #4D633C',
        borderWidth: '1px',
        borderStyle: 'solid',
      },
      badge: {
        radius: corners('2px', '2px', '2px', '2px'),
        shadow: 'none',
        borderWidth: '1px',
        borderStyle: 'solid',
      },
      input: {
        radius: corners('2px', '2px', '2px', '2px'),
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
      headlineTracking: '0.03em',
      headlineWeight: '700',
      transitionSpeed: '200ms',
    },
    texture: {
      kind: 'rings',
      opacity: 0.22,
      color: '#3F6212',
      scale: '56px',
    },
  },
  imageTreatment: {
    cssFilter: 'sepia(0.14) saturate(0.7) contrast(1.04)',
    mixBlendMode: 'multiply',
    overlay: 'paper',
    overlayOpacity: 0.34,
    overlays: true,
  },
  ornament: ornamentById('contour-legend'),
  aiDirectives: ai,
});
