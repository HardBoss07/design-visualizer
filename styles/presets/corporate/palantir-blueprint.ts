import { defineKitPreset } from '@/styles/presets/_kit';
import { ornamentById } from '@/styles/presets/ornaments';

export const palantirBlueprint = defineKitPreset({
  id: 'palantir-blueprint',
  number: '137',
  name: '137. Palantir Blueprint',
  era: '2017',
  kicker: 'BLUEPRINT // ANALYTICAL WORKBENCH',
  headline: 'Palantir Blueprint',
  subline:
    'Data-dense dark slate for analysts. Compact controls, multi-filter tables, and crisp keyboard-first exploration across millions of records.',
  motifs: ['Dark Slate', 'Dense Table', 'Filter Chip', 'Analytical Blue'],
  editorial: {
    kicker: 'DATA-ANALYSIS SYSTEM',
    title: 'Density Is the Feature',
    excerpt:
      'Blueprint was built for intelligence analysts and data scientists working across massive relational datasets. Dark slate surfaces, compact controls, and precise focus states prioritize throughput, filtering, and sustained analytical attention.',
  },
  fontsLabel: 'Inter + Inter + JetBrains Mono',
  rulesLabel: '1px slate rule // 3px radius // dense analytical panels',
  display: "'Inter', 'Helvetica Neue', Arial, sans-serif",
  body: "'Inter', 'Helvetica Neue', Arial, sans-serif",
  mono: "'JetBrains Mono', 'IBM Plex Mono', ui-monospace, monospace",
  polarity: 'dark',
  colors: {
    page: '#1C2127',
    surface: '#252A31',
    surfaceAlt: '#2F343C',
    inset: '#111418',
    textPrimary: '#F6F7F9',
    textSecondary: '#ABB3BF',
    textInverse: '#1C2127',
    accentPrimary: '#4C90F0', // Blueprint blue
    accentSecondary: '#8A9BA8', // steel
    accentHighlight: '#EC9A3C', // amber signal
    border: '#404854',
  },
  cardRadius: 3,
  controlRadius: 3,
  borderWidth: 1,
  borderStyle: 'solid',
  shadow: '0 0 0 1px rgba(16,22,26,0.2), 0 1px 1px rgba(16,22,26,0.4)',
  weight: '500',
  tracking: '0',
  transform: 'none',
  texture: { kind: 'grid', opacity: 0.04, color: '#8B949E', scale: '24px' },
  image: {
    cssFilter: 'grayscale(0.35) contrast(1.08) brightness(0.88)',
    mixBlendMode: 'luminosity',
    overlay: 'grid',
    overlayOpacity: 0.05,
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
  ornament: ornamentById('palantir-graph'),
  vibe: 'Palantir Blueprint: dark-slate analytical density, compact controls, crisp blue focus, and keyboard-friendly data exploration for serious investigation.',
  extraDo: [
    'Use compact rows, tight but readable spacing, and clear filter/query affordances for data-heavy screens.',
    'Keep accent color functional for selection, focus, and active filters; preserve strong text contrast.',
  ],
  extraDont: [
    'Do not use airy marketing whitespace or oversized rounded consumer components.',
    'Do not introduce decorative gradients or playful illustrations in analytical workflows.',
  ],
});
