import { corners, definePreset } from '@/styles/presets/_factory';
import { ornamentById } from '@/styles/presets/ornaments';
import type { AiDirectives } from '@/types/theme';

const ai: AiDirectives = {
  vibe: 'Neumorphism 2.0 - Monochromatic cool off-white surfaces where cards and switches appear physically extruded from a single continuous clay slab via dual opposing shadows. Treat Monochrome Clay #E6E9EF as the governing material and Dual Light/Dark Shadows as the energy source.',
  layoutRules: [
    'Anchor the composition with Borderless // Radius: 20px // +9px/-9px dual opposing shadows.',
    'Use Dual Light/Dark Shadows only where the interface changes state.',
    'Let Pillowy Extruded Cards carry structure, never decoration.',
    'At 1024px collapse to two columns; at 640px stack to one column with 44px controls.',
  ],
  doRules: [
    'Commit to Monochrome Clay #E6E9EF and Dual Light/Dark Shadows as the full palette logic.',
    'Repeat Depressed Inset Wells as a recognizable wayfinding signature.',
    'Ring every focused control with a 2px #4F46E5 outline at 2px offset.',
    'Keep borders and radii exactly as authored: Borderless // Radius: 20px // +9px/-9px dual opposing shadows.',
    'Use tabular numerics for all telemetry, indices and timestamps.',
  ],
  dontRules: [
    'Do not import generic SaaS gloss, blur or default indigo gradients.',
    'Do not round every corner; the four-corner radii are part of the identity.',
    'Do not use Dual Light/Dark Shadows for body text or large background fills.',
    'Do not exceed the authored border weight or shadow depth.',
    'Do not set body text to pure white; keep it on the charcoal end of the clay ramp.',
  ],
  iconography: 'Stroke 2px with round caps and round joins; circle framing.',
};

export const neumorphism = definePreset({
  id: 'neumorphism',
  number: '39',
  name: '39. Neumorphism 2.0 / Soft Clay',
  era: '2020-Present',
  kicker: 'EXTRUDED POLYMER // SOFT UI',
  headline: 'Neumorphism 2.0',
  subline:
    'Monochromatic cool off-white surfaces where cards and switches appear physically extruded from a single continuous clay slab via dual opposing shadows.',
  motifs: [
    'Monochrome Clay #E6E9EF',
    'Dual Light/Dark Shadows',
    'Pillowy Extruded Cards',
    'Depressed Inset Wells',
  ],
  editorial: {
    kicker: 'TACTILE DIGITAL SCULPTURE',
    title: 'Light, Elevation, and Soft Relief',
    excerpt:
      'Replacing harsh outline borders with top-left specular highlights and bottom-right ambient occlusion creates calm, sculpted hardware surfaces.',
  },
  fontsLabel: 'Inter + IBM Plex Mono',
  rulesLabel: 'Borderless // Radius: 20px // +9px/-9px dual opposing shadows',
  iconStyle: {
    stroke: 2,
    cap: 'round',
    join: 'round',
    frame: 'circle',
    fillAccent: false,
    glow: 'none',
  },
  polarity: 'light',
  ornament: ornamentById('neumorphic-dial'),
  tokens: {
    colors: {
      page: '#E6E9EF',
      surface: '#E6E9EF',
      surfaceAlt: '#E6E9EF',
      inset: '#DDE1E8',
      textPrimary: '#2D3446',
      textSecondary: '#646E82',
      textInverse: '#2D3446',
      accentPrimary: '#4F46E5',
      accentSecondary: '#0EA5E9',
      accentHighlight: '#4F46E5',
      border: 'transparent',
    },
    geometry: {
      card: {
        radius: corners('22px', '22px', '22px', '22px'),
        shadow: '9px 9px 18px #C3C8D2, -9px -9px 18px #FFFFFF',
        borderWidth: '0px',
        borderStyle: 'solid',
      },
      buttonPrimary: {
        radius: corners('14px', '14px', '14px', '14px'),
        shadow: '5px 5px 10px #C3C8D2, -5px -5px 10px #FFFFFF',
        borderWidth: '0px',
        borderStyle: 'solid',
      },
      buttonSecondary: {
        radius: corners('14px', '14px', '14px', '14px'),
        shadow: '5px 5px 10px #C3C8D2, -5px -5px 10px #FFFFFF',
        borderWidth: '0px',
        borderStyle: 'solid',
      },
      badge: {
        radius: corners('10px', '10px', '10px', '10px'),
        shadow: 'none',
        borderWidth: '0px',
        borderStyle: 'solid',
      },
      input: {
        radius: corners('10px', '10px', '10px', '10px'),
        shadow: 'none',
        borderWidth: '0px',
        borderStyle: 'solid',
      },
    },
    typography: {
      display: "'Inter', sans-serif",
      body: "'Inter', sans-serif",
      mono: "'IBM Plex Mono', monospace",
      headlineTransform: 'none',
      headlineTracking: '-0.02em',
      headlineWeight: '700',
      transitionSpeed: '220ms',
    },
    texture: {
      kind: 'none',
      opacity: 0.1,
      color: 'transparent',
      scale: '12px',
    },
  },
  imageTreatment: {
    cssFilter: 'saturate(1.05) contrast(1.02)',
    mixBlendMode: 'normal',
    overlay: 'none',
    overlayOpacity: 0,
    overlays: false,
  },
  aiDirectives: ai,
});
