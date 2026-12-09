import { defineKitPreset } from '@/styles/presets/_kit';
import { ornamentById } from '@/styles/presets/ornaments';

export const flatDesignMetro = defineKitPreset({
  id: 'flat-design-metro',
  number: '116',
  name: '116. Flat Design & Microsoft Metro / Modern UI',
  era: 'c. 2010 - 2015',
  kicker: 'METRO UI // AUTHENTICALLY DIGITAL',
  headline: 'Flat Design / Metro',
  subline:
    'No shadows, no bevels, no faux texture. Solid color tiles, crisp typography, and edge-to-edge grid choreography built for touch.',
  motifs: ['Solid Tile', 'Edge-to-Edge Grid', 'Chromeless Type', 'Motion Accent'],
  editorial: {
    kicker: 'MODERN UI',
    title: 'Content Before Chrome',
    excerpt:
      'Metro stripped away skeuomorphic leather and gloss once touchscreens no longer needed metaphors. Flat planes, bold color, and typographic hierarchy made interfaces fast, scalable, and unmistakably digital.',
  },
  fontsLabel: 'Segoe UI + Source Sans 3 + Consolas',
  rulesLabel: '0px shadow // 0px radius // solid tile grid',
  display: "'Source Sans 3', 'Segoe UI', 'Helvetica Neue', Arial, sans-serif",
  body: "'Source Sans 3', 'Segoe UI', 'Helvetica Neue', Arial, sans-serif",
  mono: "'Consolas', 'Cascadia Mono', 'Courier New', monospace",
  polarity: 'light',
  colors: {
    page: '#F2F2F2',
    surface: '#FFFFFF',
    surfaceAlt: '#E6E6E6',
    inset: '#D9D9D9',
    textPrimary: '#1A1A1A',
    textSecondary: '#4D4D4D',
    textInverse: '#FFFFFF',
    accentPrimary: '#0067B8', // Microsoft blue, AA with white
    accentSecondary: '#107C10', // Metro green
    accentHighlight: '#CA5010', // Metro orange
    border: '#C8C8C8',
  },
  cardRadius: 0,
  controlRadius: 0,
  borderWidth: 1,
  borderStyle: 'solid',
  shadow: 'none',
  weight: '600',
  tracking: '0',
  transform: 'none',
  texture: { kind: 'none', opacity: 0, color: '#000000', scale: '0px' },
  image: {
    cssFilter: 'saturate(0.95) contrast(1.02)',
    mixBlendMode: 'normal',
    overlay: 'none',
    overlayOpacity: 0,
    overlays: false,
  },
  icon: {
    stroke: 1.5,
    cap: 'square',
    join: 'miter',
    frame: 'square',
    fillAccent: false,
    glow: 'none',
  },
  ornament: ornamentById('metro-tile-grid'),
  vibe: 'Microsoft Metro / Flat Design: solid color tiles, no shadows, crisp Segoe typography, edge-to-edge grid, and authentically digital clarity.',
  extraDo: [
    'Use large typographic hierarchy and flat color blocks to create structure without decoration.',
    'Keep motion and emphasis functional; color is the primary signal, not texture or depth.',
  ],
  extraDont: [
    'Do not add drop shadows, bevels, gradients, gloss, or skeuomorphic textures.',
    'Do not round corners into soft pills; Metro geometry is crisp and rectangular.',
  ],
});
