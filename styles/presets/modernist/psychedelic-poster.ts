import { defineKitPreset } from '@/styles/presets/_kit';
import { ornamentById } from '@/styles/presets/ornaments';

export const psychedelicPoster = defineKitPreset({
  id: 'psychedelic-poster',
  number: '114',
  name: '114. Psychedelic Poster Art',
  era: 'c. 1965 - 1970',
  kicker: 'FILLMORE // SUMMER OF LOVE',
  headline: 'Psychedelic Poster',
  subline:
    'Vibrating complements, liquid lettering, and frame-filling optical flow. Legibility bends to the trip while the message still pulses through.',
  motifs: ['Liquid Lettering', 'Vibrating Complement', 'Warped Field', 'Acid Bloom'],
  editorial: {
    kicker: 'COUNTERCULTURE BILL',
    title: 'The Poster Melts',
    excerpt:
      'Psychedelic posters rejected Swiss clarity for hallucinatory color clashes and hand-drawn, warping type. The image signaled anti-establishment community and sensory expansion before it explained itself.',
  },
  fontsLabel: 'Modak + Bungee + DM Mono',
  rulesLabel: '2px pulse rule // 16px radius // warped poster panels',
  display: "'Modak', 'Cooper Black', cursive",
  body: "'Bungee', 'Arial Black', sans-serif",
  mono: "'DM Mono', monospace",
  polarity: 'dark',
  colors: {
    page: '#2A1038',
    surface: '#3A1650',
    surfaceAlt: '#4D1E66',
    inset: '#1A0826',
    textPrimary: '#FFF3C4',
    textSecondary: '#F2D7FF',
    textInverse: '#2A1038',
    accentPrimary: '#FF5A2A', // hot orange
    accentSecondary: '#39D98A', // acid green
    accentHighlight: '#FFD166', // marigold
    border: '#FF7AD9',
  },
  cardRadius: 16,
  controlRadius: 14,
  borderWidth: 2,
  borderStyle: 'solid',
  shadow: '0 0 0 2px rgba(57,217,138,0.25), 0 10px 24px rgba(0,0,0,0.25)',
  weight: '400',
  tracking: '0.02em',
  transform: 'none',
  texture: { kind: 'radial', opacity: 0.18, color: '#FF5A2A', scale: '220px' },
  image: {
    cssFilter: 'saturate(1.6) contrast(1.15) hue-rotate(-8deg)',
    mixBlendMode: 'screen',
    overlay: 'conic',
    overlayOpacity: 0.14,
    overlays: true,
  },
  icon: { stroke: 2, cap: 'round', join: 'round', frame: 'circle', fillAccent: true, glow: 'soft' },
  ornament: ornamentById('liquid-bloom'),
  vibe: 'Psychedelic poster art: vibrating orange-green complements, liquid display type, deep purple field, and hallucinatory countercultural warmth.',
  extraDo: [
    'Use saturated complementary accents and rounded, flowing shapes to suggest warped optical movement.',
    'Keep body text readable against dark purple surfaces even when headlines go wild.',
    'Warp baselines into gentle arcs; never set every line on a straight axis.',
  ],
  extraDont: [
    'Do not use neutral corporate gray, Swiss grid austerity, or thin minimalist hairlines.',
    'Do not flatten the palette into pastels; the clash is intentional but controlled.',
  ],
});
