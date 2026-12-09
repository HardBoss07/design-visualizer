import { defineKitPreset } from '@/styles/presets/_kit';
import { ornamentById } from '@/styles/presets/ornaments';

export const wcagAccessibility = defineKitPreset({
  id: 'wcag-accessibility',
  number: '140',
  name: '140. Web Content Accessibility Guidelines / WCAG',
  era: '1999 - Present',
  kicker: 'WCAG 2.2 // PERCEIVABLE · OPERABLE · UNDERSTANDABLE',
  headline: 'WCAG Accessibility',
  subline:
    'The civic rulebook made visible: uncompromising contrast, obvious focus, plain language hierarchy, and semantic structure that works for everyone.',
  motifs: ['Focus Ring', 'High Contrast', 'Semantic Structure', 'Plain Language'],
  editorial: {
    kicker: 'W3C ACCESSIBILITY STANDARD',
    title: 'Design for Everyone',
    excerpt:
      'WCAG turns inclusion into measurable interface decisions: contrast ratios, focus indicators, readable type, and operable controls. Its visual language is honest and functional-clarity is not decoration, it is access.',
  },
  fontsLabel: 'Atkinson Hyperlegible / Source Sans 3 + Source Sans 3 + IBM Plex Mono',
  rulesLabel: '2px focus rule // 4px radius // high-contrast semantic panels',
  display: "'Atkinson Hyperlegible', 'Source Sans 3', 'Helvetica Neue', Arial, sans-serif",
  body: "'Atkinson Hyperlegible', 'Source Sans 3', 'Helvetica Neue', Arial, sans-serif",
  mono: "'IBM Plex Mono', 'SFMono-Regular', Consolas, monospace",
  polarity: 'light',
  colors: {
    page: '#FFFFFF',
    surface: '#F9F9F9',
    surfaceAlt: '#F0F0F0',
    inset: '#E8E8E8',
    textPrimary: '#1A1A1A',
    textSecondary: '#4A4A4A',
    textInverse: '#FFFFFF',
    accentPrimary: '#005A9C', // W3C-like accessible blue
    accentSecondary: '#A30000', // accessible error red
    accentHighlight: '#FFBF47', // focus yellow
    border: '#767676', // meets 3:1 for UI components on white
  },
  cardRadius: 4,
  controlRadius: 4,
  borderWidth: 2,
  borderStyle: 'solid',
  shadow: 'none',
  weight: '700',
  tracking: '0',
  transform: 'none',
  texture: { kind: 'none', opacity: 0, color: '#000000', scale: '0px' },
  image: {
    cssFilter: 'contrast(1.05) saturate(0.9)',
    mixBlendMode: 'normal',
    overlay: 'none',
    overlayOpacity: 0,
    overlays: false,
  },
  icon: {
    stroke: 2,
    cap: 'round',
    join: 'round',
    frame: 'square',
    fillAccent: false,
    glow: 'none',
  },
  ornament: ornamentById('wcag-focus-ring'),
  vibe: 'WCAG accessibility made visual: stark contrast, obvious focus yellow, semantic blue links, plain surfaces, and zero ambiguity in controls and hierarchy.',
  extraDo: [
    'Make focus states unmistakable, keep text contrast strong, and use clear labels/icons with text.',
    'Preserve visible borders and spacing so interactive regions are operable for keyboard and pointer users.',
  ],
  extraDont: [
    'Do not rely on color alone, low-contrast placeholder text, or decorative effects that reduce legibility.',
    'Do not hide focus outlines or use tiny hit targets; operability is part of the aesthetic.',
  ],
});
