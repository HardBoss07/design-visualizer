import { defineKitPreset } from '@/styles/presets/_kit';
import { ornamentById } from '@/styles/presets/ornaments';

export const swissFederalEch = defineKitPreset({
  id: 'swiss-federal-ech',
  number: '144',
  name: '144. Swiss Federal Design System / eCH',
  era: '2018',
  kicker: 'CD BUND // eCH-0054',
  headline: 'Swiss Federal Design System',
  subline:
    'Institutional Swiss International Style for the digital confederation: strict modular grids, Helvetica/Frutiger hierarchy, and multilingual layouts that never break.',
  motifs: ['Confederation Red', 'Modular Grid', 'Multilingual Rhythm', 'Federal Neutrality'],
  editorial: {
    kicker: 'FEDERAL CIVIC SYSTEM',
    title: 'Neutral. Precise. Multilingual.',
    excerpt:
      'The Swiss federal design system extends Swiss International Typographic Style into civic digital services. Rigid grids and crisp hierarchy hold steady as content expands across DE, FR, IT, and RM-signaling precision, neutrality, and equality.',
  },
  fontsLabel: 'Frutiger / Helvetica Neue + Helvetica Neue + IBM Plex Mono',
  rulesLabel: '1px rule // 0px radius // strict federal grid',
  display: "'Inter', 'Frutiger', 'Helvetica Neue', Helvetica, Arial, 'Liberation Sans', sans-serif",
  body: "'Inter', 'Frutiger', 'Helvetica Neue', Helvetica, Arial, 'Liberation Sans', sans-serif",
  mono: "'IBM Plex Mono', 'SFMono-Regular', Consolas, monospace",
  polarity: 'light',
  colors: {
    page: '#F5F5F5',
    surface: '#FFFFFF',
    surfaceAlt: '#ECECEC',
    inset: '#E0E0E0',
    textPrimary: '#1A1A1A',
    textSecondary: '#4D4D4D',
    textInverse: '#FFFFFF',
    accentPrimary: '#C00010', // Swiss federal red (darkened for AA)
    accentSecondary: '#333333',
    accentHighlight: '#DC0018', // Swiss red highlight
    border: '#A6A6A6',
  },
  cardRadius: 0,
  controlRadius: 0,
  borderWidth: 1,
  borderStyle: 'solid',
  shadow: 'none',
  weight: '700',
  tracking: '0',
  transform: 'none',
  texture: { kind: 'grid', opacity: 0.04, color: '#333333', scale: '24px' },
  image: {
    cssFilter: 'grayscale(0.15) contrast(1.03)',
    mixBlendMode: 'normal',
    overlay: 'grid',
    overlayOpacity: 0.04,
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
  ornament: ornamentById('swiss-cross-rule'),
  vibe: 'Swiss Federal eCH: International Typographic Style discipline, Helvetica clarity, confederation red, and multilingual grid resilience for neutral civic service.',
  extraDo: [
    'Use strict modular alignment and clear typographic hierarchy that survives language expansion and contraction.',
    'Keep color minimal: white, black/gray, and confederation red for official emphasis and actions.',
  ],
  extraDont: [
    'Do not use decorative effects, rounded playful UI, or expressive illustration that undermines federal neutrality.',
    'Do not break the grid with asymmetric novelty; consistency and precision are the identity.',
  ],
});
