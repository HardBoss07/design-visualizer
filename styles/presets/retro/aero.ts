import { corners, definePreset } from '@/styles/presets/_factory';
import { ornamentById } from '@/styles/presets/ornaments';
import type { AiDirectives } from '@/types/theme';

const ai: AiDirectives = {
  vibe: 'Frutiger Aero - Luminous sky-to-meadow gradients, translucent frosted glass panes, specular gel Aqua buttons, and optimistic humanist eco-technology. Treat Sky & Meadow Gradient as the governing material and Translucent Aero Glass as the energy source.',
  layoutRules: [
    'Anchor the composition with 1px solid rgba(255,255,255,0.85) // Radius: 16px // Glossy Aqua gel.',
    'Use Translucent Aero Glass only where the interface changes state.',
    'Let Specular Gel Buttons carry structure, never decoration.',
    'At 1024px collapse to two columns; at 640px stack to one column with 44px controls.',
  ],
  doRules: [
    'Commit to Sky & Meadow Gradient and Translucent Aero Glass as the full palette logic.',
    'Repeat Eco-Tech Optimism as a recognizable wayfinding signature.',
    'Keep borders and radii exactly as authored: 1px solid rgba(255,255,255,0.85) // Radius: 16px // Glossy Aqua gel.',
    'Use tabular numerics for all telemetry, indices and timestamps.',
  ],
  dontRules: [
    'Do not import generic SaaS gloss, blur or default indigo gradients.',
    'Do not round every corner; the four-corner radii are part of the identity.',
    'Do not use Translucent Aero Glass for body text or large background fills.',
    'Do not exceed the authored border weight or shadow depth.',
  ],
  iconography:
    'Stroke 2px with round caps and round joins; circle framing, rgba(2,132,199,0.4) glow, accent-filled.',
};

export const aero = definePreset({
  id: 'aero',
  number: '30',
  name: '30. Frutiger Aero / Glossy Aqua (2006)',
  era: '2005-2012',
  kicker: 'AERO GLASS // ECO-FUTURE 2007',
  headline: 'Frutiger Aero',
  subline:
    'Luminous sky-to-meadow gradients, translucent frosted glass panes, specular gel Aqua buttons, and optimistic humanist eco-technology.',
  motifs: [
    'Sky & Meadow Gradient',
    'Translucent Aero Glass',
    'Specular Gel Buttons',
    'Eco-Tech Optimism',
  ],
  editorial: {
    kicker: 'VISTA & AQUA INTERFACE ERA',
    title: 'Water, Sunlight, and Glass Translucency',
    excerpt:
      'Frutiger Aero envisioned digital interfaces as clean sunlit terrariums-combining glossy water-droplet buttons with nature photography.',
  },
  fontsLabel: 'Inter + Space Grotesk',
  rulesLabel: '1px solid rgba(255,255,255,0.85) // Radius: 16px // Glossy Aqua gel',
  iconStyle: {
    stroke: 2,
    cap: 'round',
    join: 'round',
    frame: 'circle',
    fillAccent: true,
    glow: 'rgba(2,132,199,0.4)',
  },
  polarity: 'light',
  ornament: ornamentById('aero-glass-orb'),
  tokens: {
    colors: {
      page: '#7DD3FC',
      surface: 'rgba(255, 255, 255, 0.84)',
      surfaceAlt: 'rgba(240, 249, 255, 0.78)',
      inset: '#064E3B',
      textPrimary: '#0F172A',
      textSecondary: '#0369A1',
      textInverse: '#A7F3D0',
      accentPrimary: '#0284C7',
      accentSecondary: '#16A34A',
      accentHighlight: '#22C55E',
      border: 'rgba(255, 255, 255, 0.85)',
    },
    geometry: {
      card: {
        radius: corners('16px', '16px', '16px', '16px'),
        shadow: '0 12px 28px rgba(3, 105, 161, 0.22)',
        borderWidth: '1px',
        borderStyle: 'solid',
      },
      buttonPrimary: {
        radius: corners('12px', '12px', '12px', '12px'),
        shadow: '0 4px 12px rgba(2, 132, 199, 0.35)',
        borderWidth: '1px',
        borderStyle: 'solid',
      },
      buttonSecondary: {
        radius: corners('12px', '12px', '12px', '12px'),
        shadow: '0 4px 12px rgba(2, 132, 199, 0.35)',
        borderWidth: '1px',
        borderStyle: 'solid',
      },
      badge: {
        radius: corners('8px', '8px', '8px', '8px'),
        shadow: 'none',
        borderWidth: '1px',
        borderStyle: 'solid',
      },
      input: {
        radius: corners('8px', '8px', '8px', '8px'),
        shadow: 'none',
        borderWidth: '1px',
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
      transitionSpeed: '200ms',
    },
    texture: {
      kind: 'radial',
      opacity: 0.16,
      color: '#A7F3D0',
      scale: '48px',
    },
    surfaceMaterial: {
      backdropBlur: 'blur(16px) saturate(1.4)',
      stageGradient:
        'linear-gradient(160deg, #0EA5E9 0%, #7DD3FC 38%, #BAE6FD 55%, #A7F3D0 78%, #4ADE80 100%)',
      surfaceGradient:
        'linear-gradient(180deg, rgba(255, 255, 255, 0.92) 0%, rgba(232, 246, 255, 0.78) 100%)',
    },
  },
  imageTreatment: {
    cssFilter: 'saturate(1.35) contrast(1.1) brightness(1.04)',
    mixBlendMode: 'overlay',
    overlay: 'radial',
    overlayOpacity: 0.24,
    overlays: true,
  },
  aiDirectives: ai,
});
