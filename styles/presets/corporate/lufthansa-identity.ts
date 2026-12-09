import { defineKitPreset } from '@/styles/presets/_kit';
import { ornamentById } from '@/styles/presets/ornaments';

export const lufthansaIdentity = defineKitPreset({
  id: 'lufthansa-identity',
  number: '119',
  name: '119. Lufthansa Corporate Identity / Otl Aicher & Ulm School',
  era: '1962',
  kicker: 'LH 400 // NONSTOP',
  headline: 'Lufthansa System',
  subline:
    'Ulm School rationalism in flight: strict grids, Helvetica clarity, and disciplined yellow-and-blue signaling for global movement.',
  motifs: ['Crane Geometry', 'Lufthansa Yellow', 'Flight Grid', 'Pictogram Discipline'],
  editorial: {
    kicker: 'ULM SCHOOL IDENTITY',
    title: 'Order at Altitude',
    excerpt:
      'Otl Aicher rebuilt Lufthansa around mathematical grids, universal pictograms, and a restrained yellow-blue system. The identity made air travel feel punctual, safe, and internationally legible.',
  },
  fontsLabel: 'Helvetica Neue + Source Sans 3 + IBM Plex Mono',
  rulesLabel: '2px rule // 0px radius // modular flight grid',
  display: "'Inter', 'Helvetica Neue', Helvetica, Arial, sans-serif",
  body: "'Source Sans 3', 'Inter', 'Helvetica Neue', Arial, sans-serif",
  mono: "'IBM Plex Mono', 'Courier New', monospace",
  polarity: 'light',
  colors: {
    page: '#F5F6F7',
    surface: '#FFFFFF',
    surfaceAlt: '#ECEFF2',
    inset: '#DEE4EA',
    textPrimary: '#0A1F44', // deep navy
    textSecondary: '#3F526B',
    textInverse: '#FFFFFF',
    accentPrimary: '#0A1F44', // Lufthansa navy
    accentSecondary: '#B97700', // deep amber/yellow for AA on light
    accentHighlight: '#F5C400', // Lufthansa yellow highlight
    border: '#9AA8B8',
  },
  cardRadius: 0,
  controlRadius: 0,
  borderWidth: 2,
  borderStyle: 'solid',
  shadow: 'none',
  weight: '700',
  tracking: '0.01em',
  transform: 'uppercase',
  texture: { kind: 'grid', opacity: 0.06, color: '#0A1F44', scale: '24px' },
  image: {
    cssFilter: 'grayscale(0.2) contrast(1.05) brightness(1)',
    mixBlendMode: 'multiply',
    overlay: 'grid',
    overlayOpacity: 0.06,
    overlays: true,
  },
  icon: {
    stroke: 2,
    cap: 'square',
    join: 'miter',
    frame: 'square',
    fillAccent: false,
    glow: 'none',
  },
  ornament: ornamentById('swiss-flight-grid'),
  vibe: 'Lufthansa / Otl Aicher Ulm system: navy and yellow discipline, strict modular grid, Helvetica clarity, and calm international wayfinding.',
  extraDo: [
    'Use strict alignment, modular blocks, and clear pictogram-like iconography.',
    'Reserve yellow for highlights and signals; use navy for structure and primary actions.',
  ],
  extraDont: [
    'Do not use decorative serifs, gradients, or expressive textures that weaken the system.',
    'Do not round corners; the identity should feel engineered and punctual.',
  ],
});
