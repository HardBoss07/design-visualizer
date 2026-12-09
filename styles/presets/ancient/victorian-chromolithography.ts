import { defineKitPreset } from '@/styles/presets/_kit';
import { ornamentById } from '@/styles/presets/ornaments';

export const victorianChromolithography = defineKitPreset({
  id: 'victorian-chromolithography',
  number: '108',
  name: '108. Victorian Chromolithography & Ephemera',
  era: 'c. 1837 - 1901',
  kicker: 'STEAM PRINT // CHROMO LITH.',
  headline: 'Chromolithographic Splendor',
  subline:
    'Saturated multi-stone inks, filigree borders, and floral medallions packed edge to edge. Victorian commerce printed as spectacle.',
  motifs: ['Ornate Filigree', 'Floral Medallion', 'Saturated Ink', 'Poster Border'],
  editorial: {
    kicker: 'PRINTED EPHEMERA',
    title: 'Every Inch Persuades',
    excerpt:
      'Chromolithography flooded the 19th century with richly colored posters and trade cards. Maximal ornament, mixed display type, and dense borders signaled abundance and respectability.',
  },
  fontsLabel: 'Abril Fatface + Playfair Display + IBM Plex Mono',
  rulesLabel: '2px filigree rule // 6px radius // medallion-framed panels',
  display: "'Abril Fatface', 'Playfair Display', Georgia, serif",
  body: "'Playfair Display', Georgia, serif",
  mono: "'IBM Plex Mono', monospace",
  polarity: 'light',
  colors: {
    page: '#F6EEDB',
    surface: '#FFF9EA',
    surfaceAlt: '#ECDDC0',
    inset: '#E3D1AE',
    textPrimary: '#2A1B16',
    textSecondary: '#5A3A2E',
    textInverse: '#FFF9EA',
    accentPrimary: '#8C2F2B', // deep burgundy
    accentSecondary: '#1F6A5A', // teal green
    accentHighlight: '#B07A1A', // gilt
    border: '#7A5A3A',
  },
  cardRadius: 6,
  cardCorners: { tl: '8px', tr: '2px', br: '8px', bl: '2px' },
  controlRadius: 4,
  borderWidth: 3,
  borderStyle: 'double',
  shadow: '0 1px 2px rgba(42,27,22,0.12)',
  weight: '400',
  tracking: '0.01em',
  transform: 'none',
  texture: { kind: 'halftone', opacity: 0.08, color: '#8C2F2B', scale: '6px' },
  image: {
    cssFilter: 'saturate(1.15) sepia(0.18) contrast(1.08)',
    mixBlendMode: 'multiply',
    overlay: 'paper',
    overlayOpacity: 0.12,
    overlays: true,
  },
  icon: {
    stroke: 1.5,
    cap: 'round',
    join: 'round',
    frame: 'circle',
    fillAccent: false,
    glow: 'none',
  },
  ornament: ornamentById('chrome-litho-ribbon'),
  vibe: 'Victorian chromolithography: saturated burgundy and teal inks, gilt accents, filigree borders, and maximal printed abundance on warm paper.',
  extraDo: [
    'Use double borders and framed panels to evoke ornate poster edging and trade-card medallions.',
    'Keep typography theatrical but readable; hierarchy should feel like a handbilled advertisement.',
  ],
  extraDont: [
    'Do not use minimalist flat layouts or spare Swiss whitespace as the primary gesture.',
    'Do not use cold digital blues or neon gradients; inks should feel stone-printed and warm.',
  ],
});
