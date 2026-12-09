import { defineKitPreset } from '@/styles/presets/_kit';
import { ornamentById } from '@/styles/presets/ornaments';

export const airbnbDls = defineKitPreset({
  id: 'airbnb-dls',
  number: '126',
  name: '126. Airbnb Design Language System / DLS',
  era: '2016',
  kicker: 'BELONG ANYWHERE // DLS',
  headline: 'Airbnb DLS',
  subline:
    'Hospitality as interface: generous whitespace, warm photography-first cards, and friendly rounded forms that make travel feel human.',
  motifs: ['Rausch Coral', 'Warm White', 'Rounded Card', 'Editorial Photo'],
  editorial: {
    kicker: 'DESIGN LANGUAGE SYSTEM',
    title: 'A Shared Welcome',
    excerpt:
      'Airbnb’s DLS unified iOS, Android, and web into one cross-platform system. Soft radii, airy layouts, and photography-forward surfaces signaled trust, warmth, and global belonging.',
  },
  fontsLabel: 'Cereal / Nunito Sans + Inter + IBM Plex Mono',
  rulesLabel: '1px soft rule // 12px radius // editorial hospitality cards',
  display: "'Nunito Sans', 'Avenir Next', 'Helvetica Neue', sans-serif",
  body: "'Inter', 'Nunito Sans', 'Helvetica Neue', sans-serif",
  mono: "'IBM Plex Mono', 'Courier New', monospace",
  polarity: 'light',
  colors: {
    page: '#F7F7F7',
    surface: '#FFFFFF',
    surfaceAlt: '#F2F2F2',
    inset: '#EBEBEB',
    textPrimary: '#222222',
    textSecondary: '#717171',
    textInverse: '#FFFFFF',
    accentPrimary: '#FF5A5F', // Rausch coral
    accentSecondary: '#008489', // teal
    accentHighlight: '#FF5A5F',
    border: '#DDDDDD',
  },
  cardRadius: 12,
  controlRadius: 8,
  borderWidth: 1,
  borderStyle: 'solid',
  shadow: '0 1px 2px rgba(0,0,0,0.08), 0 4px 12px rgba(0,0,0,0.05)',
  weight: '700',
  tracking: '-0.01em',
  transform: 'none',
  texture: { kind: 'none', opacity: 0, color: '#000000', scale: '0px' },
  image: {
    cssFilter: 'saturate(0.95) contrast(1.02) brightness(1.01)',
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
  ornament: ornamentById('dls-editorial-rule'),
  vibe: 'Airbnb DLS: warm white space, Rausch coral accents, rounded hospitality cards, and photography-first editorial calm.',
  extraDo: [
    'Use generous whitespace and rounded cards that let imagery and key content breathe.',
    'Keep copy friendly and clear; trust is built through simplicity and warmth.',
  ],
  extraDont: [
    'Do not use dense enterprise tables or harsh black-and-white utility chrome.',
    'Do not over-saturate the interface; coral is an accent, not a flood.',
  ],
});
