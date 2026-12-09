import { corners, definePreset } from '@/styles/presets/_factory';
import { ornamentById } from '@/styles/presets/ornaments';
import type { AiDirectives } from '@/types/theme';

const ai: AiDirectives = {
  vibe: 'Claymorphism 3D - Puffy matte vinyl surfaces, hyper-rounded 28px corners, vibrant primary toy coral and cobalt colors, and plush inner-and-outer specular highlights. Treat Puffy Matte Vinyl as the governing material and 28px Hyper-Rounded Corners as the energy source.',
  layoutRules: [
    'Anchor the composition with Borderless // Radius: 28px // Plush inner specular + soft drop.',
    'Use 28px Hyper-Rounded Corners only where the interface changes state.',
    'Let Vibrant Toy Coral & Cobalt carry structure, never decoration.',
    'At 1024px collapse to two columns; at 640px stack to one column with 44px controls.',
  ],
  doRules: [
    'Commit to Puffy Matte Vinyl and 28px Hyper-Rounded Corners as the full palette logic.',
    'Repeat Dual Inner/Outer Shadows as a recognizable wayfinding signature.',
    'Keep borders and radii exactly as authored: Borderless // Radius: 28px // Plush inner specular + soft drop.',
    'Use tabular numerics for all telemetry, indices and timestamps.',
  ],
  dontRules: [
    'Do not import generic SaaS gloss, blur or default indigo gradients.',
    'Do not round every corner; the four-corner radii are part of the identity.',
    'Do not use 28px Hyper-Rounded Corners for body text or large background fills.',
    'Do not exceed the authored border weight or shadow depth.',
  ],
  iconography: 'Stroke 2.75px with round caps and round joins; circle framing, accent-filled.',
};

export const claymorphism = definePreset({
  id: 'claymorphism',
  number: '45',
  name: '45. Claymorphism / Tactile Toy Plastic',
  era: '2021-Present',
  kicker: 'SOFT VINYL // PLAYFUL 3D',
  headline: 'Claymorphism 3D',
  subline:
    'Puffy matte vinyl surfaces, hyper-rounded 28px corners, vibrant primary toy coral and cobalt colors, and plush inner-and-outer specular highlights.',
  motifs: [
    'Puffy Matte Vinyl',
    '28px Hyper-Rounded Corners',
    'Vibrant Toy Coral & Cobalt',
    'Dual Inner/Outer Shadows',
  ],
  editorial: {
    kicker: 'TACTILE 3D ILLUSTRATION',
    title: 'Squishy & Approachable Digital Toys',
    excerpt:
      'Inspired by stop-motion polymer clay and matte vinyl designer toys, claymorphism brings joyful physical volume to flat interfaces.',
  },
  fontsLabel: 'Syne + Inter',
  rulesLabel: 'Borderless // Radius: 28px // Plush inner specular + soft drop',
  iconStyle: {
    stroke: 2.75,
    cap: 'round',
    join: 'round',
    frame: 'circle',
    fillAccent: true,
    glow: 'none',
  },
  polarity: 'light',
  ornament: ornamentById('clay-pill-puff'),
  tokens: {
    colors: {
      page: '#F1F5F9',
      surface: '#FFFFFF',
      surfaceAlt: '#F8FAFC',
      inset: '#312E81',
      textPrimary: '#1E1B4B',
      textSecondary: '#4338CA',
      textInverse: '#FDE047',
      accentPrimary: '#F43F5E',
      accentSecondary: '#3B82F6',
      accentHighlight: '#FACC15',
      border: 'transparent',
    },
    geometry: {
      card: {
        radius: corners('28px', '28px', '28px', '28px'),
        shadow:
          '10px 12px 24px rgba(148, 163, 184, 0.35), inset -6px -6px 14px rgba(148, 163, 184, 0.24), inset 8px 8px 16px #FFFFFF',
        borderWidth: '0px',
        borderStyle: 'solid',
      },
      buttonPrimary: {
        radius: corners('20px', '20px', '20px', '20px'),
        shadow:
          '0 8px 16px rgba(244, 63, 94, 0.28), inset 0 4px 8px rgba(255, 255, 255, 0.45), inset 0 -4px 8px rgba(190, 18, 60, 0.22)',
        borderWidth: '0px',
        borderStyle: 'solid',
      },
      buttonSecondary: {
        radius: corners('20px', '20px', '20px', '20px'),
        shadow:
          '0 8px 16px rgba(59, 130, 246, 0.24), inset 0 4px 8px rgba(255, 255, 255, 0.5), inset 0 -4px 8px rgba(30, 64, 175, 0.16)',
        borderWidth: '0px',
        borderStyle: 'solid',
      },
      badge: {
        radius: corners('14px', '14px', '14px', '14px'),
        shadow: 'none',
        borderWidth: '0px',
        borderStyle: 'solid',
      },
      input: {
        radius: corners('14px', '14px', '14px', '14px'),
        shadow: 'none',
        borderWidth: '0px',
        borderStyle: 'solid',
      },
    },
    typography: {
      display: "'Nunito Sans', sans-serif",
      body: "'Inter', sans-serif",
      mono: "'IBM Plex Mono', monospace",
      headlineTransform: 'none',
      headlineTracking: '-0.02em',
      headlineWeight: '800',
      transitionSpeed: '220ms',
    },
    texture: {
      kind: 'none',
      opacity: 0.15,
      color: 'transparent',
      scale: '12px',
    },
  },
  imageTreatment: {
    cssFilter: 'saturate(1.12) contrast(1.03)',
    mixBlendMode: 'normal',
    overlay: 'radial',
    overlayOpacity: 0.12,
    overlays: true,
  },
  aiDirectives: ai,
});
