import { defineKitPreset } from '@/styles/presets/_kit';
import { ornamentById } from '@/styles/presets/ornaments';

export const futurism = defineKitPreset({
  id: 'futurism',
  number: '112',
  name: '112. Futurism / Parole in Libertà',
  era: 'c. 1909 - 1944',
  kicker: 'VELOCITÀ // PAROLE IN LIBERTÀ',
  headline: 'Futurist Velocity',
  subline:
    'Shattered baselines, diagonal thrust, and mechanical noise. Typography becomes motion, impact, and modern revolt.',
  motifs: ['Diagonal Thrust', 'Mechanical Red', 'Exploded Type', 'Motion Vector'],
  editorial: {
    kicker: 'MANIFESTO IN PRINT',
    title: 'Words at Speed',
    excerpt:
      'Futurist typography broke the horizontal page into collisions of angle, weight, and scale. “Words in freedom” celebrated machines, war, and velocity by making reading feel like impact.',
  },
  fontsLabel: 'Anton + Barlow Condensed + IBM Plex Mono',
  rulesLabel: '2px impact rule // 0px radius // diagonal force panels',
  display: "'Anton', Impact, 'Arial Black', sans-serif",
  body: "'Barlow Condensed', 'Arial Narrow', sans-serif",
  mono: "'IBM Plex Mono', monospace",
  polarity: 'light',
  colors: {
    page: '#F2E8D5',
    surface: '#FBF4E6',
    surfaceAlt: '#E8D8BE',
    inset: '#1A1A18',
    textPrimary: '#141412',
    textSecondary: '#3D3A33',
    textInverse: '#F6F1E6',
    accentPrimary: '#C4321A', // manifesto red
    accentSecondary: '#1A1A18', // machine black
    accentHighlight: '#D9A321', // industrial yellow
    border: '#1A1A18',
  },
  cardRadius: 0,
  controlRadius: 0,
  borderWidth: 2,
  borderStyle: 'solid',
  shadow: '4px 4px 0 rgba(20,20,18,0.18)',
  weight: '400',
  tracking: '0.04em',
  transform: 'uppercase',
  texture: { kind: 'diagonal', opacity: 0.1, color: '#C4321A', scale: '18px' },
  image: {
    cssFilter: 'grayscale(1) contrast(1.35) brightness(0.95)',
    mixBlendMode: 'multiply',
    overlay: 'diagonal',
    overlayOpacity: 0.14,
    overlays: true,
  },
  icon: {
    stroke: 2,
    cap: 'square',
    join: 'miter',
    frame: 'square',
    fillAccent: false,
    glow: 'none',
  },
  ornament: ornamentById('futurist-vectors'),
  vibe: 'Italian Futurism: manifesto red, machine black, diagonal thrust, exploded typographic energy, and the violent speed of modern industry.',
  extraDo: [
    'Use strong uppercase headlines, hard edges, and angular/divider-driven composition to imply motion.',
    'Reserve red for impact moments and calls to action; keep most structure black on warm paper.',
  ],
  extraDont: [
    'Do not use calm centered book typography or gentle pastel SaaS styling.',
    'Do not soften corners or add blur; Futurist energy should feel sharp and mechanical.',
  ],
});
