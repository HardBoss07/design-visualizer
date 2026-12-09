import { defineKitPreset } from '@/styles/presets/_kit';
import { ornamentById } from '@/styles/presets/ornaments';

export const gePredix = defineKitPreset({
  id: 'ge-predix',
  number: '135',
  name: '135. GE Predix Design System',
  era: '2016',
  kicker: 'PREDIX // INDUSTRIAL IOT',
  headline: 'GE Predix',
  subline:
    'Dark control-room telemetry for turbines and power grids. High-visibility alerts, instrument gauges, and fatigue-reducing surfaces for mission-critical operations.',
  motifs: ['Control Room Dark', 'Telemetry Gauge', 'Alert Amber', 'Sensor Grid'],
  editorial: {
    kicker: 'INDUSTRIAL IOT SYSTEM',
    title: 'The Machine Speaks',
    excerpt:
      'GE Predix adapted web UI patterns for locomotives, turbines, and power grids. Dark surfaces reduce eye fatigue in dim control rooms while cyan data and amber/red alerts make anomalies impossible to miss.',
  },
  fontsLabel: 'GE Inspira / Source Sans 3 + Source Sans 3 + IBM Plex Mono',
  rulesLabel: '1px instrument rule // 2px radius // dark telemetry panels',
  display: "'Source Sans 3', 'Helvetica Neue', Arial, sans-serif",
  body: "'Source Sans 3', 'Helvetica Neue', Arial, sans-serif",
  mono: "'IBM Plex Mono', 'SFMono-Regular', monospace",
  polarity: 'dark',
  colors: {
    page: '#12161A',
    surface: '#1B2229',
    surfaceAlt: '#242D36',
    inset: '#0E1216',
    textPrimary: '#E6EAEE',
    textSecondary: '#A7B3BF',
    textInverse: '#12161A',
    accentPrimary: '#2DB3C9', // telemetry cyan
    accentSecondary: '#F5A623', // alert amber
    accentHighlight: '#FF5F5F', // critical red
    warning: '#F5A623',
    border: '#3A4652',
  },
  cardRadius: 2,
  controlRadius: 2,
  borderWidth: 1,
  borderStyle: 'solid',
  shadow: '0 1px 3px rgba(0,0,0,0.4)',
  weight: '600',
  tracking: '0.01em',
  transform: 'none',
  texture: { kind: 'grid', opacity: 0.06, color: '#2DB3C9', scale: '24px' },
  image: {
    cssFilter: 'grayscale(0.4) contrast(1.1) brightness(0.9)',
    mixBlendMode: 'luminosity',
    overlay: 'scanlines',
    overlayOpacity: 0.08,
    overlays: true,
  },
  icon: {
    stroke: 1.75,
    cap: 'square',
    join: 'miter',
    frame: 'square',
    fillAccent: false,
    glow: 'soft',
  },
  ornament: ornamentById('predix-gauge'),
  vibe: 'GE Predix industrial IoT: dark control-room panels, telemetry cyan, amber alerts, and mission-critical gauge clarity for heavy machinery.',
  extraDo: [
    'Use dark surfaces with high-contrast data readouts and clear alert severity (cyan info, amber warning, red critical).',
    'Favor compact instrument panels and monospaced numeric values for telemetry legibility.',
  ],
  extraDont: [
    'Do not use light airy consumer layouts or playful decorative color.',
    'Do not soften alert states; anomalies must read instantly in dim environments.',
  ],
});
