import { defineKitPreset } from '@/styles/presets/_kit';
import { ornamentById } from '@/styles/presets/ornaments';

export const govukDesignSystem = defineKitPreset({
  id: 'govuk-design-system',
  number: '142',
  name: '142. GOV.UK Design System',
  era: '2012',
  kicker: 'GOV.UK // PUBLIC SERVICE',
  headline: 'GOV.UK Design System',
  subline:
    'Radical civic functionalism: black on white, oversized type, no decorative chrome, and one clear thing per page. Government made plain.',
  motifs: ['Crown Black', 'Focus Yellow', 'One Thing Per Page', 'Plain English'],
  editorial: {
    kicker: 'CIVIC DESIGN SYSTEM',
    title: 'Do the Hard Work to Make It Simple',
    excerpt:
      'GOV.UK replaced confusing bureaucratic portals with plain-English, single-question flows. Stark contrast, GDS Transport-style clarity, and zero ornament signal public accountability and universal access to essential services.',
  },
  fontsLabel: 'GDS Transport / Arial + Arial + IBM Plex Mono',
  rulesLabel: '0px radius // 3px focus rule // no shadow, no chrome',
  display: "'Work Sans', 'Arial', 'Helvetica Neue', Helvetica, sans-serif",
  body: "'Work Sans', 'Arial', 'Helvetica Neue', Helvetica, sans-serif",
  mono: "'IBM Plex Mono', 'Courier New', monospace",
  polarity: 'light',
  colors: {
    page: '#FFFFFF',
    surface: '#F3F2F1',
    surfaceAlt: '#EDEBE9',
    inset: '#FFFFFF',
    textPrimary: '#0B0C0C',
    textSecondary: '#505A5F',
    textInverse: '#FFFFFF',
    accentPrimary: '#1D70B8', // GOV.UK link blue
    accentSecondary: '#00703C', // GOV.UK green
    accentHighlight: '#FFDD00', // focus yellow
    border: '#0B0C0C',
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
    cssFilter: 'grayscale(0.1) contrast(1.02)',
    mixBlendMode: 'normal',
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
  ornament: ornamentById('govuk-crown-bar'),
  vibe: 'GOV.UK radical civic functionalism: stark black-and-white, focus yellow, plain language, no decoration, and absolute clarity for public services.',
  extraDo: [
    'Use plain language, clear labels, and one primary action per view; make forms obvious and forgiving.',
    'Keep focus states highly visible (yellow) and maintain strong contrast and generous hit areas.',
  ],
  extraDont: [
    'Do not add decorative imagery, gradients, shadows, or brand flourish that competes with the task.',
    'Do not use ambiguous icons or clever copy; public services must be understandable on first read.',
  ],
});
