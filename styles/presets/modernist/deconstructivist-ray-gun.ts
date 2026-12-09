import { defineKitPreset } from '@/styles/presets/_kit';
import { ornamentById } from '@/styles/presets/ornaments';

export const deconstructivistRayGun = defineKitPreset({
  id: 'deconstructivist-ray-gun',
  number: '115',
  name: '115. Deconstructivist Graphic Design / Ray Gun Era',
  era: 'c. 1980s - 1990s',
  kicker: 'RAY GUN // NO GRID',
  headline: 'Deconstructed Signal',
  subline:
    'Broken grids, distressed layers, and type that behaves like texture. Communication starts as mood, then resolves into meaning.',
  motifs: ['Distressed Grunge', 'Broken Grid', 'Overprinted Type', 'Xerox Noise'],
  editorial: {
    kicker: 'ANTI-MODERNIST PRINT',
    title: 'Legibility Is Optional',
    excerpt:
      'Deconstructivist graphic design fractured the Swiss grid into overlapping layers, distressed textures, and experimental spacing. The page performs emotion first, then invites reading as discovery.',
  },
  fontsLabel: 'Rubik Glitch + Times New Roman + IBM Plex Mono',
  rulesLabel: '2px fractured rule // 0px radius // overprint panels',
  display: "'Anton', 'Rubik Glitch', 'Arial Black', Impact, sans-serif",
  body: "'Times New Roman', Georgia, serif",
  mono: "'IBM Plex Mono', monospace",
  polarity: 'light',
  colors: {
    page: '#E7DFD2',
    surface: '#F4EFE7',
    surfaceAlt: '#DDD3C3',
    inset: '#D1C6B4',
    textPrimary: '#1A1816',
    textSecondary: '#4A4540',
    textInverse: '#F4EFE7',
    accentPrimary: '#B83A2D', // distressed red
    accentSecondary: '#1F5F6B', // ink teal
    accentHighlight: '#7A6A1F', // dirty ochre
    border: '#3A3632',
  },
  cardRadius: 0,
  controlRadius: 0,
  borderWidth: 2,
  borderStyle: 'solid',
  shadow: '3px 3px 0 rgba(26,24,22,0.18)',
  weight: '400',
  tracking: '-0.01em',
  transform: 'uppercase',
  texture: { kind: 'stipple', opacity: 0.16, color: '#4A4540', scale: '10px' },
  image: {
    cssFilter: 'grayscale(0.85) contrast(1.35) brightness(0.96)',
    mixBlendMode: 'multiply',
    overlay: 'stipple',
    overlayOpacity: 0.18,
    overlays: true,
  },
  icon: {
    stroke: 1.75,
    cap: 'square',
    join: 'miter',
    frame: 'square',
    fillAccent: false,
    glow: 'none',
  },
  ornament: ornamentById('raygun-smudge'),
  vibe: 'Ray Gun-era deconstruction: distressed newsprint, broken-grid slabs, overprinted red and teal, and typographic attitude that resists clean corporate order.',
  extraDo: [
    'Use blunt blocks, hard offsets, and high-contrast type scales to suggest fractured composition.',
    'Keep body copy legible even when headlines feel abrasive and oversized.',
    'Print crop marks at the outer corners of every layout sheet.',
  ],
  extraDont: [
    'Do not use pristine Swiss grids, gentle gradients, or polished SaaS card styling.',
    'Do not rely on decorative icons; texture and typography should carry the attitude.',
  ],
});
