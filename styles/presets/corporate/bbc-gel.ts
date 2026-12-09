import { defineKitPreset } from '@/styles/presets/_kit';
import { ornamentById } from '@/styles/presets/ornaments';

export const bbcGel = defineKitPreset({
  id: 'bbc-gel',
  number: '141',
  name: '141. BBC Global Experience Language / GEL',
  era: '2010',
  kicker: 'BBC // GLOBAL EXPERIENCE LANGUAGE',
  headline: 'BBC GEL',
  subline:
    'Public-service broadcast clarity: red, black, and white editorial grids that carry breaking news with impartial authority across every screen.',
  motifs: ['BBC Red Block', 'Editorial Grid', 'Breaking News Bar', 'Broadcast Typography'],
  editorial: {
    kicker: 'BROADCAST DESIGN SYSTEM',
    title: 'News, Clearly',
    excerpt:
      'GEL unified BBC television graphics and responsive web publishing into one editorial system. Strong grids, Reith-inspired typography, and decisive red signals deliver impartial public-service journalism with instant clarity.',
  },
  fontsLabel: 'BBC Reith Sans / Helvetica Neue + Georgia + IBM Plex Mono',
  rulesLabel: '0px radius // 4px signal rule // editorial broadcast grid',
  display: "'Work Sans', 'Helvetica Neue', Arial, 'Liberation Sans', sans-serif",
  body: "'Source Serif 4', 'Georgia', 'Times New Roman', serif",
  mono: "'IBM Plex Mono', 'Courier New', monospace",
  polarity: 'light',
  colors: {
    page: '#F6F6F6',
    surface: '#FFFFFF',
    surfaceAlt: '#EEEEEE',
    inset: '#E6E6E6',
    textPrimary: '#121212',
    textSecondary: '#4A4A4A',
    textInverse: '#FFFFFF',
    accentPrimary: '#B80000', // BBC red
    accentSecondary: '#000000',
    accentHighlight: '#D50000',
    border: '#8C8C8C',
  },
  cardRadius: 0,
  controlRadius: 0,
  borderWidth: 1,
  borderStyle: 'solid',
  shadow: 'none',
  weight: '700',
  tracking: '-0.01em',
  transform: 'none',
  texture: { kind: 'none', opacity: 0, color: '#000000', scale: '0px' },
  image: {
    cssFilter: 'grayscale(0.1) contrast(1.05)',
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
  ornament: ornamentById('bbc-blocks-bar'),
  vibe: 'BBC GEL: impartial red-black-white broadcast editorial, strong grid, breaking-news urgency, and public-service typographic authority.',
  extraDo: [
    'Use strong editorial hierarchy, bold headlines, and red only for key signals and brand moments.',
    'Keep layouts grid-disciplined and instantly scannable, like news across TV and web.',
  ],
  extraDont: [
    'Do not use playful gradients, decorative textures, or partisan color theatrics.',
    'Do not soften the system with rounded consumer styling; authority comes from clarity and restraint.',
  ],
});
