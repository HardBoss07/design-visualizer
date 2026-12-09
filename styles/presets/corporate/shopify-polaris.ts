import { defineKitPreset } from '@/styles/presets/_kit';
import { ornamentById } from '@/styles/presets/ornaments';

export const shopifyPolaris = defineKitPreset({
  id: 'shopify-polaris',
  number: '127',
  name: '127. Shopify Polaris',
  era: '2017',
  kicker: 'POLARIS // MERCHANT ADMIN',
  headline: 'Shopify Polaris',
  subline:
    'Calm commerce operations: clean neutral surfaces, subdued green action, and plain-language structure for merchants who work all day.',
  motifs: ['Merchant Green', 'Admin Slate', 'Plain-Language Card', 'Quiet Divider'],
  editorial: {
    kicker: 'ADMIN DESIGN SYSTEM',
    title: 'Clarity for Commerce',
    excerpt:
      'Polaris gives small-business merchants a calm, legible admin language. Neutral surfaces, restrained green accents, and straightforward patterns reduce fatigue across inventory, orders, and everyday operations.',
  },
  fontsLabel: 'Inter + Inter + IBM Plex Mono',
  rulesLabel: '1px divider // 8px radius // calm merchant panels',
  display: "'Inter', 'Helvetica Neue', Arial, sans-serif",
  body: "'Inter', 'Helvetica Neue', Arial, sans-serif",
  mono: "'IBM Plex Mono', 'SFMono-Regular', monospace",
  polarity: 'light',
  colors: {
    page: '#F6F6F7',
    surface: '#FFFFFF',
    surfaceAlt: '#F1F2F3',
    inset: '#EDEEEF',
    textPrimary: '#202223',
    textSecondary: '#5C5F62',
    textInverse: '#FFFFFF',
    accentPrimary: '#007A5C', // Polaris green (AA)
    accentSecondary: '#5C5F62', // slate
    accentHighlight: '#008060',
    border: '#C9CCCF',
  },
  cardRadius: 8,
  controlRadius: 8,
  borderWidth: 1,
  borderStyle: 'solid',
  shadow: '0 1px 0 rgba(0,0,0,0.05), 0 1px 2px rgba(0,0,0,0.06)',
  weight: '600',
  tracking: '-0.01em',
  transform: 'none',
  texture: { kind: 'none', opacity: 0, color: '#000000', scale: '0px' },
  image: {
    cssFilter: 'saturate(0.85) contrast(1.02) brightness(1)',
    mixBlendMode: 'normal',
    overlay: 'none',
    overlayOpacity: 0,
    overlays: false,
  },
  icon: {
    stroke: 1.75,
    cap: 'round',
    join: 'round',
    frame: 'circle',
    fillAccent: false,
    glow: 'none',
  },
  ornament: ornamentById('polaris-bag'),
  vibe: 'Shopify Polaris: calm merchant admin, neutral slate surfaces, subdued green actions, and plain-language operational clarity.',
  extraDo: [
    'Use plain labels, predictable layouts, and gentle grouping to reduce cognitive load.',
    'Reserve green for primary actions and success; keep most UI neutral and supportive.',
  ],
  extraDont: [
    'Do not use loud marketing gradients or playful visual noise in workflow screens.',
    'Do not hide meaning in color alone; pair status with text and clear structure.',
  ],
});
