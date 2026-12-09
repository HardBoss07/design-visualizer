import { defineKitPreset } from '@/styles/presets/_kit';
import { ornamentById } from '@/styles/presets/ornaments';

export const appleHig = defineKitPreset({
  id: 'apple-hig',
  number: '124',
  name: '124. Apple Human Interface Guidelines / HIG',
  era: '1984 - Present',
  kicker: 'HUMAN INTERFACE // CLARITY · DEFERENCE · DEPTH',
  headline: 'Apple HIG',
  subline:
    'From 1-bit Macintosh to spatial depth: calm surfaces, generous whitespace, and SF-style typographic hierarchy that keeps content in charge.',
  motifs: ['System White', 'SF Hierarchy', 'Rounded Layer', 'Focus Blue'],
  editorial: {
    kicker: 'PLATFORM GUIDELINES',
    title: 'The Interface Defers',
    excerpt:
      'Apple’s Human Interface Guidelines codified direct manipulation, consistent controls, and restrained visual chrome. Across eras, the system favors clarity and depth so content feels like a natural extension of the device.',
  },
  fontsLabel: 'SF Pro / Helvetica Neue + Inter + SF Mono',
  rulesLabel: '1px hairline // 12px radius // layered white surfaces',
  display:
    "-apple-system, 'SF Pro Text', 'Inter', 'Helvetica Neue', BlinkMacSystemFont, sans-serif",
  body: "-apple-system, 'SF Pro Text', 'Inter', 'Helvetica Neue', BlinkMacSystemFont, sans-serif",
  mono: "'SF Mono', 'IBM Plex Mono', ui-monospace, monospace",
  polarity: 'light',
  colors: {
    page: '#F5F5F7',
    surface: '#FFFFFF',
    surfaceAlt: '#F2F2F4',
    inset: '#EAEAEC',
    textPrimary: '#1D1D1F',
    textSecondary: '#6E6E73',
    textInverse: '#FFFFFF',
    accentPrimary: '#0066CC', // Apple link blue AA
    accentSecondary: '#5E5CE6', // indigo
    accentHighlight: '#0071E3',
    border: '#D2D2D7',
  },
  cardRadius: 12,
  controlRadius: 10,
  borderWidth: 1,
  borderStyle: 'solid',
  shadow: '0 1px 3px rgba(0,0,0,0.08), 0 4px 12px rgba(0,0,0,0.04)',
  weight: '600',
  tracking: '-0.01em',
  transform: 'none',
  texture: { kind: 'none', opacity: 0, color: '#000000', scale: '0px' },
  image: {
    cssFilter: 'saturate(0.95) contrast(1.02) brightness(1)',
    mixBlendMode: 'normal',
    overlay: 'none',
    overlayOpacity: 0,
    overlays: false,
  },
  icon: {
    stroke: 1.5,
    cap: 'round',
    join: 'round',
    frame: 'circle',
    fillAccent: false,
    glow: 'none',
  },
  ornament: ornamentById('apple-dock'),
  vibe: 'Apple HIG: calm white surfaces, SF-like typographic hierarchy, subtle depth, and restrained blue focus that keeps content primary.',
  extraDo: [
    'Use generous whitespace, clear hierarchy, and subtle depth to separate layers.',
    'Keep controls familiar and unobtrusive; accent color should mainly indicate interaction and focus.',
  ],
  extraDont: [
    'Do not use loud decorative chrome, heavy textures, or dense enterprise clutter.',
    'Do not overuse strong colors; the interface should feel calm and material-neutral.',
  ],
});
