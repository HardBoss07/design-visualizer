import { corners, definePreset } from '@/styles/presets/_factory';
import { ornamentById } from '@/styles/presets/ornaments';
import type { AiDirectives } from '@/types/theme';

const ai: AiDirectives = {
  vibe: 'HI-FI STEREO VHS - Classic 4-band rainbow cassette tracking stripes, fluorescent rental store warning stickers, matte charcoal slipcase cardboard, and bold condensed type. Treat 4-Band Tracking Stripes as the governing material and Be Kind Rewind Yellow as the energy source.',
  layoutRules: [
    'Anchor the composition with 2px solid #FACC15 // Rainbow VHS header stripe // Hard offset.',
    'Use Be Kind Rewind Yellow only where the interface changes state.',
    'Let Matte Slipcase Black carry structure, never decoration.',
    'At 1024px collapse to two columns; at 640px stack to one column with 44px controls.',
  ],
  doRules: [
    'Commit to 4-Band Tracking Stripes and Be Kind Rewind Yellow as the full palette logic.',
    'Repeat T-120 Spool Spec as a recognizable wayfinding signature.',
    'Keep borders and radii exactly as authored: 2px solid #FACC15 // Rainbow VHS header stripe // Hard offset.',
    'Use tabular numerics for all telemetry, indices and timestamps.',
  ],
  dontRules: [
    'Do not import generic SaaS gloss, blur or default indigo gradients.',
    'Do not round every corner; the four-corner radii are part of the identity.',
    'Do not use Be Kind Rewind Yellow for body text or large background fills.',
    'Do not exceed the authored border weight or shadow depth.',
  ],
  iconography: 'Stroke 2.25px with square caps and miter joins; bevel framing, accent-filled.',
};

export const vhs = definePreset({
  id: 'vhs',
  number: '19',
  name: '19. VHS Sleeve & Rental Store Sticker',
  era: '1982-1998',
  kicker: 'BE KIND, PLEASE REWIND // T-120',
  headline: 'HI-FI STEREO VHS',
  subline:
    'Classic 4-band rainbow cassette tracking stripes, fluorescent rental store warning stickers, matte charcoal slipcase cardboard, and bold condensed type.',
  motifs: [
    '4-Band Tracking Stripes',
    'Be Kind Rewind Yellow',
    'Matte Slipcase Black',
    'T-120 Spool Spec',
  ],
  editorial: {
    kicker: 'VIDEO RENTAL ARCHIVE',
    title: 'Magnetic Tape & Retail Slipcases',
    excerpt:
      'Blank videocassette packaging turned technical tape grades (HGX, Hi-Fi, T-120) into bold geometric color bands.',
  },
  fontsLabel: 'Oswald + Space Grotesk',
  rulesLabel: '2px solid #FACC15 // Rainbow VHS header stripe // Hard offset',
  iconStyle: {
    stroke: 2.25,
    cap: 'square',
    join: 'miter',
    frame: 'bevel',
    fillAccent: true,
    glow: 'none',
  },
  polarity: 'dark',
  ornament: ornamentById('vhs-osd-play'),
  tokens: {
    colors: {
      page: '#18181B',
      surface: '#27272A',
      surfaceAlt: '#3F3F46',
      inset: '#09090B',
      textPrimary: '#FAFAFA',
      textSecondary: '#FACC15',
      textInverse: '#09090B',
      accentPrimary: '#E11D48',
      accentSecondary: '#FACC15',
      accentHighlight: '#F97316',
      border: '#FACC15',
    },
    geometry: {
      card: {
        radius: corners('4px', '4px', '4px', '4px'),
        shadow: '6px 6px 0 #E11D48',
        borderWidth: '2px',
        borderStyle: 'solid',
      },
      buttonPrimary: {
        radius: corners('4px', '4px', '4px', '4px'),
        shadow: '3px 3px 0 #FACC15',
        borderWidth: '2px',
        borderStyle: 'solid',
      },
      buttonSecondary: {
        radius: corners('4px', '4px', '4px', '4px'),
        shadow: '3px 3px 0 #FACC15',
        borderWidth: '2px',
        borderStyle: 'solid',
      },
      badge: {
        radius: corners('2px', '2px', '2px', '2px'),
        shadow: 'none',
        borderWidth: '2px',
        borderStyle: 'solid',
      },
      input: {
        radius: corners('2px', '2px', '2px', '2px'),
        shadow: 'none',
        borderWidth: '2px',
        borderStyle: 'solid',
      },
    },
    typography: {
      display: "'Oswald', sans-serif",
      body: "'Space Grotesk', sans-serif",
      mono: "'IBM Plex Mono', monospace",
      headlineTransform: 'uppercase',
      headlineTracking: '0.02em',
      headlineWeight: '700',
      transitionSpeed: '160ms',
    },
    texture: {
      kind: 'scanlines',
      opacity: 0.14,
      color: '#E11D48',
      scale: '8px',
    },
  },
  imageTreatment: {
    cssFilter: 'saturate(1.2) contrast(1.1)',
    mixBlendMode: 'hard-light',
    overlay: 'scanlines',
    overlayOpacity: 0.22,
    overlays: true,
  },
  aiDirectives: ai,
});
