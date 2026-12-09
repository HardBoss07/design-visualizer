import { corners, definePreset } from '@/styles/presets/_factory';
import { ornamentById } from '@/styles/presets/ornaments';
import type { AiDirectives } from '@/types/theme';

const ai: AiDirectives = {
  vibe: 'Cyanotype Blueprint - Deep Prussian blue drafting sheets, crisp white 1px hairline dimension rules, cross-hatched section fills, and uppercase architectural lettering. Treat Prussian Blue #0B3D66 as the governing material and 1px White Hairlines as the energy source.',
  layoutRules: [
    'Anchor the composition with 1px solid #FFFFFF // Radius: 0px // Diagonal section hatch.',
    'Use 1px White Hairlines only where the interface changes state.',
    'Let Cross-Hatched Fills carry structure, never decoration.',
    'At 1024px collapse to two columns; at 640px stack to one column with 44px controls.',
  ],
  doRules: [
    'Commit to Prussian Blue #0B3D66 and 1px White Hairlines as the full palette logic.',
    'Repeat CAD Dimension Grid as a recognizable wayfinding signature.',
    'Stamp each sheet corner with a bordered engineering titleblock.',
    'Keep borders and radii exactly as authored: 1px solid #FFFFFF // Radius: 0px // Diagonal section hatch.',
    'Use tabular numerics for all telemetry, indices and timestamps.',
  ],
  dontRules: [
    'Do not import generic SaaS gloss, blur or default indigo gradients.',
    'Do not round every corner; the four-corner radii are part of the identity.',
    'Do not use 1px White Hairlines for body text or large background fills.',
    'Do not exceed the authored border weight or shadow depth.',
  ],
  iconography: 'Stroke 1.5px with square caps and miter joins; reticle framing.',
};

export const blueprint = definePreset({
  id: 'blueprint',
  number: '12',
  name: '12. Blueprint & Architectural Drafting',
  era: '1842-1980s',
  kicker: 'DWG NO. A-104 // SCALE 1:50',
  headline: 'Cyanotype Blueprint',
  subline:
    'Deep Prussian blue drafting sheets, crisp white 1px hairline dimension rules, cross-hatched section fills, and uppercase architectural lettering.',
  motifs: [
    'Prussian Blue #0B3D66',
    '1px White Hairlines',
    'Cross-Hatched Fills',
    'CAD Dimension Grid',
  ],
  editorial: {
    kicker: 'TECHNICAL PATENT FILING',
    title: 'Orthographic Projection & Section',
    excerpt:
      'Invented by Sir John Herschel in 1842, potassium ferricyanide cyanotypes allowed rapid, exact reproduction of architectural and engineering plans.',
  },
  fontsLabel: 'IBM Plex Mono + Space Grotesk',
  rulesLabel: '1px solid #FFFFFF // Radius: 0px // Diagonal section hatch',
  iconStyle: {
    stroke: 1.5,
    cap: 'square',
    join: 'miter',
    frame: 'reticle',
    fillAccent: false,
    glow: 'none',
  },
  polarity: 'dark',
  tokens: {
    colors: {
      page: '#0B3D66',
      surface: '#0E4A7A',
      surfaceAlt: '#093254',
      inset: '#06233B',
      textPrimary: '#FFFFFF',
      textSecondary: '#B8DCFA',
      textInverse: '#0B3D66',
      accentPrimary: '#FFFFFF',
      accentSecondary: '#7CC4FA',
      accentHighlight: '#7CC4FA',
      border: 'rgba(255, 255, 255, 0.85)',
    },
    geometry: {
      card: {
        radius: corners('0px', '0px', '0px', '0px'),
        shadow: 'none',
        borderWidth: '1px',
        borderStyle: 'solid',
      },
      buttonPrimary: {
        radius: corners('0px', '0px', '0px', '0px'),
        shadow: 'none',
        borderWidth: '1px',
        borderStyle: 'solid',
      },
      buttonSecondary: {
        radius: corners('0px', '0px', '0px', '0px'),
        shadow: 'none',
        borderWidth: '1px',
        borderStyle: 'solid',
      },
      badge: {
        radius: corners('0px', '0px', '0px', '0px'),
        shadow: 'none',
        borderWidth: '1px',
        borderStyle: 'solid',
      },
      input: {
        radius: corners('0px', '0px', '0px', '0px'),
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
      headlineTracking: '0.08em',
      headlineWeight: '700',
      transitionSpeed: '180ms',
    },
    texture: {
      kind: 'grid',
      opacity: 0.22,
      color: '#DCEEFF',
      scale: '16px',
    },
  },
  imageTreatment: {
    cssFilter: 'grayscale(1) contrast(1.3) brightness(1.05)',
    mixBlendMode: 'screen',
    overlay: 'grid',
    overlayOpacity: 0.16,
    overlays: true,
  },
  ornament: ornamentById('stencil-batch-mark'),
  aiDirectives: ai,
});
