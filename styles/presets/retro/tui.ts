import { corners, definePreset } from '@/styles/presets/_factory';
import { ornamentById } from '@/styles/presets/ornaments';
import type { AiDirectives } from '@/types/theme';

const ai: AiDirectives = {
  vibe: '┌─ NCURSES TUI ─┐ - Classic terminal blue & phosphor console palette, double-line box-drawing borders, strictly monospaced grids, and high-contrast inverted active blocks. Treat Terminal Blue #000084 as the governing material and Double Box Borders as the energy source.',
  layoutRules: [
    'Anchor the composition with 4px double #55FFFF // Radius: 0px // Hard cyan/black shadow.',
    'Use Double Box Borders only where the interface changes state.',
    'Let Inverted Selection Blocks carry structure, never decoration.',
    'At 1024px collapse to two columns; at 640px stack to one column with 44px controls.',
  ],
  doRules: [
    'Commit to Terminal Blue #000084 and Double Box Borders as the full palette logic.',
    'Repeat Monospace Character Grid as a recognizable wayfinding signature.',
    'Keep borders and radii exactly as authored: 4px double #55FFFF // Radius: 0px // Hard cyan/black shadow.',
    'Use tabular numerics for all telemetry, indices and timestamps.',
  ],
  dontRules: [
    'Do not import generic SaaS gloss, blur or default indigo gradients.',
    'Do not round every corner; the four-corner radii are part of the identity.',
    'Do not use Double Box Borders for body text or large background fills.',
    'Do not exceed the authored border weight or shadow depth.',
  ],
  iconography: 'Stroke 2px with square caps and miter joins; square framing.',
};

export const tui = definePreset({
  id: 'tui',
  number: '24',
  name: '24. TUI (Text User Interface) / Ncurses',
  era: '1980s-Present',
  kicker: '[F1] HELP  [F2] MENU  [F10] QUIT',
  headline: '┌─ NCURSES TUI ─┐',
  subline:
    'Classic terminal blue & phosphor console palette, double-line box-drawing borders, strictly monospaced grids, and high-contrast inverted active blocks.',
  motifs: [
    'Terminal Blue #000084',
    'Double Box Borders',
    'Inverted Selection Blocks',
    'Monospace Character Grid',
  ],
  editorial: {
    kicker: 'DOS BIOS & NORTON COMMANDER',
    title: 'Keyboard-First Zero-Mouse Velocity',
    excerpt:
      'Text user interfaces prove that crisp character-cell alignment and deterministic keyboard shortcuts outperform bloated graphical chrome.',
  },
  fontsLabel: 'IBM Plex Mono (Strict Grid)',
  rulesLabel: '4px double #55FFFF // Radius: 0px // Hard cyan/black shadow',
  iconStyle: {
    stroke: 2,
    cap: 'square',
    join: 'miter',
    frame: 'square',
    fillAccent: false,
    glow: 'none',
  },
  polarity: 'dark',
  ornament: ornamentById('terminal-prompt-bar'),
  tokens: {
    colors: {
      page: '#000084',
      surface: '#0000A8',
      surfaceAlt: '#008484',
      inset: '#000000',
      textPrimary: '#FFFFFF',
      textSecondary: '#55FFFF',
      textInverse: '#000000',
      accentPrimary: '#FFFF55',
      accentSecondary: '#55FFFF',
      accentHighlight: '#55FF55',
      border: '#55FFFF',
    },
    geometry: {
      card: {
        radius: corners('0px', '0px', '0px', '0px'),
        shadow: '8px 8px 0 #000000',
        borderWidth: '3px',
        borderStyle: 'double',
      },
      buttonPrimary: {
        radius: corners('0px', '0px', '0px', '0px'),
        shadow: '3px 3px 0 #000000',
        borderWidth: '3px',
        borderStyle: 'double',
      },
      buttonSecondary: {
        radius: corners('0px', '0px', '0px', '0px'),
        shadow: '3px 3px 0 #000000',
        borderWidth: '3px',
        borderStyle: 'double',
      },
      badge: {
        radius: corners('0px', '0px', '0px', '0px'),
        shadow: 'none',
        borderWidth: '3px',
        borderStyle: 'double',
      },
      input: {
        radius: corners('0px', '0px', '0px', '0px'),
        shadow: 'none',
        borderWidth: '3px',
        borderStyle: 'double',
      },
    },
    typography: {
      display: "'IBM Plex Mono', monospace",
      body: "'IBM Plex Mono', monospace",
      mono: "'IBM Plex Mono', monospace",
      headlineTransform: 'uppercase',
      headlineTracking: '0em',
      headlineWeight: '700',
      transitionSpeed: '80ms',
    },
    texture: {
      kind: 'dots',
      opacity: 0.12,
      color: '#55FFFF',
      scale: '8px',
    },
  },
  imageTreatment: {
    cssFilter: 'grayscale(1) contrast(1.55)',
    mixBlendMode: 'normal',
    overlay: 'checker',
    overlayOpacity: 0.22,
    overlays: true,
  },
  aiDirectives: ai,
});
