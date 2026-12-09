import { defineKitPreset } from '@/styles/presets/_kit';
import { ornamentById } from '@/styles/presets/ornaments';

export const uberBaseWeb = defineKitPreset({
  id: 'uber-base-web',
  number: '129',
  name: '129. Uber Base Web',
  era: '2018',
  kicker: 'BASE WEB // MOVE FAST',
  headline: 'Uber Base Web',
  subline:
    'High-contrast monochrome for motion at street level. Black, white, and urgent signal color make routes, states, and actions readable in sunlight.',
  motifs: ['Monochrome Field', 'Map Signal', 'Transit Black', 'Status Accent'],
  editorial: {
    kicker: 'MOBILITY DESIGN SYSTEM',
    title: 'Clarity in Motion',
    excerpt:
      'Uber Base Web strips interface chrome to black-and-white fundamentals so real-time maps and dispatch states can carry urgency. The system favors instant legibility, fast scanning, and decisive action.',
  },
  fontsLabel: 'Helvetica Neue + Inter + IBM Plex Mono',
  rulesLabel: '1px rule // 0px radius // high-contrast transit panels',
  display: "'Inter', 'Helvetica Neue', Arial, sans-serif",
  body: "'Inter', 'Helvetica Neue', Arial, sans-serif",
  mono: "'IBM Plex Mono', 'SFMono-Regular', monospace",
  polarity: 'light',
  colors: {
    page: '#F6F6F6',
    surface: '#FFFFFF',
    surfaceAlt: '#EEEEEE',
    inset: '#E2E2E2',
    textPrimary: '#000000',
    textSecondary: '#4B4B4B',
    textInverse: '#FFFFFF',
    accentPrimary: '#000000',
    accentSecondary: '#276EF1', // map/action blue
    accentHighlight: '#05944F', // go/success green
    border: '#000000',
  },
  cardRadius: 0,
  controlRadius: 0,
  borderWidth: 1,
  borderStyle: 'solid',
  shadow: 'none',
  weight: '700',
  tracking: '0',
  transform: 'none',
  texture: { kind: 'none', opacity: 0, color: '#000000', scale: '0px' },
  image: {
    cssFilter: 'grayscale(1) contrast(1.1)',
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
  ornament: ornamentById('uber-grid'),
  vibe: 'Uber Base Web: stark black-and-white utility, map-like signal accents, zero ornament, and instant legibility for real-time mobility.',
  extraDo: [
    'Use strong typographic contrast and clear state labels for real-time status and routing.',
    'Keep color functional: black/white for structure, blue/green only for action and live state.',
  ],
  extraDont: [
    'Do not add decorative brand gradients, soft shadows, or expressive illustration.',
    'Do not use low-contrast gray-on-gray text; outdoor legibility is the priority.',
  ],
});
