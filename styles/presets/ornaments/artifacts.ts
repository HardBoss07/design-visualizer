import type { PresetOrnament } from '@/types/theme';

export const ARTIFACT_ORNAMENTS: readonly PresetOrnament[] = [
  {
    id: 'torn-receipt',
    name: 'Torn Thermal Receipt Edge',
    placement: 'card-corners',
    description:
      'Dashed tear lines run along the top and bottom of the hero and every card, turning the composition into a point-of-sale printout rather than a floating surface.',
    svgMarkup:
      '<svg viewBox="0 0 60 10" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg"><path d="M0 0 H60 V6 L54 10 L48 6 L42 10 L36 6 L30 10 L24 6 L18 10 L12 6 L6 10 L0 6Z" fill="#F6F1E6" stroke="#B9B1A0"/></svg>',
    cssRules:
      '.dv-hero, .ds-surface { border-top: 2px dashed var(--ds-border-color); border-bottom: 2px dashed var(--ds-border-color); }\n.dv-ornament[data-ornament="torn-receipt"] { display: none; }',
  },
  {
    id: 'tilted-stamp',
    name: 'Tilted Rubber Stamp',
    placement: 'hero-badge',
    description:
      'The hero eyebrow badge receives a crimson two-ring rubber-stamp treatment, rotated -2deg off-axis like a declassified ink stamp.',
    svgMarkup:
      '<svg viewBox="0 0 150 66" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg"><g fill="none" stroke="#B23A2E" stroke-width="3" opacity="0.85"><rect x="3" y="5" width="144" height="56" rx="4"/><rect x="10" y="12" width="130" height="42" rx="2" stroke-width="1.5"/><path d="M22 26 H82 M22 36 H112 M22 46 H74"/></g><path d="M104 24 L128 44 M128 24 L104 44" stroke="#B23A2E" stroke-width="4" opacity="0.85"/></svg>',
    cssRules:
      '.dv-hero .ds-kicker { transform: rotate(-2deg); background-color: var(--ds-bg-surface); color: var(--ds-accent-primary); border-color: var(--ds-accent-primary); box-shadow: 0 0 0 2px color-mix(in srgb, var(--ds-accent-primary) 22%, transparent); }\n.dv-ornament[data-ornament="tilted-stamp"] { display: none; }',
  },
  {
    id: 'subway-tracks',
    name: 'Subway Trunk Lines',
    placement: 'hero-edges',
    description:
      'Three 4px transit trunks in red, teal and navy run vertically 16px from the stage edge, pinned behind content exactly like the 1972 Vignelli diagram.',
    svgMarkup:
      '<svg viewBox="0 0 24 200" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg"><rect x="0" width="4" height="200" fill="#E4572E"/><rect x="10" width="4" height="200" fill="#2A9D8F"/><rect x="20" width="4" height="200" fill="#264653"/></svg>',
    cssRules:
      '.ds-stage::before { content: ""; position: absolute; left: 16px; top: 0; bottom: 0; width: 24px; z-index: 0; pointer-events: none; background: linear-gradient(90deg, #E4572E 0 4px, transparent 4px 10px, #2A9D8F 10px 14px, transparent 14px 20px, #264653 20px 24px, transparent 24px); }\n.dv-ornament[data-ornament="subway-tracks"] { display: none; }',
  },
];
