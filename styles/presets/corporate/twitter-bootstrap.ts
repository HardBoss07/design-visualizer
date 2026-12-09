import { defineKitPreset } from '@/styles/presets/_kit';
import { ornamentById } from '@/styles/presets/ornaments';

export const twitterBootstrap = defineKitPreset({
  id: 'twitter-bootstrap',
  number: '125',
  name: '125. Twitter Bootstrap',
  era: '2011',
  kicker: 'BOOTSTRAP v3 // 12-COLUMN GRID',
  headline: 'Twitter Bootstrap',
  subline:
    'The default web that taught the web to ship. A 12-column grid, pill badges, and utilitarian blue actions for rapid, responsive prototypes.',
  motifs: ['12-Column Grid', 'Primary Blue Button', 'Pill Badge', 'Dashboard Gray'],
  editorial: {
    kicker: 'FRONT-END FRAMEWORK',
    title: 'Ship the Interface',
    excerpt:
      'Bootstrap democratized responsive layout and cross-browser components for teams without dedicated designers. Its blue-button-on-white dashboard grammar became the fastest path from idea to working product.',
  },
  fontsLabel: 'Helvetica Neue + System Sans + SF Mono',
  rulesLabel: '1px rule // 4px radius // 12-column dashboard panels',
  display: "'Helvetica Neue', 'Inter', Helvetica, Arial, sans-serif",
  body: "'Helvetica Neue', 'Inter', Helvetica, Arial, sans-serif",
  mono: "'IBM Plex Mono', 'SFMono-Regular', Menlo, Consolas, 'Liberation Mono', monospace",
  polarity: 'light',
  colors: {
    page: '#F8F9FA',
    surface: '#FFFFFF',
    surfaceAlt: '#E9ECEF',
    inset: '#DEE2E6',
    textPrimary: '#212529',
    textSecondary: '#495057',
    textInverse: '#FFFFFF',
    accentPrimary: '#0D6EFD', // Bootstrap 5 blue
    accentSecondary: '#5C636A', // secondary gray
    accentHighlight: '#0A58CA',
    border: '#CED4DA',
  },
  cardRadius: 4,
  controlRadius: 4,
  borderWidth: 1,
  borderStyle: 'solid',
  shadow: '0 1px 2px rgba(0,0,0,0.05)',
  weight: '500',
  tracking: '0',
  transform: 'none',
  texture: { kind: 'none', opacity: 0, color: '#000000', scale: '0px' },
  image: {
    cssFilter: 'saturate(0.9) contrast(1.02)',
    mixBlendMode: 'normal',
    overlay: 'none',
    overlayOpacity: 0,
    overlays: false,
  },
  icon: {
    stroke: 1.75,
    cap: 'round',
    join: 'round',
    frame: 'circle',
    fillAccent: false,
    glow: 'none',
  },
  ornament: ornamentById('bootstrap-grid'),
  vibe: 'Twitter Bootstrap: white dashboard surfaces, 12-column utility grid, primary blue actions, pill badges, and pragmatic responsive SaaS clarity.',
  extraDo: [
    'Use clear labels, consistent spacing, and familiar button/badge/form patterns that feel instantly usable.',
    'Keep the grid orderly and responsive; utility and speed are the aesthetic.',
  ],
  extraDont: [
    'Do not add expressive art-direction, unusual textures, or bespoke editorial drama.',
    'Do not break conventions for novelty; Bootstrap’s power is predictable familiarity.',
  ],
});
