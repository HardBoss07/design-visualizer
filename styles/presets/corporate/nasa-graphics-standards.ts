import { defineKitPreset } from '@/styles/presets/_kit';
import { ornamentById } from '@/styles/presets/ornaments';

export const nasaGraphicsStandards = defineKitPreset({
  id: 'nasa-graphics-standards',
  number: '121',
  name: '121. NASA Graphics Standards Manual',
  era: '1975',
  kicker: 'NASA // GSFC-1975',
  headline: 'NASA Graphics Standards',
  subline:
    'The worm-era manual: modular red, white, and black geometry for aerospace clarity. Technical documentation as a mission system.',
  motifs: ['Worm Red', 'Modular Grid', 'Aerospace White', 'Technical Label'],
  editorial: {
    kicker: 'GRAPHICS STANDARDS MANUAL',
    title: 'The Worm Program',
    excerpt:
      'Danne and Blackburn replaced NASA’s ornate meatball with a stripped, modular logotype and rigorous layout rules. The system projected precision, futurism, and federal engineering confidence across every mission artifact.',
  },
  fontsLabel: 'Helvetica Neue + Nimbus Sans + IBM Plex Mono',
  rulesLabel: '2px rule // 0px radius // modular aerospace grid',
  display: "'Inter', 'Helvetica Neue', Helvetica, Arial, sans-serif",
  body: "'Inter', 'Nimbus Sans', 'Helvetica Neue', Arial, sans-serif",
  mono: "'IBM Plex Mono', 'Courier New', monospace",
  polarity: 'light',
  colors: {
    page: '#F5F5F3',
    surface: '#FFFFFF',
    surfaceAlt: '#ECECEC',
    inset: '#E2E2E2',
    textPrimary: '#111111',
    textSecondary: '#4A4A4A',
    textInverse: '#FFFFFF',
    accentPrimary: '#C62D1F', // NASA worm red (darkened for AA)
    accentSecondary: '#0B3D91', // NASA blue
    accentHighlight: '#E03A22',
    border: '#1A1A1A',
  },
  cardRadius: 0,
  controlRadius: 0,
  borderWidth: 2,
  borderStyle: 'solid',
  shadow: 'none',
  weight: '700',
  tracking: '0.04em',
  transform: 'uppercase',
  texture: { kind: 'none', opacity: 0, color: '#000000', scale: '0px' },
  image: {
    cssFilter: 'grayscale(1) contrast(1.12)',
    mixBlendMode: 'multiply',
    overlay: 'none',
    overlayOpacity: 0,
    overlays: false,
  },
  icon: {
    stroke: 2,
    cap: 'square',
    join: 'miter',
    frame: 'square',
    fillAccent: false,
    glow: 'none',
  },
  ornament: ornamentById('nasa-worm-rule'),
  vibe: 'NASA Graphics Standards Manual: worm-era red, stark black-and-white modularity, Helvetica precision, and aerospace institutional confidence.',
  extraDo: [
    'Use strict modular spacing and bold horizontal rules; every element should feel mission-documented.',
    'Use NASA red sparingly for key signals; pair with blue for secondary technical emphasis.',
  ],
  extraDont: [
    'Do not use decorative gradients, rounded consumer UI, or playful illustration.',
    'Do not clutter layouts; the manual’s power comes from reduction and consistency.',
  ],
});
