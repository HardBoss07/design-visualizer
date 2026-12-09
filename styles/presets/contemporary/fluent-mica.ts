import { defineKitPreset } from '@/styles/presets/_kit';
import { ornamentById } from '@/styles/presets/ornaments';

export const fluentMica = defineKitPreset({
  id: 'fluent-mica',
  number: '86',
  name: '86. Windows 11 Fluent Mica',
  era: '2021-present',
  kicker: 'FLUENT // MICA MATERIAL',
  headline: 'Fluent Mica',
  subline:
    'Translucent Mica surfaces, soft 8px radii, a blue accent pill and Segoe UI Variable. Acrylic depth without glassmorphism noise.',
  motifs: ['Mica Surface', 'Fluent Blue', 'Acrylic Layer', 'Segoe Variable'],
  editorial: {
    kicker: 'WINDOWS 11 DESIGN',
    title: 'Material Depth',
    excerpt:
      'Mica tints the desktop wallpaper into the app chrome. It is a quiet material, meant to make surfaces feel connected rather than floating.',
  },
  fontsLabel: 'Segoe UI Variable + Cascadia Code',
  rulesLabel: '1px mica edge // 8px card radius // blue accent pill',
  display: "'Source Sans 3', 'Plus Jakarta Sans', 'Segoe UI Variable', 'Segoe UI', sans-serif",
  body: "'Source Sans 3', 'Plus Jakarta Sans', 'Segoe UI Variable', 'Segoe UI', sans-serif",
  mono: "'Cascadia Code', monospace",
  polarity: 'light',
  colors: {
    page: '#F3F3F3',
    surface: '#FBFBFB',
    surfaceAlt: '#E8EEF5',
    inset: '#FFFFFF',
    textPrimary: '#1B1B1B',
    textSecondary: '#5C5C5C',
    textInverse: '#FFFFFF',
    accentPrimary: '#0067C0',
    accentSecondary: '#8AB4D9',
    accentHighlight: '#00B7C3',
    border: '#D6D6D6',
  },
  cardRadius: 8,
  controlRadius: 6,
  borderWidth: 1,
  shadow: '0 2px 8px rgba(27,27,27,0.1)',
  weight: '600',
  tracking: '0em',
  texture: { kind: 'radial', opacity: 0.08, color: '#8AB4D9', scale: '300px' },
  surfaceMaterial: {
    backdropBlur: 'blur(24px) saturate(1.25)',
    stageGradient: 'linear-gradient(135deg, #EBF3FB 0%, #F3F3F3 52%, #E6EEF8 100%)',
    surfaceGradient:
      'linear-gradient(180deg, rgba(255, 255, 255, 0.88) 0%, rgba(246, 249, 253, 0.78) 100%)',
  },
  image: {
    cssFilter: 'saturate(1.05) contrast(1.02)',
    mixBlendMode: 'normal',
    overlay: 'radial',
    overlayOpacity: 0.08,
    overlays: true,
  },
  extraDo: ['Let a wallpaper-tinted reveal layer wash the top 40% of each Mica surface.'],
  ornament: ornamentById('mica-accent-pill'),
  vibe: 'Windows 11 Fluent Mica: translucent tinted surfaces, soft radii, Segoe UI Variable and a single blue accent pill.',
});
