import { defineKitPreset } from '@/styles/presets/_kit';
import { ornamentById } from '@/styles/presets/ornaments';

export const ibmCommonUserAccess = defineKitPreset({
  id: 'ibm-common-user-access',
  number: '123',
  name: '123. IBM Common User Access / CUA',
  era: '1987',
  kicker: 'CUA // OS/2 WORKPLACE',
  headline: 'Common User Access',
  subline:
    'The enterprise ergonomics standard: menu bars, dialog boxes, and keyboard-first workflows that made business software learnable across systems.',
  motifs: ['Dialog Gray', 'Menu Bar', 'Action Blue', 'Keyboard Shortcut'],
  editorial: {
    kicker: 'ENTERPRISE STANDARD',
    title: 'One Interface Language',
    excerpt:
      'IBM’s Common User Access codified menus, function keys, and dialog patterns across OS/2 and Windows applications. By standardizing shortcuts and structure, it turned software literacy into transferable muscle memory.',
  },
  fontsLabel: 'IBM Plex Sans + IBM Plex Sans + IBM Plex Mono',
  rulesLabel: '2px bevel rule // 0px radius // dense dialog panels',
  display: "'IBM Plex Sans', 'Helvetica Neue', Arial, sans-serif",
  body: "'IBM Plex Sans', 'Helvetica Neue', Arial, sans-serif",
  mono: "'IBM Plex Mono', 'Courier New', monospace",
  polarity: 'light',
  colors: {
    page: '#D9D9D9',
    surface: '#F0F0F0',
    surfaceAlt: '#E3E3E3',
    inset: '#FFFFFF',
    textPrimary: '#111111',
    textSecondary: '#3F3F3F',
    textInverse: '#FFFFFF',
    accentPrimary: '#0B57A4', // CUA action blue
    accentSecondary: '#5A5A5A', // neutral control gray
    accentHighlight: '#7A2F2F', // alert maroon
    border: '#7A7A7A',
  },
  cardRadius: 0,
  controlRadius: 0,
  borderWidth: 2,
  borderStyle: 'solid',
  shadow: '1px 1px 0 #FFFFFF, -1px -1px 0 #7A7A7A',
  weight: '600',
  tracking: '0',
  transform: 'none',
  texture: { kind: 'none', opacity: 0, color: '#000000', scale: '0px' },
  image: {
    cssFilter: 'grayscale(0.2) contrast(1.05)',
    mixBlendMode: 'multiply',
    overlay: 'none',
    overlayOpacity: 0,
    overlays: false,
  },
  icon: {
    stroke: 1.75,
    cap: 'square',
    join: 'miter',
    frame: 'square',
    fillAccent: false,
    glow: 'none',
  },
  ornament: ornamentById('cua-menubar'),
  vibe: 'IBM CUA enterprise UI: dialog gray panels, menu-bar structure, keyboard-first shortcuts, and dependable business-software ergonomics.',
  extraDo: [
    'Use clear menu/dialog hierarchy, visible focus states, and dense but readable form layouts.',
    'Treat keyboard affordances and labels as first-class interface elements.',
  ],
  extraDont: [
    'Do not use playful gradients, oversized rounded cards, or decorative illustration.',
    'Do not hide actions behind ambiguous icons; CUA favors explicit labels and shortcuts.',
  ],
});
