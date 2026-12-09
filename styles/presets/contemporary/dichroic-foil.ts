import { defineKitPreset } from '@/styles/presets/_kit';
import { ornamentById } from '@/styles/presets/ornaments';

export const dichroicFoil = defineKitPreset({
  id: 'dichroic-foil',
  number: '91',
  name: '91. Iridescent Dichroic Foil',
  era: '2020-present',
  kicker: 'PRISM // FOLIO 07',
  headline: 'Dichroic Foil',
  subline:
    'Dichroic glass and holographic foil: violet, cyan and warm gold shifting across dark mirror surfaces with angular precision.',
  motifs: ['Dichroic Violet', 'Cyan Shift', 'Foil Gold', 'Dark Mirror'],
  editorial: {
    kicker: 'OPTICAL THIN FILM',
    title: 'Colour Without Pigment',
    excerpt:
      'Dichroic film creates colour through interference, not ink. The surface changes with the angle, which makes it impossible to capture in one flat swatch.',
  },
  fontsLabel: 'Space Grotesk + Space Mono',
  rulesLabel: '1px mirror edge // 14px card radius // dichroic gradient',
  display: "'Space Grotesk', sans-serif",
  body: "'Space Grotesk', sans-serif",
  mono: "'Space Mono', monospace",
  polarity: 'dark',
  colors: {
    page: '#0B0910',
    surface: '#15111C',
    surfaceAlt: '#221B2E',
    inset: '#050408',
    textPrimary: '#F2ECFF',
    textSecondary: '#A99AC2',
    textInverse: '#0B0910',
    accentPrimary: '#B28DFF',
    accentSecondary: '#5EE7DF',
    accentHighlight: '#FFB86B',
    border: '#3B2E52',
  },
  cardRadius: 14,
  controlRadius: 10,
  borderWidth: 1,
  shadow: '0 0 24px rgba(178,141,255,0.2)',
  weight: '600',
  tracking: '0.01em',
  texture: { kind: 'conic', opacity: 0.24, color: '#B28DFF', scale: '160px' },
  surfaceMaterial: {
    stageGradient:
      'radial-gradient(circle at 20% 20%, rgba(178, 141, 255, 0.22) 0%, rgba(94, 231, 223, 0.12) 45%, #0B0910 80%)',
    surfaceGradient:
      'conic-gradient(from 210deg at 30% 10%, rgba(178,141,255,0.18), rgba(94,231,223,0.12), rgba(255,196,120,0.1), rgba(178,141,255,0.18)), linear-gradient(135deg, rgba(34, 27, 46, 0.96) 0%, rgba(21, 17, 28, 0.98) 55%, rgba(44, 30, 62, 0.94) 100%)',
  },
  image: {
    cssFilter: 'saturate(1.5) contrast(1.1) hue-rotate(20deg)',
    mixBlendMode: 'screen',
    overlay: 'conic',
    overlayOpacity: 0.2,
    overlays: true,
  },
  icon: { glow: 'rgba(178,141,255,0.45)' },
  ornament: ornamentById('prism-seal'),
  vibe: 'Iridescent dichroic glass and foil: violet-cyan-gold interference colour on a dark mirror surface with angular precision.',
});
