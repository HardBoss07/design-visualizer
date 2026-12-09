import { defineKitPreset } from '@/styles/presets/_kit';
import { ornamentById } from '@/styles/presets/ornaments';

export const celestialAstrolabe = defineKitPreset({
  id: 'celestial-astrolabe',
  number: '97',
  name: '97. Celestial Astrolabe & Star Atlas',
  era: '900-1600',
  kicker: 'ASTROLABIUM // LAT 48°',
  headline: 'Celestial Astrolabe',
  subline:
    'Brass rete rings, engraved star ticks and a deep indigo night ground. Astronomy as an instrument you can hold.',
  motifs: ['Brass Engraving', 'Indigo Night', 'Rete Ring', 'Star Tick'],
  editorial: {
    kicker: 'PTOLEMAIC INSTRUMENT',
    title: 'The Sky in Brass',
    excerpt:
      'An astrolabe projects the celestial sphere onto a flat plate. Its rings and retes are both a map and a calculating machine.',
  },
  fontsLabel: 'Cormorant Garamond + EB Garamond + IBM Plex Mono',
  rulesLabel: '1px brass rule // 12px card radius // engraved rete rings',
  display: "'Cormorant Garamond', serif",
  body: "'EB Garamond', Georgia, serif",
  mono: "'IBM Plex Mono', monospace",
  polarity: 'dark',
  colors: {
    page: '#0B1020',
    surface: '#141A2E',
    surfaceAlt: '#1F2740',
    inset: '#05070F',
    textPrimary: '#E8D5A3',
    textSecondary: '#A89A78',
    textInverse: '#0B1020',
    accentPrimary: '#C9A227',
    accentSecondary: '#5B7FA8',
    accentHighlight: '#F4E4B8',
    border: '#3A4560',
  },
  cardRadius: 0,
  controlRadius: 8,
  borderWidth: 1,
  shadow: '0 0 0 1px rgba(201,162,39,0.45), 0 0 24px rgba(201,162,39,0.16)',
  weight: '500',
  tracking: '0.04em',
  texture: { kind: 'radial', opacity: 0.12, color: '#C9A227', scale: '220px' },
  surfaceMaterial: {
    stageGradient:
      'repeating-radial-gradient(circle at 50% 50%, rgba(201,162,39,0.16) 0 1px, transparent 1px 72px), radial-gradient(circle at 50% 50%, #17203A 0%, #0B1020 70%)',
  },
  image: {
    cssFilter: 'sepia(0.2) contrast(1.15) brightness(0.9)',
    mixBlendMode: 'screen',
    overlay: 'radial',
    overlayOpacity: 0.16,
    overlays: true,
  },
  icon: { frame: 'reticle' },
  ornament: ornamentById('orbital-reticle'),
  vibe: 'Celestial astrolabe and star atlas: brass rete rings, engraved star ticks, deep indigo night and instrument-grade precision.',
});
