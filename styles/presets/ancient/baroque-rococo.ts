import { defineKitPreset } from '@/styles/presets/_kit';
import { ornamentById } from '@/styles/presets/ornaments';

export const baroqueRococo = defineKitPreset({
  id: 'baroque-rococo',
  number: '107',
  name: '107. Baroque & Rococo Ornamentation',
  era: 'c. 1600 - 1780',
  kicker: 'ROCAILLE // CHIAROSCURO',
  headline: 'Baroque & Rococo',
  subline:
    'Gilded scrollwork, dramatic chiaroscuro, and asymmetrical cartouches. Ornament as spectacle, persuasion, and courtly power.',
  motifs: ['Gilded Scrollwork', 'Velvet Maroon', 'Cartouche Frame', 'Chiaroscuro Contrast'],
  editorial: {
    kicker: 'THEATRICAL SPLENDOR',
    title: 'The Drama of Surface',
    excerpt:
      'Baroque and Rococo design replaced Renaissance calm with motion, gilding, and sensual asymmetry. Every curve performs, turning objects and rooms into persuasive theater.',
  },
  fontsLabel: 'Cinzel Decorative + Spectral + IBM Plex Mono',
  rulesLabel: '2px double gilt rule // 10px radius // cartouche panels',
  display: "'Cinzel Decorative', 'Cormorant Garamond', 'Times New Roman', serif",
  body: "'Spectral', Georgia, serif",
  mono: "'IBM Plex Mono', monospace",
  polarity: 'light',
  colors: {
    page: '#F6F0E4',
    surface: '#FFF9EE',
    surfaceAlt: '#EFE2C8',
    inset: '#E6D5B2',
    textPrimary: '#2B1E17',
    textSecondary: '#5A4336',
    textInverse: '#FFF9EE',
    accentPrimary: '#7A2430', // velvet maroon
    accentSecondary: '#8A5A12', // antique gold
    accentHighlight: '#B07A1A',
    border: '#9A7A4A',
  },
  cardRadius: 10,
  cardCorners: { tl: '14px', tr: '4px', br: '14px', bl: '4px' },
  controlRadius: 8,
  borderWidth: 2,
  borderStyle: 'double',
  shadow: '0 3px 0 rgba(122,36,48,0.25)',
  weight: '700',
  tracking: '0.01em',
  transform: 'none',
  texture: { kind: 'paper', opacity: 0.18, color: '#8A6A3A', scale: '90px' },
  image: {
    cssFilter: 'sepia(0.22) saturate(0.9) contrast(1.1) brightness(0.98)',
    mixBlendMode: 'multiply',
    overlay: 'radial',
    overlayOpacity: 0.18,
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
  ornament: ornamentById('rocaille-scroll'),
  vibe: 'Baroque and Rococo ornament: gilded scrollwork, velvet maroon, warm plaster, and theatrical chiaroscuro rendered as refined courtly UI.',
  extraDo: [
    'Use curved-feeling compositions through spacing and framed panels; keep surfaces warm and luminous.',
    'Reserve maroon for primary actions and gold for borders, focus, and ceremonial emphasis.',
  ],
  extraDont: [
    'Do not use flat brutalist blocks or cold tech grays as the dominant language.',
    'Do not overuse gold fills; gilding should read as accent, not noise.',
  ],
});
