import { defineKitPreset } from '@/styles/presets/_kit';
import { ornamentById } from '@/styles/presets/ornaments';

export const githubPrimer = defineKitPreset({
  id: 'github-primer',
  number: '138',
  name: '138. GitHub Primer',
  era: '2018',
  kicker: 'PRIMER // DEVELOPER WORKFLOW',
  headline: 'GitHub Primer',
  subline:
    'Whisper-quiet chrome for code. Subtle 1px borders, monospaced diffs, and calm blue actions so issues, pull requests, and source stay readable.',
  motifs: ['1px Border', 'Diff Green/Red', 'Code Block', 'Muted Canvas'],
  editorial: {
    kicker: 'DEVELOPER DESIGN SYSTEM',
    title: 'Let Code Lead',
    excerpt:
      'Primer keeps interface chrome restrained so source code, diffs, and discussion remain the focus. Neutral canvases, precise borders, and accessible blue actions support deep engineering review without visual noise.',
  },
  fontsLabel: 'system-ui + -apple-system + SFMono-Regular',
  rulesLabel: '1px subtle border // 6px radius // code-first panels',
  display: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif",
  body: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif",
  mono: "ui-monospace, SFMono-Regular, SF Mono, Menlo, Consolas, 'Liberation Mono', monospace",
  polarity: 'light',
  colors: {
    page: '#F6F8FA',
    surface: '#FFFFFF',
    surfaceAlt: '#F6F8FA',
    inset: '#EFF2F5',
    textPrimary: '#1F2328',
    textSecondary: '#59636E',
    textInverse: '#FFFFFF',
    accentPrimary: '#0969DA', // Primer blue
    accentSecondary: '#1A7F37', // success green
    accentHighlight: '#BF3989', // merged/purple accent
    border: '#D1D9E0',
  },
  cardRadius: 6,
  controlRadius: 6,
  borderWidth: 1,
  borderStyle: 'solid',
  shadow: '0 1px 0 rgba(31,35,40,0.04)',
  weight: '600',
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
    stroke: 1.5,
    cap: 'round',
    join: 'round',
    frame: 'circle',
    fillAccent: false,
    glow: 'none',
  },
  ornament: ornamentById('github-diff-mark'),
  vibe: 'GitHub Primer: muted canvases, crisp 1px borders, system typography, monospaced code, and calm blue actions for developer-focused clarity.',
  extraDo: [
    'Use subtle borders and muted backgrounds to separate regions without competing with content.',
    'Make code, diffs, and labels highly legible; use blue for links/actions and green for success states.',
  ],
  extraDont: [
    'Do not add loud gradients, heavy shadows, or decorative textures that distract from code review.',
    'Do not use saturated accent colors for large surfaces; keep chrome quiet and functional.',
  ],
});
