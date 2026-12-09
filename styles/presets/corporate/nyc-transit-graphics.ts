import { defineKitPreset } from '@/styles/presets/_kit';
import { ornamentById } from '@/styles/presets/ornaments';

export const nycTransitGraphics = defineKitPreset({
  id: 'nyc-transit-graphics',
  number: '120',
  name: '120. NYC Transit Authority Graphics Standards Manual',
  era: '1970',
  kicker: 'NYCTA // WAYFINDING STANDARD',
  headline: 'NYC Transit Graphics',
  subline:
    'Vignelli and Noorda’s subway system: Helvetica discipline, heavy rule bars, and color-coded route bullets that turn chaos into civic order.',
  motifs: ['Route Bullet', 'Helvetica Rule', 'Wayfinding Grid', 'Subway Black/White'],
  editorial: {
    kicker: 'GRAPHICS STANDARDS MANUAL',
    title: 'The City, Legible',
    excerpt:
      'The 1970 NYCTA manual replaced a patchwork of subway signs with a unified navigation language. Black bars, white type, and color-coded line bullets made movement through New York readable at a glance.',
  },
  fontsLabel: 'Helvetica Neue + Arial + IBM Plex Mono',
  rulesLabel: '4px rule bar // 999px bullet radius // strict wayfinding grid',
  display: "'Inter', 'Helvetica Neue', Helvetica, Arial, sans-serif",
  body: "'Inter', 'Helvetica Neue', Helvetica, Arial, sans-serif",
  mono: "'IBM Plex Mono', 'Courier New', monospace",
  polarity: 'light',
  colors: {
    page: '#F2F2F2',
    surface: '#FFFFFF',
    surfaceAlt: '#E9E9E9',
    inset: '#111111',
    textPrimary: '#111111',
    textSecondary: '#3D3D3D',
    textInverse: '#FFFFFF',
    accentPrimary: '#007A3D', // subway green (AA on white)
    accentSecondary: '#0039A6', // subway blue
    accentHighlight: '#B85C00', // subway orange (AA)
    border: '#111111',
  },
  cardRadius: 0,
  controlRadius: 0,
  borderWidth: 2,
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
    frame: 'circle',
    fillAccent: true,
    glow: 'none',
  },
  ornament: ornamentById('nyc-bullet-cluster'),
  vibe: 'NYC Transit Graphics Standards Manual: Helvetica on white, heavy black bars, color-coded route bullets, and uncompromising civic wayfinding clarity.',
  extraDo: [
    'Use strong horizontal bars and circular badge/icon framing to echo route bullets and station signage.',
    'Keep typography neutral and direct; information hierarchy should be instantly scannable.',
  ],
  extraDont: [
    'Do not use decorative fonts, gradients, or ornamental textures.',
    'Do not soften the system with rounded cards; signage geometry should feel authoritative and clear.',
  ],
});
