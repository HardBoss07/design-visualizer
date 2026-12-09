import { defineKitPreset } from '@/styles/presets/_kit';
import { ornamentById } from '@/styles/presets/ornaments';

export const adobeSpectrum = defineKitPreset({
  id: 'adobe-spectrum',
  number: '128',
  name: '128. Adobe Spectrum',
  era: '2018',
  kicker: 'SPECTRUM // CREATIVE TOOLING',
  headline: 'Adobe Spectrum',
  subline:
    'Neutral-gray precision for creative professionals. Quiet chrome, dense panels, and calibrated accents that keep the artwork-not the UI-in focus.',
  motifs: ['Neutral Gray', 'Tool Panel', 'Precision Blue', 'Color-Neutral Chrome'],
  editorial: {
    kicker: 'CREATIVE DESIGN SYSTEM',
    title: 'The UI Steps Back',
    excerpt:
      'Spectrum harmonized Adobe’s flagship creative tools around neutral gray surfaces and disciplined controls. By refusing chromatic distraction, the interface preserves color judgment and keeps attention on the work.',
  },
  fontsLabel: 'Adobe Clean / Source Sans 3 + Source Sans 3 + IBM Plex Mono',
  rulesLabel: '1px panel rule // 4px radius // dense creative-tool panels',
  display: "'Source Sans 3', 'Adobe Clean', 'Helvetica Neue', Arial, sans-serif",
  body: "'Source Sans 3', 'Adobe Clean', 'Helvetica Neue', Arial, sans-serif",
  mono: "'IBM Plex Mono', 'SFMono-Regular', monospace",
  polarity: 'light',
  colors: {
    page: '#F5F5F5',
    surface: '#FFFFFF',
    surfaceAlt: '#EAEAEA',
    inset: '#E1E1E1',
    textPrimary: '#2C2C2C',
    textSecondary: '#4B4B4B',
    textInverse: '#FFFFFF',
    accentPrimary: '#1473E6', // Adobe blue
    accentSecondary: '#6D6D6D',
    accentHighlight: '#0D66D0',
    border: '#B3B3B3',
  },
  cardRadius: 4,
  controlRadius: 4,
  borderWidth: 1,
  borderStyle: 'solid',
  shadow: '0 1px 2px rgba(0,0,0,0.08)',
  weight: '600',
  tracking: '0',
  transform: 'none',
  texture: { kind: 'none', opacity: 0, color: '#000000', scale: '0px' },
  image: {
    cssFilter: 'saturate(0.9) contrast(1.02)',
    mixBlendMode: 'normal',
    overlay: 'none',
    overlayOpacity: 0,
    overlays: false,
  },
  icon: {
    stroke: 1.5,
    cap: 'round',
    join: 'round',
    frame: 'square',
    fillAccent: false,
    glow: 'none',
  },
  ornament: ornamentById('spectrum-swatch'),
  vibe: 'Adobe Spectrum: neutral gray tool chrome, precise controls, restrained blue focus, and color-calibrated calm for creative work.',
  extraDo: [
    'Keep chrome neutral so user content and color-critical work remain visually dominant.',
    'Use dense but orderly panels and clear icon+label pairings for professional workflows.',
  ],
  extraDont: [
    'Do not introduce saturated decorative backgrounds or trendy gradients into tool surfaces.',
    'Do not use playful rounded consumer styling; controls should feel precise and professional.',
  ],
});
