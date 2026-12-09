import { defineKitPreset } from '@/styles/presets/_kit';
import { ornamentById } from '@/styles/presets/ornaments';

export const siemensIx = defineKitPreset({
  id: 'siemens-ix',
  number: '139',
  name: '139. Siemens Industrial Experience / iX',
  era: '2022',
  kicker: 'iX // INDUSTRIAL HMI',
  headline: 'Siemens Industrial Experience',
  subline:
    'Factory-floor HMI for gloves, glare, and diagnostics. Dark-mode machine surfaces, high-visibility status, and touch-safe controls for industrial operations.',
  motifs: ['HMI Dark', 'Machine Status', 'Touch Target', 'Diagnostic Cyan'],
  editorial: {
    kicker: 'INDUSTRIAL HMI SYSTEM',
    title: 'Built for the Plant Floor',
    excerpt:
      'Siemens iX modernizes SCADA and machinery interfaces with dark surfaces, glove-friendly targets, and clear diagnostic states. It bridges physical equipment telemetry and cloud analytics with rugged, legible control-room UX.',
  },
  fontsLabel: 'Siemens Sans / Source Sans 3 + Source Sans 3 + JetBrains Mono',
  rulesLabel: '1px machine rule // 4px radius // glove-friendly HMI panels',
  display: "'Source Sans 3', 'Siemens Sans', 'Helvetica Neue', Arial, sans-serif",
  body: "'Source Sans 3', 'Siemens Sans', 'Helvetica Neue', Arial, sans-serif",
  mono: "'JetBrains Mono', 'IBM Plex Mono', ui-monospace, monospace",
  polarity: 'dark',
  colors: {
    page: '#000028', // deep Siemens dark
    surface: '#23233C',
    surfaceAlt: '#2E2E4A',
    inset: '#15152A',
    textPrimary: '#F0F0F5',
    textSecondary: '#B8B8C8',
    textInverse: '#000028',
    accentPrimary: '#00CCCC', // iX cyan/teal
    accentSecondary: '#00A3A3',
    accentHighlight: '#FFB900', // warning amber
    border: '#4A4A68',
  },
  cardRadius: 4,
  controlRadius: 4,
  borderWidth: 1,
  borderStyle: 'solid',
  shadow: '0 1px 2px rgba(0,0,0,0.35)',
  weight: '600',
  tracking: '0.01em',
  transform: 'none',
  texture: { kind: 'grid', opacity: 0.05, color: '#00CCCC', scale: '28px' },
  image: {
    cssFilter: 'grayscale(0.45) contrast(1.12) brightness(0.85)',
    mixBlendMode: 'luminosity',
    overlay: 'scanlines',
    overlayOpacity: 0.06,
    overlays: true,
  },
  icon: {
    stroke: 1.75,
    cap: 'round',
    join: 'round',
    frame: 'square',
    fillAccent: false,
    glow: 'soft',
  },
  ornament: ornamentById('siemens-hmi-bezel'),
  vibe: 'Siemens iX industrial HMI: dark machine surfaces, diagnostic cyan, amber warnings, and glove-friendly touch controls for factory and plant-floor systems.',
  extraDo: [
    'Use large touch-safe targets, clear status colors, and legible numeric telemetry for plant-floor contexts.',
    'Keep layouts stable and high-contrast; operators need instant recognition under glare and stress.',
  ],
  extraDont: [
    'Do not use delicate light-mode consumer styling or tiny controls unsuited to gloves.',
    'Do not use decorative motion or ambiguous status colors in safety-relevant interfaces.',
  ],
});
