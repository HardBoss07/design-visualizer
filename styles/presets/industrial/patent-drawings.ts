import { defineKitPreset } from '@/styles/presets/_kit';
import { ornamentById } from '@/styles/presets/ornaments';

export const patentDrawings = defineKitPreset({
  id: 'patent-drawings',
  number: '109',
  name: '109. Patent Drawings & Technical Cutaways',
  era: '19th - 20th Century',
  kicker: 'FIG. 3 // U.S. PATENT OFFICE',
  headline: 'Patent Drawing Sheet',
  subline:
    'Monochrome stipple, cross-hatched cutaways, and numbered callout leaders. Mechanical invention rendered with legal clarity.',
  motifs: ['India Ink Line', 'Stipple & Hatch', 'Callout Leader', 'Exploded Cutaway'],
  editorial: {
    kicker: 'SPECIFICATION PLATE',
    title: 'The Mechanism, Explained',
    excerpt:
      'Patent drawings strip objects to unambiguous linework. Stippling differentiates materials, leaders number parts, and exploded views prove how an invention fits together.',
  },
  fontsLabel: 'IBM Plex Mono + Source Serif 4',
  rulesLabel: '1px ink rule // 0px radius // plate-numbered panels',
  display: "'Source Serif 4', Georgia, serif",
  body: "'IBM Plex Mono', 'Courier New', monospace",
  mono: "'IBM Plex Mono', monospace",
  polarity: 'light',
  colors: {
    page: '#F7F4EC',
    surface: '#FFFDF8',
    surfaceAlt: '#EFEBE0',
    inset: '#E6E1D4',
    textPrimary: '#1E1D1A',
    textSecondary: '#4A4843',
    textInverse: '#FFFDF8',
    accentPrimary: '#2B4F7A', // blueprint-like annotation blue
    accentSecondary: '#6A655C', // graphite
    accentHighlight: '#8A3B2E', // red figure mark
    border: '#7A766D',
  },
  cardRadius: 0,
  controlRadius: 0,
  borderWidth: 1,
  borderStyle: 'solid',
  shadow: 'none',
  weight: '600',
  tracking: '0.02em',
  transform: 'uppercase',
  texture: { kind: 'stipple', opacity: 0.1, color: '#5A5751', scale: '14px' },
  image: {
    cssFilter: 'grayscale(1) contrast(1.15) brightness(1.02)',
    mixBlendMode: 'multiply',
    overlay: 'crosshatch',
    overlayOpacity: 0.12,
    overlays: true,
  },
  icon: {
    stroke: 1.5,
    cap: 'square',
    join: 'miter',
    frame: 'square',
    fillAccent: false,
    glow: 'none',
  },
  ornament: ornamentById('patent-callout'),
  vibe: 'Patent drawing plate: black ink on warm paper, stipple and crosshatch cutaways, numbered leaders, and precise mechanical disclosure.',
  extraDo: [
    'Use numbered labels, figure captions, and thin leader-like rules to reinforce technical clarity.',
    'Keep fills flat and linework dominant; texture should suggest drafting, not decoration.',
  ],
  extraDont: [
    'Do not use photoreal shading, glossy 3D, or colorful marketing gradients.',
    'Do not round corners heavily; plates should feel like filed technical sheets.',
  ],
});
