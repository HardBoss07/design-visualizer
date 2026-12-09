import { defineKitPreset } from '@/styles/presets/_kit';
import { NO_ORNAMENT } from '@/types/theme';

export const arcoTdesign = defineKitPreset({
  id: 'arco-tdesign',
  number: '130',
  name: '130. ByteDance Arco Design & Tencent TDesign',
  era: '2020s',
  kicker: 'ARCO / TDESIGN // TOKEN SYSTEM',
  headline: 'Arco & TDesign',
  subline:
    'Ecosystem-scale pragmatism: token-driven blue systems bridging consumer super-apps and dense enterprise tables with flexible, modular clarity.',
  motifs: ['Brand Blue Token', 'Modular Table', 'Mini-Program Card', 'Radius-2 Panel'],
  editorial: {
    kicker: 'ASIAN ECOSYSTEM SYSTEMS',
    title: 'One System, Many Surfaces',
    excerpt:
      'Arco and TDesign were built to scale across consumer mini-programs and B2B consoles alike. Automated theme tokens, compact data tables, and clear action hierarchies make one language serve wildly different product densities.',
  },
  fontsLabel: 'PingFang SC / Inter + Source Han Sans / Inter + JetBrains Mono',
  rulesLabel: '1px token border // 4px radius // modular SaaS panels',
  display:
    "'Inter', 'Noto Sans SC', 'PingFang SC', 'Microsoft YaHei', 'Helvetica Neue', sans-serif",
  body: "'Inter', 'Noto Sans SC', 'PingFang SC', 'Microsoft YaHei', 'Helvetica Neue', sans-serif",
  mono: "'JetBrains Mono', 'IBM Plex Mono', ui-monospace, monospace",
  polarity: 'light',
  colors: {
    page: '#F7F8FA',
    surface: '#FFFFFF',
    surfaceAlt: '#F2F3F5',
    inset: '#E8EAED',
    textPrimary: '#1D2129',
    textSecondary: '#4E5969',
    textInverse: '#FFFFFF',
    accentPrimary: '#165DFF', // Arco blue
    accentSecondary: '#0E42D2', // TDesign deep blue
    accentHighlight: '#4080FF',
    border: '#DDE1E6',
  },
  cardRadius: 4,
  controlRadius: 4,
  borderWidth: 1,
  borderStyle: 'solid',
  shadow: '0 1px 2px rgba(0,0,0,0.06)',
  weight: '700',
  tracking: '0',
  transform: 'none',
  texture: { kind: 'none', opacity: 0, color: '#000000', scale: '0px' },
  image: {
    cssFilter: 'saturate(0.92) contrast(1.02)',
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
  ornament: NO_ORNAMENT,
  vibe: 'Arco/TDesign ecosystem pragmatism: token-driven blue actions, compact tables, clean white surfaces, and flexible modular density for super-apps and enterprise SaaS.',
  extraDo: [
    'Use clear token-like spacing, compact table/form patterns, and consistent action hierarchy.',
    'Balance consumer friendliness with enterprise density; components should scale across contexts.',
    'Draw one subtle geometric arc rule as the shared Arco/TDesign module signature.',
  ],
  extraDont: [
    'Do not use ornamental textures or expressive editorial layouts that break workflow efficiency.',
    'Do not use multiple competing brand colors; blue is the primary system signal.',
  ],
});
