import { defineKitPreset } from '@/styles/presets/_kit';
import { ornamentById } from '@/styles/presets/ornaments';

export const macOsAqua = defineKitPreset({
  id: 'mac-os-aqua',
  number: '75',
  name: '75. Mac OS X Tiger Aqua',
  era: '2001-2009',
  kicker: 'AQUA // MAC OS X 10.4',
  headline: 'Mac OS X Aqua',
  subline:
    'Glossy blue gel buttons, pinstriped toolbars, drop shadows and traffic-light window controls. The desktop as a polished object.',
  motifs: ['Aqua Gel Blue', 'Pinstripe Chrome', 'Traffic Lights', 'Drop Shadow'],
  editorial: {
    kicker: 'APPLE HUMAN INTERFACE',
    title: 'Wet Software',
    excerpt:
      'Aqua made pixels look like acrylic. Every control caught a highlight, every window floated, and the desktop became a product you wanted to touch.',
  },
  fontsLabel: 'Lucida Grande + Menlo',
  rulesLabel: '1px gloss edge // 16px card radius // gel highlight',
  display: "'Plus Jakarta Sans', 'Lucida Grande', 'Segoe UI', sans-serif",
  body: "'Plus Jakarta Sans', 'Lucida Grande', 'Segoe UI', sans-serif",
  mono: "'Menlo', monospace",
  polarity: 'light',
  colors: {
    page: '#DDE8F4',
    surface: '#F7FAFD',
    surfaceAlt: '#CFE0F0',
    inset: '#F0F4F8',
    textPrimary: '#1B2A3A',
    textSecondary: '#57708A',
    textInverse: '#F7FAFD',
    accentPrimary: '#1E7BE0',
    accentSecondary: '#8FC3F2',
    accentHighlight: '#28C840',
    border: '#9DB6CC',
  },
  cardRadius: 16,
  controlRadius: 12,
  borderWidth: 1,
  shadow: '0 6px 16px rgba(27,42,58,0.18)',
  weight: '700',
  tracking: '-0.01em',
  texture: { kind: 'scanlines', opacity: 0.14, color: '#9DB6CC', scale: '4px' },
  surfaceMaterial: {
    stageGradient: 'linear-gradient(180deg, #E6EFF8 0%, #CFDFEE 100%)',
    surfaceGradient: 'linear-gradient(180deg, #FFFFFF 0%, #EDF4FB 100%)',
  },
  image: {
    cssFilter: 'saturate(1.15) contrast(1.02) brightness(1.03)',
    mixBlendMode: 'normal',
    overlay: 'scanlines',
    overlayOpacity: 0.1,
    overlays: true,
  },
  ornament: ornamentById('traffic-lights'),
  vibe: 'Mac OS X Tiger Aqua: glossy gel blue controls, pinstriped chrome, traffic-light window buttons and soft drop shadows.',
});
