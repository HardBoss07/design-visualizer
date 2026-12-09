import { defineKitPreset } from '@/styles/presets/_kit';
import { ornamentById } from '@/styles/presets/ornaments';

export const linearCraft = defineKitPreset({
  id: 'linear-craft',
  number: '84',
  name: '84. Linear Craft Obsidian',
  era: '2019-present',
  kicker: 'ISSUE LIN-104 // IN PROGRESS',
  headline: 'Linear Craft',
  subline:
    'Obsidian surfaces, hairline borders, restrained violet accent and keyboard-first command density. Product software as a precision tool.',
  motifs: ['Obsidian Surface', 'Hairline Border', 'Violet Accent', 'Keycap Legend'],
  editorial: {
    kicker: 'LINEAR PRODUCT SYSTEM',
    title: 'Density With Calm',
    excerpt:
      'Linear made the issue tracker feel engineered. Contrast is low, spacing is exact, and the only saturated colour is an active selection.',
  },
  fontsLabel: 'Inter + JetBrains Mono',
  rulesLabel: '1px hairline // 8px card radius // violet selection',
  display: "'Inter', sans-serif",
  body: "'Inter', sans-serif",
  mono: "'JetBrains Mono', monospace",
  polarity: 'dark',
  colors: {
    page: '#0B0B0F',
    surface: '#141419',
    surfaceAlt: '#1D1D24',
    inset: '#08080B',
    textPrimary: '#EDEDF2',
    textSecondary: '#9494A3',
    textInverse: '#0B0B0F',
    accentPrimary: '#8B7CF6',
    accentSecondary: '#5A5A6E',
    accentHighlight: '#B9B0FF',
    border: '#2A2A33',
  },
  cardRadius: 8,
  controlRadius: 6,
  borderWidth: 1,
  shadow: '0 1px 0 rgba(255,255,255,0.04)',
  weight: '600',
  tracking: '-0.01em',
  texture: { kind: 'grid', opacity: 0.06, color: '#2A2A33', scale: '32px' },
  surfaceMaterial: {
    stageGradient:
      'radial-gradient(ellipse 80% 50% at 50% 0%, rgba(139, 124, 246, 0.14) 0%, #0B0B0F 70%)',
    surfaceGradient:
      'radial-gradient(80% 40% at 50% 0%, rgba(255,255,255,0.08) 0%, transparent 70%), linear-gradient(180deg, #17171E 0%, #121217 100%)',
  },
  image: {
    cssFilter: 'grayscale(0.4) contrast(1.08) brightness(0.9)',
    mixBlendMode: 'luminosity',
    overlay: 'grid',
    overlayOpacity: 0.08,
    overlays: true,
  },
  ornament: ornamentById('kbd-shortcut'),
  vibe: 'Linear craft obsidian UI: near-black surfaces, hairline borders, a single violet selection and keyboard-first density.',
});
