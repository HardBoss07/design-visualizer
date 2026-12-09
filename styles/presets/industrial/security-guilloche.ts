import { defineKitPreset } from '@/styles/presets/_kit';
import { ornamentById } from '@/styles/presets/ornaments';

export const securityGuilloche = defineKitPreset({
  id: 'security-guilloche',
  number: '110',
  name: '110. Security Guilloché & Banknote Engraving',
  era: '19th Century - Present',
  kicker: 'SPECIMEN // INTAGLIO NO. 0471',
  headline: 'Security Guilloché',
  subline:
    'Fine-line lathe patterns, intaglio portrait discipline, and sovereign color. A certificate surface engineered to resist forgery and project trust.',
  motifs: ['Guilloché Lathe', 'Intaglio Ink', 'Microprint Border', 'Security Foil'],
  editorial: {
    kicker: 'BANKNOTE CRAFT',
    title: 'Trust in Fine Lines',
    excerpt:
      'Guilloché engraving turns mathematics into anti-counterfeit texture. Interlaced lathe lines, disciplined typography, and controlled color signal monetary legitimacy and institutional authority.',
  },
  fontsLabel: 'Libre Baskerville + Source Serif 4 + IBM Plex Mono',
  rulesLabel: '1px engraved rule // 2px radius // guilloché certificate panels',
  display: "'Libre Baskerville', Georgia, serif",
  body: "'Source Serif 4', Georgia, serif",
  mono: "'IBM Plex Mono', monospace",
  polarity: 'light',
  colors: {
    page: '#F3EFE6',
    surface: '#FBF8F1',
    surfaceAlt: '#E8EBDD',
    inset: '#DDE3D4',
    textPrimary: '#1C2A24',
    textSecondary: '#42544A',
    textInverse: '#FBF8F1',
    accentPrimary: '#1F5C4A', // banknote green
    accentSecondary: '#6B4A2A', // intaglio sepia
    accentHighlight: '#8A6A1F', // foil gold
    border: '#6E7F72',
  },
  cardRadius: 2,
  controlRadius: 2,
  borderWidth: 1,
  borderStyle: 'solid',
  shadow: '0 1px 2px rgba(28,42,36,0.1)',
  weight: '700',
  tracking: '0.02em',
  transform: 'none',
  texture: { kind: 'rings', opacity: 0.1, color: '#1F5C4A', scale: '28px' },
  image: {
    cssFilter: 'sepia(0.18) saturate(0.75) contrast(1.06) brightness(0.99)',
    mixBlendMode: 'multiply',
    overlay: 'crosshatch',
    overlayOpacity: 0.08,
    overlays: true,
  },
  icon: {
    stroke: 1.5,
    cap: 'square',
    join: 'miter',
    frame: 'square',
    fillAccent: false,
    glow: 'none',
  },
  ornament: ornamentById('guilloche-wave'),
  vibe: 'Security guilloché and banknote engraving: fine lathe-line texture, banknote green ink, sepia intaglio warmth, and sovereign anti-counterfeit precision.',
  extraDo: [
    'Use fine borders, serial-like mono labels, and layered panels to evoke certificates and banknotes.',
    'Keep accents restrained; trust comes from precision and repetition, not loud color.',
    'Wrap the sheet in a microprint border no thicker than 1px.',
  ],
  extraDont: [
    'Do not use playful rounded consumer UI or glossy startup gradients.',
    'Do not use thick cartoon outlines or noisy textures that obscure the fine-line feel.',
  ],
});
