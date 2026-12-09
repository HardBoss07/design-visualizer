import { defineKitPreset } from '@/styles/presets/_kit';
import { ornamentById } from '@/styles/presets/ornaments';

export const ukiyoEWoodblock = defineKitPreset({
  id: 'ukiyo-e-woodblock',
  number: '71',
  name: '71. Ukiyo-e Woodblock Print',
  era: '1750-1850',
  kicker: 'KANAGAWA // GREAT WAVE',
  headline: 'Ukiyo-e Woodblock',
  subline:
    'Edo-period printmaking: indigo water, washi cream, vermilion seal and flat colour planes locked in by carved keylines.',
  motifs: ['Prussian Blue', 'Washi Cream', 'Vermilion Seal', 'Carved Keyline'],
  editorial: {
    kicker: 'UKIYO-E / FLOATING WORLD',
    title: 'The Print as Product',
    excerpt:
      'Ukiyo-e was popular media, printed in thousands. The visible grain of the woodblock and the registration of each colour are part of the image.',
  },
  fontsLabel: 'Shippori Mincho + DM Mono',
  rulesLabel: '2px carved keyline // 4px card radius // indigo flat colour',
  display: "'Shippori Mincho', serif",
  body: "'Shippori Mincho', serif",
  mono: "'DM Mono', monospace",
  polarity: 'light',
  colors: {
    page: '#EDE2C8',
    surface: '#F6EED8',
    surfaceAlt: '#DCCBAA',
    inset: '#1B2A44',
    textPrimary: '#1B2A44',
    textSecondary: '#5A5A4A',
    textInverse: '#F6EED8',
    accentPrimary: '#1D4E89',
    accentSecondary: '#B23A2E',
    accentHighlight: '#C9A227',
    border: '#3B4B63',
  },
  cardRadius: 4,
  controlRadius: 3,
  borderWidth: 2,
  shadow: '0 2px 0 rgba(27,42,68,0.16)',
  weight: '600',
  tracking: '0.02em',
  texture: { kind: 'paper', opacity: 0.2, color: '#A98F63', scale: '120px' },
  surfaceMaterial: {
    surfaceGradient: 'linear-gradient(180deg, #E9EEF5 0%, #F4EFE3 55%, #FAF6EC 100%)',
  },
  image: {
    cssFilter: 'sepia(0.2) saturate(0.9) contrast(1.08)',
    mixBlendMode: 'multiply',
    overlay: 'paper',
    overlayOpacity: 0.2,
    overlays: true,
  },
  icon: { frame: 'offset' },
  ornament: ornamentById('hanko-seal'),
  vibe: 'Ukiyo-e woodblock print: Prussian blue and washi cream, carved keylines, flat colour registration and a vermilion hanko seal.',
});
