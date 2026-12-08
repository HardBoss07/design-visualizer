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
  {
    id: 'wax-seal',
    name: 'Embossed Crimson Wax Seal',
    placement: 'hero-badge',
    description: 'Stately crimson sealing wax medallion with scalloped edge and satin ribbon tail.',
    svgMarkup:
      '<svg viewBox="0 0 64 76" xmlns="http://www.w3.org/2000/svg"><path d="M22 46 L14 72 L24 64 L32 72 L32 46 Z" fill="#7F1D1D"/><path d="M32 46 L32 72 L40 64 L50 72 L42 46 Z" fill="#991B1B"/><circle cx="32" cy="30" r="24" fill="#991B1B" stroke="#7F1D1D" stroke-width="2"/><circle cx="32" cy="30" r="16" fill="none" stroke="#FCD34D" stroke-width="1.5"/><path d="M24 30 H40 M32 20 V40" stroke="#FCD34D" stroke-width="2"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="wax-seal"] { top: 12px; right: 16px; width: 64px; height: 76px; }\n.dv-ornament[data-ornament="wax-seal"] svg { width: 64px; height: 76px; }',
  },
  {
    id: 'tesserae-border',
    name: 'Byzantine Gold Tesserae',
    placement: 'hero-top-bar',
    description:
      'Alternating gold-leaf, lapis lazuli, and porphyry square mosaic tiles along the upper frieze.',
    svgMarkup:
      '<svg viewBox="0 0 180 14" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg"><rect width="180" height="14" fill="#2A1C12"/><g><rect x="2" y="2" width="10" height="10" fill="#D4AF37"/><rect x="16" y="2" width="10" height="10" fill="#1D4E89"/><rect x="30" y="2" width="10" height="10" fill="#D4AF37"/><rect x="44" y="2" width="10" height="10" fill="#7C1D2E"/><rect x="58" y="2" width="10" height="10" fill="#D4AF37"/><rect x="72" y="2" width="10" height="10" fill="#1D4E89"/><rect x="86" y="2" width="10" height="10" fill="#D4AF37"/><rect x="100" y="2" width="10" height="10" fill="#7C1D2E"/><rect x="114" y="2" width="10" height="10" fill="#D4AF37"/><rect x="128" y="2" width="10" height="10" fill="#1D4E89"/><rect x="142" y="2" width="10" height="10" fill="#D4AF37"/><rect x="156" y="2" width="10" height="10" fill="#7C1D2E"/><rect x="170" y="2" width="8" height="10" fill="#D4AF37"/></g></svg>',
    cssRules:
      '.dv-ornament[data-ornament="tesserae-border"] { top: 0; left: 0; right: 0; width: 100%; height: 14px; }\n.dv-ornament[data-ornament="tesserae-border"] svg { width: 100%; height: 14px; }',
  },
  {
    id: 'chiseled-pediment',
    name: 'Chiseled Stone Frieze',
    placement: 'hero-top-bar',
    description: 'Incised limestone/clay tablet rule with stylized triglyph and wedge impressions.',
    svgMarkup:
      '<svg viewBox="0 0 160 18" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg"><rect width="160" height="18" fill="#B59B78"/><path d="M0 16 H160 M16 2 V14 M22 2 V14 M28 2 V14 M64 2 V14 M70 2 V14 M76 2 V14 M112 2 V14 M118 2 V14 M124 2 V14" stroke="#4D3D2B" stroke-width="2"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="chiseled-pediment"] { top: 0; left: 0; right: 0; width: 100%; height: 14px; }\n.dv-ornament[data-ornament="chiseled-pediment"] svg { width: 100%; height: 14px; }',
  },
  {
    id: 'kufic-cartouche',
    name: 'Rub el Hizb Octagram',
    placement: 'hero-badge',
    description: 'Eight-pointed Islamic geometric star medallion in cobalt and gold leaf.',
    svgMarkup:
      '<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><rect x="14" y="14" width="36" height="36" fill="none" stroke="#1E40AF" stroke-width="2.5"/><rect x="14" y="14" width="36" height="36" fill="none" stroke="#C9A227" stroke-width="2.5" transform="rotate(45 32 32)"/><circle cx="32" cy="32" r="5" fill="#1E40AF"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="kufic-cartouche"] { top: 12px; right: 14px; width: 64px; height: 64px; }\n.dv-ornament[data-ornament="kufic-cartouche"] svg { width: 64px; height: 64px; }',
  },
  {
    id: 'chrome-litho-ribbon',
    name: 'Victorian Chromolitho Crest',
    placement: 'hero-top-bar',
    description:
      'Gilded Victorian filigree ribbon framing the top edge in burnt umber and antique brass.',
    svgMarkup:
      '<svg viewBox="0 0 180 18" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg"><rect width="180" height="18" fill="#2B1E16"/><path d="M4 9 H176 M16 4 Q24 9 16 14 M90 3 L96 9 L90 15 L84 9 Z M164 4 Q156 9 164 14" fill="none" stroke="#D4AF37" stroke-width="1.8"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="chrome-litho-ribbon"] { top: 0; left: 0; right: 0; width: 100%; height: 16px; }\n.dv-ornament[data-ornament="chrome-litho-ribbon"] svg { width: 100%; height: 16px; }',
  },
  {
    id: 'botanical-specimen-tag',
    name: 'Herbarium Specimen Tag',
    placement: 'hero-badge',
    description: 'Archival linen field label with punched eyelet and botanical catalog rules.',
    svgMarkup:
      '<svg viewBox="0 0 108 46" xmlns="http://www.w3.org/2000/svg"><path d="M2 12 L16 2 H106 V44 H16 L2 34 Z" fill="#F4EFE0" stroke="#5A634C" stroke-width="1.5"/><circle cx="14" cy="23" r="4" fill="#F4EFE0" stroke="#5A634C" stroke-width="1.5"/><path d="M28 14 H94 M28 23 H84 M28 32 H70" stroke="#3F4F3C" stroke-width="1.5"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="botanical-specimen-tag"] { top: 12px; right: 14px; width: 108px; height: 46px; }\n.dv-ornament[data-ornament="botanical-specimen-tag"] svg { width: 108px; height: 46px; }',
  },
  {
    id: 'manila-classified-tab',
    name: 'Manila Dossier Index Tab',
    placement: 'hero-top-bar',
    description:
      'Die-cut kraft folder index tab with typewriter filing slot along the upper margin.',
    svgMarkup:
      '<svg viewBox="0 0 130 22" xmlns="http://www.w3.org/2000/svg"><path d="M2 22 L12 2 H118 L128 22 Z" fill="#E6D2A7" stroke="#8C734B" stroke-width="1.5"/><rect x="24" y="9" width="82" height="5" fill="#4A3B23" opacity="0.7"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="manila-classified-tab"] { top: 0; left: 20px; width: 130px; height: 22px; }\n.dv-ornament[data-ornament="manila-classified-tab"] svg { width: 130px; height: 22px; }',
  },
  {
    id: 'stencil-batch-mark',
    name: 'Drafting Titleblock Stamp',
    placement: 'hero-badge',
    description:
      'Orthogonal technical drawing revision grid stamped cleanly in the upper-right sheet corner.',
    svgMarkup:
      '<svg viewBox="0 0 116 44" xmlns="http://www.w3.org/2000/svg"><rect x="1" y="1" width="114" height="42" fill="none" stroke="#DCEEFF" stroke-width="1.5"/><path d="M1 21 H115 M68 1 V43" stroke="#DCEEFF" stroke-width="1"/><path d="M10 11 H56 M10 32 H48 M78 11 H104 M78 32 H104" stroke="#DCEEFF" stroke-width="1.5"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="stencil-batch-mark"] { top: 12px; right: 14px; width: 116px; height: 44px; opacity: 0.85; }\n.dv-ornament[data-ornament="stencil-batch-mark"] svg { width: 116px; height: 44px; }',
  },
  {
    id: 'chalk-eraser-ledge',
    name: 'Chalkboard Chalk Stick',
    placement: 'hero-badge',
    description: 'Dusty white calcium-carbonate chalk stick resting cleanly on a slate tray.',
    svgMarkup:
      '<svg viewBox="0 0 96 24" xmlns="http://www.w3.org/2000/svg"><rect x="12" y="5" width="52" height="10" rx="2" fill="#F1F5EB" transform="rotate(-4 38 10)"/><rect x="68" y="6" width="18" height="9" rx="2" fill="#EAB308"/><path d="M4 20 H92" stroke="#9CA894" stroke-width="2"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="chalk-eraser-ledge"] { top: 14px; right: 16px; width: 96px; height: 24px; }\n.dv-ornament[data-ornament="chalk-eraser-ledge"] svg { width: 96px; height: 24px; }',
  },
  {
    id: 'library-catalog-stamp',
    name: 'Ex-Libris Catalog Stamp',
    placement: 'hero-badge',
    description:
      'Ruled library checkout slip with embossed Dewey classification grid and stamped return date.',
    svgMarkup:
      '<svg viewBox="0 0 96 52" xmlns="http://www.w3.org/2000/svg"><rect x="1" y="1" width="94" height="50" rx="2" fill="#F5ECD8" stroke="#6E4F33" stroke-width="1.5"/><path d="M1 16 H95 M1 32 H95 M48 16 V51" stroke="#A68B6B" stroke-width="1"/><path d="M10 9 H62 M10 24 H38 M56 41 H84" stroke="#6E4F33" stroke-width="1.8"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="library-catalog-stamp"] { top: 12px; right: 14px; width: 96px; height: 52px; }\n.dv-ornament[data-ornament="library-catalog-stamp"] svg { width: 96px; height: 52px; }',
  },
  {
    id: 'cartouche-scarab',
    name: 'Royal Pharaonic Cartouche',
    placement: 'hero-badge',
    description: 'Gilded oval cartouche enclosing solar disc and stepped temple glyphs.',
    svgMarkup:
      '<svg viewBox="0 0 88 38" xmlns="http://www.w3.org/2000/svg"><rect x="4" y="4" width="76" height="30" rx="15" fill="#1D4E89" stroke="#D4AF37" stroke-width="3"/><path d="M80 4 V34" stroke="#D4AF37" stroke-width="3"/><circle cx="24" cy="19" r="6" fill="#D4AF37"/><path d="M38 13 H66 M38 19 H58 M38 25 H66" stroke="#F4E3B2" stroke-width="2"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="cartouche-scarab"] { top: 12px; right: 14px; width: 88px; height: 38px; }\n.dv-ornament[data-ornament="cartouche-scarab"] svg { width: 88px; height: 38px; }',
  },
  {
    id: 'stained-rose-window',
    name: 'Gothic Rose Medallion',
    placement: 'hero-badge',
    description: 'Lead-camed stained-glass quatrefoil rosette glowing in cobalt, ruby, and amber.',
    svgMarkup:
      '<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><circle cx="32" cy="32" r="29" fill="#0F172A" stroke="#475569" stroke-width="2"/><circle cx="32" cy="18" r="8" fill="#DC2626"/><circle cx="32" cy="46" r="8" fill="#2563EB"/><circle cx="18" cy="32" r="8" fill="#EAB308"/><circle cx="46" cy="32" r="8" fill="#16A34A"/><circle cx="32" cy="32" r="7" fill="#FDE047" stroke="#0F172A" stroke-width="2"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="stained-rose-window"] { top: 12px; right: 14px; width: 64px; height: 64px; }\n.dv-ornament[data-ornament="stained-rose-window"] svg { width: 64px; height: 64px; }',
  },
  {
    id: 'tarot-arcana-frame',
    name: 'Arcana Moon & Star',
    placement: 'hero-badge',
    description: 'Gilded woodcut crescent moon and eight-pointed star seal framed in obsidian ink.',
    svgMarkup:
      '<svg viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"><rect x="2" y="2" width="56" height="56" rx="4" fill="#17121E" stroke="#D4AF37" stroke-width="2"/><path d="M36 16 A14 14 0 1 0 36 44 A11 11 0 1 1 36 16 Z" fill="#D4AF37"/><path d="M40 22 V34 M34 28 H46" stroke="#FDE68A" stroke-width="2"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="tarot-arcana-frame"] { top: 12px; right: 14px; width: 60px; height: 60px; }\n.dv-ornament[data-ornament="tarot-arcana-frame"] svg { width: 60px; height: 60px; }',
  },
];
