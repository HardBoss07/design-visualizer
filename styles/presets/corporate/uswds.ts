import { defineKitPreset } from '@/styles/presets/_kit';
import { ornamentById } from '@/styles/presets/ornaments';

export const uswds = defineKitPreset({
  id: 'uswds',
  number: '143',
  name: '143. U.S. Web Design System / USWDS',
  era: '2015',
  kicker: 'USWDS // UNITED STATES WEB DESIGN SYSTEM',
  headline: 'U.S. Web Design System',
  subline:
    'Trustworthy federal clarity: navy, white, and red with accessible forms and plainspoken hierarchy for public services at national scale.',
  motifs: ['Federal Navy', 'Civic Red', 'Public Sans', 'Accessible Form'],
  editorial: {
    kicker: 'FEDERAL DESIGN SYSTEM',
    title: 'Build for the Public',
    excerpt:
      'USWDS unified thousands of federal websites into a shared accessible language. Its navy-and-red palette, clear typography, and dependable form patterns reduce friction and signal trustworthy government service.',
  },
  fontsLabel: 'Public Sans + Merriweather + Source Code Pro',
  rulesLabel: '2px rule // 4px radius // accessible federal panels',
  display: "'Public Sans', 'Source Sans 3', 'Helvetica Neue', Arial, sans-serif",
  body: "'Merriweather', Georgia, 'Times New Roman', serif",
  mono: "'Source Code Pro', 'IBM Plex Mono', monospace",
  polarity: 'light',
  colors: {
    page: '#F0F0F0',
    surface: '#FFFFFF',
    surfaceAlt: '#F5F5F5',
    inset: '#E6E6E6',
    textPrimary: '#1B1B1B',
    textSecondary: '#4D4D4D',
    textInverse: '#FFFFFF',
    accentPrimary: '#003E73', // USWDS primary navy
    accentSecondary: '#B50909', // USWDS red
    accentHighlight: '#1A4480', // primary darker
    border: '#A9AEB1',
  },
  cardRadius: 4,
  controlRadius: 4,
  borderWidth: 2,
  borderStyle: 'solid',
  shadow: '0 1px 2px rgba(0,0,0,0.08)',
  weight: '700',
  tracking: '0',
  transform: 'none',
  texture: { kind: 'none', opacity: 0, color: '#000000', scale: '0px' },
  image: {
    cssFilter: 'saturate(0.85) contrast(1.02)',
    mixBlendMode: 'normal',
    overlay: 'none',
    overlayOpacity: 0,
    overlays: false,
  },
  icon: {
    stroke: 2,
    cap: 'round',
    join: 'round',
    frame: 'circle',
    fillAccent: false,
    glow: 'none',
  },
  ornament: ornamentById('federal-star'),
  vibe: 'USWDS federal civic UI: trustworthy navy, restrained red, Public Sans/Merriweather clarity, and accessible forms for government services.',
  extraDo: [
    'Use clear headings, plain-language labels, and accessible form patterns with visible states.',
    'Reserve red for urgent or official emphasis; use navy for primary actions and trust signals.',
  ],
  extraDont: [
    'Do not use playful startup gradients or decorative visuals that weaken civic trust.',
    'Do not bury key actions in dense layouts; federal services should feel straightforward and dependable.',
  ],
});
