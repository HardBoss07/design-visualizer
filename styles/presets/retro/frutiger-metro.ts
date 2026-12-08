import { defineKitPreset } from '@/styles/presets/_kit';
import { ornamentById } from '@/styles/presets/ornaments';

export const frutigerMetro = defineKitPreset({
  id: 'frutiger-metro',
  number: '81',
  name: '81. Frutiger Metro 2008',
  era: '2006-2010',
  kicker: 'METRO // VECTOR BLOOM',
  headline: 'Frutiger Metro',
  subline:
    'Glossy white space, sweeping vector ribbons, translucent gradient nodes and optimistic humanist sans. The last bright decade.',
  motifs: ['Metro Cyan', 'Vector Ribbon', 'Gloss White', 'Humanist Sans'],
  editorial: {
    kicker: 'WINDOWS VISTA AERO ERA',
    title: 'Optimism in Vectors',
    excerpt:
      'Frutiger Metro wrapped technology in swooshes and friendly gradients. It wanted the future to feel clean, bright and slightly playful.',
  },
  fontsLabel: 'Frutiger + Segoe UI',
  rulesLabel: '1px gloss edge // 14px card radius // cyan vector flourish',
  display: "'Frutiger', 'Plus Jakarta Sans', 'Segoe UI', sans-serif",
  body: "'Frutiger', 'Plus Jakarta Sans', 'Segoe UI', sans-serif",
  mono: "'Consolas', monospace",
  polarity: 'light',
  colors: {
    page: '#F2F8FC',
    surface: '#FFFFFF',
    surfaceAlt: '#DCEEF8',
    inset: '#1B3A4B',
    textPrimary: '#16364A',
    textSecondary: '#5C7F92',
    textInverse: '#FFFFFF',
    accentPrimary: '#39B6E8',
    accentSecondary: '#7AD7F0',
    accentHighlight: '#9BE564',
    border: '#A9CFE0',
  },
  cardRadius: 14,
  controlRadius: 10,
  borderWidth: 1,
  shadow: '0 4px 12px rgba(22,54,74,0.12)',
  weight: '600',
  tracking: '0em',
  texture: { kind: 'radial', opacity: 0.12, color: '#7AD7F0', scale: '260px' },
  surfaceMaterial: {
    stageGradient: 'linear-gradient(135deg, #F2F8FC 0%, #D9EFFB 60%, #E7F9EC 100%)',
    surfaceGradient: 'linear-gradient(180deg, #FFFFFF 0%, #EAF6FC 100%)',
  },
  image: {
    cssFilter: 'saturate(1.2) contrast(1.02) brightness(1.03)',
    mixBlendMode: 'normal',
    overlay: 'radial',
    overlayOpacity: 0.1,
    overlays: true,
  },
  ornament: ornamentById('metro-flourish'),
  vibe: 'Frutiger Metro 2008: glossy white space, cyan vector ribbons, translucent nodes and optimistic humanist sans.',
});
