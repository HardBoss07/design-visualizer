import { corners, definePreset } from '@/styles/presets/_factory';
import { ornamentById } from '@/styles/presets/ornaments';
import type { AiDirectives } from '@/types/theme';

const ai: AiDirectives = {
  vibe: 'Liquid Chrome Y2K - Icy metallic silver gradients, specular chrome display lettering, translucent sky-blue polycarbonate curves, and futuristic millennium optimism. Treat Liquid Chrome Gradients as the governing material and Ice Blue Polycarbonate as the energy source.',
  layoutRules: [
    'Anchor the composition with 2px solid #7DD3FC // Radius: 18px // Metallic silver & ice sheen.',
    'Use Ice Blue Polycarbonate only where the interface changes state.',
    'Let Aerodynamic Curves carry structure, never decoration.',
    'At 1024px collapse to two columns; at 640px stack to one column with 44px controls.',
  ],
  doRules: [
    'Commit to Liquid Chrome Gradients and Ice Blue Polycarbonate as the full palette logic.',
    'Repeat Millennium Silver as a recognizable wayfinding signature.',
    'Keep borders and radii exactly as authored: 2px solid #7DD3FC // Radius: 18px // Metallic silver & ice sheen.',
    'Use tabular numerics for all telemetry, indices and timestamps.',
  ],
  dontRules: [
    'Do not import generic SaaS gloss, blur or default indigo gradients.',
    'Do not round every corner; the four-corner radii are part of the identity.',
    'Do not use Ice Blue Polycarbonate for body text or large background fills.',
    'Do not exceed the authored border weight or shadow depth.',
  ],
  iconography:
    'Stroke 2px with round caps and round joins; circle framing, rgba(56,189,248,0.5) glow, accent-filled.',
};

export const y2k = definePreset({
  id: 'y2k',
  number: '29',
  name: '29. Y2K Liquid Chrome & Cybercore',
  era: '1999-2003',
  kicker: 'MILLENNIUM // CYBERCORE 2000',
  headline: 'Liquid Chrome Y2K',
  subline:
    'Icy metallic silver gradients, specular chrome display lettering, translucent sky-blue polycarbonate curves, and futuristic millennium optimism.',
  motifs: [
    'Liquid Chrome Gradients',
    'Ice Blue Polycarbonate',
    'Aerodynamic Curves',
    'Millennium Silver',
  ],
  editorial: {
    kicker: 'PS2 & IMAC G3 ERA',
    title: 'Aerodynamic Silver & Translucent Ice',
    excerpt:
      'Turn-of-the-millennium industrial and web design replaced beige boxes with curved translucent shells and reflective liquid-metal logos.',
  },
  fontsLabel: 'Orbitron + Inter',
  rulesLabel: '2px solid #7DD3FC // Radius: 18px // Metallic silver & ice sheen',
  iconStyle: {
    stroke: 2,
    cap: 'round',
    join: 'round',
    frame: 'circle',
    fillAccent: true,
    glow: 'rgba(56,189,248,0.5)',
  },
  polarity: 'light',
  tokens: {
    colors: {
      page: '#DBEAFE',
      surface: '#F0F9FF',
      surfaceAlt: '#E0F2FE',
      inset: '#0F172A',
      textPrimary: '#0F172A',
      textSecondary: '#0284C7',
      textInverse: '#7DD3FC',
      accentPrimary: '#0284C7',
      accentSecondary: '#6366F1',
      accentHighlight: '#38BDF8',
      border: '#7DD3FC',
    },
    geometry: {
      card: {
        radius: corners('20px', '20px', '20px', '20px'),
        shadow: '0 10px 25px rgba(2, 132, 199, 0.18)',
        borderWidth: '2px',
        borderStyle: 'solid',
      },
      buttonPrimary: {
        radius: corners('14px', '14px', '14px', '14px'),
        shadow: '0 4px 10px rgba(2, 132, 199, 0.25)',
        borderWidth: '2px',
        borderStyle: 'solid',
      },
      buttonSecondary: {
        radius: corners('14px', '14px', '14px', '14px'),
        shadow: '0 4px 10px rgba(2, 132, 199, 0.25)',
        borderWidth: '2px',
        borderStyle: 'solid',
      },
      badge: {
        radius: corners('10px', '10px', '10px', '10px'),
        shadow: 'none',
        borderWidth: '2px',
        borderStyle: 'solid',
      },
      input: {
        radius: corners('10px', '10px', '10px', '10px'),
        shadow: 'none',
        borderWidth: '2px',
        borderStyle: 'solid',
      },
    },
    typography: {
      display: "'Orbitron', sans-serif",
      body: "'Inter', sans-serif",
      mono: "'IBM Plex Mono', monospace",
      headlineTransform: 'uppercase',
      headlineTracking: '0.02em',
      headlineWeight: '800',
      transitionSpeed: '200ms',
    },
    texture: {
      kind: 'radial',
      opacity: 0.18,
      color: '#6366F1',
      scale: '40px',
    },
    surfaceMaterial: {
      stageGradient: 'linear-gradient(160deg, #E0F2FE 0%, #BAE6FD 48%, #E0E7FF 100%)',
      surfaceGradient:
        'radial-gradient(circle at 30% 24%, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.32) 24%, transparent 48%), linear-gradient(180deg, #FFFFFF 0%, #E6F4FF 100%)',
    },
  },
  imageTreatment: {
    cssFilter: 'saturate(1.35) contrast(1.1) brightness(1.04)',
    mixBlendMode: 'overlay',
    overlay: 'radial',
    overlayOpacity: 0.24,
    overlays: true,
  },
  ornament: ornamentById('y2k-chrome-pill'),
  aiDirectives: ai,
});
