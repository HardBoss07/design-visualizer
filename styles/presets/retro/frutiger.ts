import { corners, definePreset } from '@/styles/presets/_factory';
import { ornamentById } from '@/styles/presets/ornaments';
import type { AiDirectives } from '@/types/theme';

const ai: AiDirectives = {
  vibe: 'Frutiger Metro - Crisp sky-white surfaces, glossy candy-colored ribbons, radial sunburst backdrops, energetic vector silhouettes, and optimistic humanistic sans-serifs. Treat Sky Blue #00A8E8 as the governing material and Candy Magenta & Lime as the energy source.',
  layoutRules: [
    'Anchor the composition with 2px solid #BAE6FD // Radius: 18px // Glossy sky shadow.',
    'Use Candy Magenta & Lime only where the interface changes state.',
    'Let Radial Sunburst carry structure, never decoration.',
    'At 1024px collapse to two columns; at 640px stack to one column with 44px controls.',
  ],
  doRules: [
    'Commit to Sky Blue #00A8E8 and Candy Magenta & Lime as the full palette logic.',
    'Repeat Glossy Gel Buttons as a recognizable wayfinding signature.',
    'Keep borders and radii exactly as authored: 2px solid #BAE6FD // Radius: 18px // Glossy sky shadow.',
    'Use tabular numerics for all telemetry, indices and timestamps.',
  ],
  dontRules: [
    'Do not import generic SaaS gloss, blur or default indigo gradients.',
    'Do not round every corner; the four-corner radii are part of the identity.',
    'Do not use Candy Magenta & Lime for body text or large background fills.',
    'Do not exceed the authored border weight or shadow depth.',
  ],
  iconography:
    'Stroke 2.25px with round caps and round joins; circle framing, rgba(0,168,232,0.35) glow, accent-filled.',
};

export const frutiger = definePreset({
  id: 'frutiger',
  number: '27',
  name: '27. Frutiger Metro / Vector Flourish (2000s)',
  era: '2004-2011',
  kicker: 'VECTOR GROOVE // WII & IPOD ERA',
  headline: 'Frutiger Metro',
  subline:
    'Crisp sky-white surfaces, glossy candy-colored ribbons, radial sunburst backdrops, energetic vector silhouettes, and optimistic humanistic sans-serifs.',
  motifs: ['Sky Blue #00A8E8', 'Candy Magenta & Lime', 'Radial Sunburst', 'Glossy Gel Buttons'],
  editorial: {
    kicker: 'MID-2000S DIGITAL OPTIMISM',
    title: 'Playful Energy & Glossy Motion',
    excerpt:
      'Seen across early iPod silhouettes, Nintendo Wii channels, and lifestyle portals-merging flat vector flourishes with tactile gel highlights.',
  },
  fontsLabel: 'Inter + Space Grotesk',
  rulesLabel: '2px solid #BAE6FD // Radius: 18px // Glossy sky shadow',
  iconStyle: {
    stroke: 2.25,
    cap: 'round',
    join: 'round',
    frame: 'circle',
    fillAccent: true,
    glow: 'rgba(0,168,232,0.35)',
  },
  polarity: 'light',
  tokens: {
    colors: {
      page: '#E8F6FF',
      surface: '#FFFFFF',
      surfaceAlt: '#F0F9FF',
      inset: '#0C4A6E',
      textPrimary: '#0F172A',
      textSecondary: '#0284C7',
      textInverse: '#FFFFFF',
      accentPrimary: '#00A8E8',
      accentSecondary: '#FF4D8D',
      accentHighlight: '#8AC926',
      border: '#BAE6FD',
    },
    geometry: {
      card: {
        radius: corners('20px', '20px', '20px', '20px'),
        shadow: '0 10px 25px rgba(0, 168, 232, 0.14)',
        borderWidth: '2px',
        borderStyle: 'solid',
      },
      buttonPrimary: {
        radius: corners('14px', '14px', '14px', '14px'),
        shadow: '0 4px 10px rgba(0, 168, 232, 0.3)',
        borderWidth: '2px',
        borderStyle: 'solid',
      },
      buttonSecondary: {
        radius: corners('14px', '14px', '14px', '14px'),
        shadow: '0 4px 10px rgba(0, 168, 232, 0.3)',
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
      display: "'Plus Jakarta Sans', 'Frutiger', 'Inter', sans-serif",
      body: "'Plus Jakarta Sans', 'Frutiger', 'Inter', sans-serif",
      mono: "'IBM Plex Mono', monospace",
      headlineTransform: 'none',
      headlineTracking: '-0.03em',
      headlineWeight: '800',
      transitionSpeed: '200ms',
    },
    texture: {
      kind: 'conic',
      opacity: 0.14,
      color: '#FF4D8D',
      scale: '96px',
    },
    surfaceMaterial: {
      stageGradient: 'linear-gradient(145deg, #E8F6FF 0%, #C8ECFF 55%, #E4FBE8 100%)',
      surfaceGradient:
        'linear-gradient(180deg, #FFFFFF 0%, #F0F9FF 42%, #DDF2FF 50%, #FFFFFF 58%, #F0F9FF 100%)',
    },
  },
  imageTreatment: {
    cssFilter: 'saturate(1.25) contrast(1.06) brightness(1.03)',
    mixBlendMode: 'normal',
    overlay: 'radial',
    overlayOpacity: 0.14,
    overlays: true,
  },
  ornament: ornamentById('metro-flourish'),
  aiDirectives: ai,
});
