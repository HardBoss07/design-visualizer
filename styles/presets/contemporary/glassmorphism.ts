import { corners, definePreset } from '@/styles/presets/_factory';
import { ornamentById } from '@/styles/presets/ornaments';
import type { AiDirectives } from '@/types/theme';

const ai: AiDirectives = {
  vibe: 'Frosted Glassmorphism - Layered translucent frosted-glass panes floating above a vivid indigo-magenta-cyan mesh gradient, edged with crisp 1px specular rim highlights. Treat Frosted Backdrop Blur as the governing material and 1px Specular Rim Borders as the energy source.',
  layoutRules: [
    'Anchor the composition with 1px solid rgba(255,255,255,0.48) // Radius: 18px // Backdrop blur.',
    'Use 1px Specular Rim Borders only where the interface changes state.',
    'Let Indigo-Magenta Mesh BG carry structure, never decoration.',
    'At 1024px collapse to two columns; at 640px stack to one column with 44px controls.',
  ],
  doRules: [
    'Commit to Frosted Backdrop Blur and 1px Specular Rim Borders as the full palette logic.',
    'Repeat Layered Depth Planes as a recognizable wayfinding signature.',
    'Keep borders and radii exactly as authored: 1px solid rgba(255,255,255,0.48) // Radius: 18px // Backdrop blur.',
    'Use tabular numerics for all telemetry, indices and timestamps.',
  ],
  dontRules: [
    'Do not import generic SaaS gloss, blur or default indigo gradients.',
    'Do not round every corner; the four-corner radii are part of the identity.',
    'Do not use 1px Specular Rim Borders for body text or large background fills.',
    'Do not exceed the authored border weight or shadow depth.',
  ],
  iconography:
    'Stroke 1.85px with round caps and round joins; circle framing, rgba(255,255,255,0.45) glow.',
};

export const glassmorphism = definePreset({
  id: 'glassmorphism',
  number: '46',
  name: '46. Glassmorphism & Frosted Acrylic',
  era: '2020-Present',
  kicker: 'BACKDROP-BLUR(28PX) // ACRYLIC',
  headline: 'Frosted Glassmorphism',
  subline:
    'Layered translucent frosted-glass panes floating above a vivid indigo-magenta-cyan mesh gradient, edged with crisp 1px specular rim highlights.',
  motifs: [
    'Frosted Backdrop Blur',
    '1px Specular Rim Borders',
    'Indigo-Magenta Mesh BG',
    'Layered Depth Planes',
  ],
  editorial: {
    kicker: 'SPATIAL & TRANSLUCENT UI',
    title: 'Depth Through Optical Refraction',
    excerpt:
      'Translucent acrylic panels preserve spatial context of background light fields while maintaining crisp foreground typographic contrast.',
  },
  fontsLabel: 'Inter + IBM Plex Mono',
  rulesLabel: '1px solid rgba(255,255,255,0.48) // Radius: 18px // Backdrop blur',
  iconStyle: {
    stroke: 1.85,
    cap: 'round',
    join: 'round',
    frame: 'circle',
    fillAccent: false,
    glow: 'rgba(255,255,255,0.45)',
  },
  polarity: 'dark',
  tokens: {
    colors: {
      page: '#0F172A',
      surface: 'rgba(255, 255, 255, 0.14)',
      surfaceAlt: 'rgba(255, 255, 255, 0.1)',
      inset: 'rgba(15, 23, 42, 0.72)',
      textPrimary: '#FFFFFF',
      textSecondary: '#BAE6FD',
      textInverse: '#38BDF8',
      accentPrimary: '#38BDF8',
      accentSecondary: '#F472B6',
      accentHighlight: '#34D399',
      border: 'rgba(255, 255, 255, 0.48)',
    },
    geometry: {
      card: {
        radius: corners('20px', '20px', '20px', '20px'),
        shadow:
          '0 8px 32px rgba(15, 23, 42, 0.14), 0 2px 6px rgba(15, 23, 42, 0.08), inset 0 1px 0 0 rgba(255, 255, 255, 0.65), inset 0 0 0 1px rgba(255, 255, 255, 0.14), inset 0 -1px 0 0 rgba(0, 0, 0, 0.08)',
        borderWidth: '1px',
        borderStyle: 'solid',
      },
      buttonPrimary: {
        radius: corners('14px', '14px', '14px', '14px'),
        shadow: '0 4px 14px rgba(56, 189, 248, 0.35)',
        borderWidth: '1px',
        borderStyle: 'solid',
      },
      buttonSecondary: {
        radius: corners('14px', '14px', '14px', '14px'),
        shadow: '0 4px 14px rgba(56, 189, 248, 0.35)',
        borderWidth: '1px',
        borderStyle: 'solid',
      },
      badge: {
        radius: corners('10px', '10px', '10px', '10px'),
        shadow: 'none',
        borderWidth: '1px',
        borderStyle: 'solid',
      },
      input: {
        radius: corners('10px', '10px', '10px', '10px'),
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
      transitionSpeed: '220ms',
    },
    texture: {
      kind: 'radial',
      opacity: 0.16,
      color: '#38BDF8',
      scale: '48px',
    },
    surfaceMaterial: {
      backdropBlur: 'blur(28px) saturate(180%) brightness(1.06)',
      stageGradient:
        'radial-gradient(at 15% 20%, rgba(168, 85, 247, 0.42) 0%, transparent 55%), radial-gradient(at 85% 25%, rgba(56, 189, 248, 0.36) 0%, transparent 55%), radial-gradient(at 50% 85%, rgba(244, 114, 182, 0.28) 0%, transparent 55%), #0F172A',
      surfaceGradient:
        "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='160' height='160' filter='url(%23n)' opacity='0.035'/%3E%3C/svg%3E\"), linear-gradient(135deg, rgba(255, 255, 255, 0.28) 0%, rgba(255, 255, 255, 0.06) 45%, rgba(255, 255, 255, 0) 60%, rgba(255, 255, 255, 0.12) 100%)",
    },
  },
  imageTreatment: {
    cssFilter: 'saturate(1.15) contrast(1.02) brightness(1.05)',
    mixBlendMode: 'soft-light',
    overlay: 'diagonal',
    overlayOpacity: 0.16,
    overlays: true,
  },
  ornament: ornamentById('glass-caustic'),
  aiDirectives: ai,
});
