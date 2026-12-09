import { defineKitPreset } from '@/styles/presets/_kit';
import { ornamentById } from '@/styles/presets/ornaments';

export const olivettiCorporate = defineKitPreset({
  id: 'olivetti-corporate',
  number: '117',
  name: '117. Olivetti Corporate Identity',
  era: 'c. 1950s - 1970s',
  kicker: 'OLIVETTI // IVREA',
  headline: 'Olivetti Humanism',
  subline:
    'Poetic geometry, typewriter craft, and industrial warmth. Office machines presented as cultured objects for modern civic life.',
  motifs: ['Warm Machine Ivory', 'Olivetti Red', 'Typewriter Grid', 'Poetic Geometry'],
  editorial: {
    kicker: 'CORPORATE IDENTITY',
    title: 'The Machine Made Human',
    excerpt:
      'Olivetti united product design, graphic identity, and architecture into a humane industrial culture. Its visual language balanced rational geometry with poetic warmth, proving technology could belong to everyday life.',
  },
  fontsLabel: 'DM Sans + Source Serif 4 + IBM Plex Mono',
  rulesLabel: '1px type rule // 2px radius // modular showroom panels',
  display: "'DM Sans', 'Helvetica Neue', Arial, sans-serif",
  body: "'Source Serif 4', Georgia, serif",
  mono: "'IBM Plex Mono', 'Courier New', monospace",
  polarity: 'light',
  colors: {
    page: '#F1EAD9',
    surface: '#FBF8F2',
    surfaceAlt: '#E8E1D5',
    inset: '#DDD4C5',
    textPrimary: '#1F2321',
    textSecondary: '#4A4F4B',
    textInverse: '#FBF8F2',
    accentPrimary: '#C63B2B', // Olivetti red
    accentSecondary: '#4F6A5A', // sage/teal gray
    accentHighlight: '#A86A2A', // warm amber
    border: '#A9A89B',
  },
  cardRadius: 2,
  controlRadius: 2,
  borderWidth: 1,
  borderStyle: 'solid',
  shadow: '0 1px 2px rgba(31,35,33,0.08)',
  weight: '600',
  tracking: '0.02em',
  transform: 'none',
  texture: { kind: 'paper', opacity: 0.1, color: '#7A776D', scale: '140px' },
  image: {
    cssFilter: 'grayscale(0.25) sepia(0.12) contrast(1.05)',
    mixBlendMode: 'multiply',
    overlay: 'paper',
    overlayOpacity: 0.1,
    overlays: true,
  },
  icon: {
    stroke: 1.75,
    cap: 'round',
    join: 'round',
    frame: 'square',
    fillAccent: false,
    glow: 'none',
  },
  ornament: ornamentById('olivetti-pintori'),
  vibe: 'Olivetti corporate humanism: warm ivory paper, typewriter black, Olivetti red, and rational-poetic Italian modernism for the office.',
  extraDo: [
    'Use measured grids and generous margins; let type and geometry feel cultured, not bureaucratic.',
    'Reserve Olivetti red for key actions and identity moments; keep surfaces warm and material.',
  ],
  extraDont: [
    'Do not use cold blue SaaS styling or glossy tech gradients.',
    'Do not over-decorate; the elegance should come from proportion, typography, and restraint.',
  ],
});
