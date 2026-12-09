import { defineKitPreset } from '@/styles/presets/_kit';
import { ornamentById } from '@/styles/presets/ornaments';

export const antDesign = defineKitPreset({
  id: 'ant-design',
  number: '134',
  name: '134. Ant Design / Alibaba',
  era: '2015',
  kicker: 'ANT DESIGN // ENTERPRISE UI',
  headline: 'Ant Design',
  subline:
    'The benchmark back-office language: compact tables, disciplined forms, and decisive blue actions built for high-throughput enterprise operations.',
  motifs: ['Ant Blue', 'Data Table', 'Form Validation', 'Paginated Grid'],
  editorial: {
    kicker: 'B2B ENTERPRISE SYSTEM',
    title: 'Density with Order',
    excerpt:
      'Ant Design solved the needs of massive e-commerce and logistics consoles where information density matters. Its crisp blue, compact controls, and structured tables make complex back-office work fast and predictable.',
  },
  fontsLabel: 'Inter / PingFang SC + Inter / PingFang SC + JetBrains Mono',
  rulesLabel: '1px control border // 6px radius // compact data panels',
  display:
    "'Inter', 'Noto Sans SC', 'PingFang SC', 'Microsoft YaHei', 'Helvetica Neue', sans-serif",
  body: "'Inter', 'Noto Sans SC', 'PingFang SC', 'Microsoft YaHei', 'Helvetica Neue', sans-serif",
  mono: "'JetBrains Mono', 'IBM Plex Mono', ui-monospace, monospace",
  polarity: 'light',
  colors: {
    page: '#F5F5F5',
    surface: '#FFFFFF',
    surfaceAlt: '#FAFAFA',
    inset: '#F0F0F0',
    textPrimary: '#1F1F1F',
    textSecondary: '#595959',
    textInverse: '#FFFFFF',
    accentPrimary: '#1677FF', // Ant primary blue
    accentSecondary: '#0958D9', // active blue
    accentHighlight: '#0958D9',
    border: '#D9D9D9',
  },
  cardRadius: 6,
  controlRadius: 6,
  borderWidth: 1,
  borderStyle: 'solid',
  shadow: '0 1px 2px rgba(0,0,0,0.03), 0 1px 6px -1px rgba(0,0,0,0.02), 0 2px 4px rgba(0,0,0,0.02)',
  weight: '600',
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
    frame: 'square',
    fillAccent: false,
    glow: 'none',
  },
  ornament: ornamentById('ant-rhombus'),
  vibe: 'Ant Design enterprise UI: crisp Ant blue, compact tables and forms, pagination-ready density, and dependable back-office efficiency.',
  extraDo: [
    'Use compact table rows, clear form labels, and explicit validation/help states for data-heavy workflows.',
    'Keep spacing systematic and dense but readable; prioritize throughput over marketing whitespace.',
  ],
  extraDont: [
    'Do not use oversized hero typography or airy consumer layouts in operational screens.',
    'Do not introduce multiple competing accent hues; blue carries the primary action system.',
  ],
});
