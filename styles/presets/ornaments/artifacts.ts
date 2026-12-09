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
      '<svg viewBox="0 0 24 200" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg"><path d="M4 0 V56 L12 64 V136 L4 144 V200" fill="none" stroke="#E4572E" stroke-width="3.2" stroke-linejoin="round"/><path d="M12 0 V48 L20 56 V144 L12 152 V200" fill="none" stroke="#2A9D8F" stroke-width="3.2" stroke-linejoin="round"/><path d="M20 0 V40 L12 48 V152 L20 160 V200" fill="none" stroke="#264653" stroke-width="3.2" stroke-linejoin="round"/><g fill="#FFFFFF" stroke="#111111" stroke-width="1.3"><circle cx="12" cy="72" r="2.8"/><circle cx="20" cy="100" r="2.8"/><circle cx="12" cy="128" r="2.8"/></g></svg>',
    cssRules:
      '.dv-ornament[data-ornament="subway-tracks"] { left: 16px; top: 0; bottom: 0; width: 24px; }\n.dv-ornament[data-ornament="subway-tracks"] svg { width: 24px; height: 100%; }',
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
      '<svg viewBox="0 0 180 14" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg"><rect width="180" height="14" fill="#2A1C12"/><path d="M0 1 H180 M0 13 H180" stroke="#D4AF37" stroke-width="0.9"/><g><rect x="3" y="3" width="8" height="8" fill="#D4AF37"/><rect x="15" y="3" width="8" height="8" fill="#1D4E89"/><rect x="27" y="3" width="8" height="8" fill="#D4AF37"/><rect x="39" y="3" width="8" height="8" fill="#7C1D2E"/><rect x="51" y="3" width="8" height="8" fill="#D4AF37"/><rect x="63" y="3" width="8" height="8" fill="#1D4E89"/><rect x="75" y="3" width="8" height="8" fill="#D4AF37"/><path d="M90 2 L95 7 L90 12 L85 7 Z" fill="#FDE68A"/><rect x="97" y="3" width="8" height="8" fill="#D4AF37"/><rect x="109" y="3" width="8" height="8" fill="#7C1D2E"/><rect x="121" y="3" width="8" height="8" fill="#D4AF37"/><rect x="133" y="3" width="8" height="8" fill="#1D4E89"/><rect x="145" y="3" width="8" height="8" fill="#D4AF37"/><rect x="157" y="3" width="8" height="8" fill="#7C1D2E"/><rect x="169" y="3" width="8" height="8" fill="#D4AF37"/></g></svg>',
    cssRules:
      '.dv-ornament[data-ornament="tesserae-border"] { top: 0; left: 0; right: 0; width: 100%; height: 14px; }\n.dv-ornament[data-ornament="tesserae-border"] svg { width: 100%; height: 14px; }',
  },
  {
    id: 'chiseled-pediment',
    name: 'Chiseled Stone Frieze',
    placement: 'hero-top-bar',
    description: 'Incised limestone/clay tablet rule with stylized triglyph and wedge impressions.',
    svgMarkup:
      '<svg viewBox="0 0 160 14" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg"><rect width="160" height="14" fill="#B59B78"/><path d="M0 1 H160 M0 13 H160" stroke="#5C4934" stroke-width="1.2"/><g fill="#4D3D2B"><path d="M14 3 L18 7 L14 11 Z"/><path d="M22 3 L26 7 L22 11 Z"/><path d="M30 4 H42 L36 8 Z"/><path d="M62 3 L66 7 L62 11 Z"/><path d="M70 4 H82 L76 8 Z"/><path d="M86 3 L90 7 L86 11 Z"/><path d="M114 3 L118 7 L114 11 Z"/><path d="M122 3 L126 7 L122 11 Z"/><path d="M130 4 H142 L136 8 Z"/></g></svg>',
    cssRules:
      '.dv-ornament[data-ornament="chiseled-pediment"] { top: 0; left: 0; right: 0; width: 100%; height: 14px; }\n.dv-ornament[data-ornament="chiseled-pediment"] svg { width: 100%; height: 14px; }',
  },
  {
    id: 'kufic-cartouche',
    name: 'Rub el Hizb Octagram',
    placement: 'hero-badge',
    description: 'Eight-pointed Islamic geometric star medallion in cobalt and gold leaf.',
    svgMarkup:
      '<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><rect x="12" y="12" width="40" height="40" fill="none" stroke="#1E40AF" stroke-width="2.5"/><rect x="12" y="12" width="40" height="40" fill="none" stroke="#C9A227" stroke-width="2.5" transform="rotate(45 32 32)"/><rect x="21" y="21" width="22" height="22" fill="none" stroke="#0F766E" stroke-width="1.5"/><rect x="21" y="21" width="22" height="22" fill="none" stroke="#0F766E" stroke-width="1.5" transform="rotate(45 32 32)"/><circle cx="32" cy="32" r="4" fill="#C9A227"/></svg>',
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
      '<svg viewBox="0 0 180 16" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg"><rect width="180" height="16" fill="#3B141C"/><path d="M0 2 H180 M0 14 H180" stroke="#D4AF37" stroke-width="1.4"/><g fill="none" stroke="#F3D678" stroke-width="1.2"><path d="M10 8 Q22 2 34 8 Q46 14 58 8 Q70 2 82 8"/><path d="M98 8 Q110 2 122 8 Q134 14 146 8 Q158 2 170 8"/></g><path d="M90 2 L96 8 L90 14 L84 8 Z" fill="#D4AF37"/><circle cx="90" cy="8" r="2" fill="#3B141C"/><circle cx="34" cy="8" r="2" fill="#D4AF37"/><circle cx="146" cy="8" r="2" fill="#D4AF37"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="chrome-litho-ribbon"] { top: 0; left: 0; right: 0; width: 100%; height: 16px; }\n.dv-ornament[data-ornament="chrome-litho-ribbon"] svg { width: 100%; height: 16px; }',
  },
  {
    id: 'botanical-specimen-tag',
    name: 'Herbarium Specimen Tag',
    placement: 'hero-badge',
    description: 'Archival linen field label with punched eyelet and botanical catalog rules.',
    svgMarkup:
      '<svg viewBox="0 0 108 46" xmlns="http://www.w3.org/2000/svg"><path d="M2 12 L16 2 H106 V44 H16 L2 34 Z" fill="#F4EFE0" stroke="#5A634C" stroke-width="1.5"/><circle cx="14" cy="23" r="4" fill="#F4EFE0" stroke="#5A634C" stroke-width="1.5"/><path d="M30 35 Q36 16 52 10 Q46 28 30 35 Z" fill="#4D6B45"/><path d="M30 35 L52 10" stroke="#F4EFE0" stroke-width="1"/><path d="M58 14 H96 M58 23 H90 M58 32 H80" stroke="#3F4F3C" stroke-width="1.4"/></svg>',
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
    name: 'Blueprint Detail Callout',
    placement: 'hero-badge',
    description:
      'A blueprint sheet detail: stepped section line, hatched web, dimension arrows, a circled detail bubble and a title-block tick strip, drawn in cyan and white.',
    svgMarkup:
      '<svg viewBox="0 0 128 76" xmlns="http://www.w3.org/2000/svg"><rect x="1" y="1" width="126" height="74" fill="#0E4A7A" stroke="#7CC4FA" stroke-width="1.2"/><path d="M18 52 H34 V40 H52 V28 H70 V40 H88 V52 H110" fill="none" stroke="#FFFFFF" stroke-width="1.6"/><path d="M18 52 H110" stroke="#FFFFFF" stroke-width="1.2"/><g stroke="#7CC4FA" stroke-width="0.9" opacity="0.8"><path d="M34 52 L26 44 M44 52 L36 44 M54 52 L46 44 M64 52 L56 44 M74 52 L66 44 M84 52 L76 44 M94 52 L86 44 M104 52 L96 44"/></g><g stroke="#7CC4FA" stroke-width="1"><path d="M18 62 H110"/><path d="M18 59 V65 M110 59 V65"/><path d="M18 62 L24 60 M18 62 L24 64 M110 62 L104 60 M110 62 L104 64"/></g><circle cx="104" cy="18" r="10" fill="none" stroke="#FFFFFF" stroke-width="1.2" stroke-dasharray="3 3"/><path d="M70 28 L94 18" stroke="#FFFFFF" stroke-width="1"/><g fill="#FFFFFF"><rect x="8" y="68" width="2" height="5"/><rect x="12" y="68" width="1" height="5"/><rect x="15" y="68" width="3" height="5"/><rect x="20" y="68" width="1" height="5"/><rect x="23" y="68" width="2" height="5"/><rect x="27" y="68" width="1" height="5"/><rect x="30" y="68" width="3" height="5"/></g></svg>',
    cssRules:
      '.dv-ornament[data-ornament="stencil-batch-mark"] { top: 12px; right: 14px; width: 128px; height: 76px; opacity: 0.85; }\n.dv-ornament[data-ornament="stencil-batch-mark"] svg { width: 128px; height: 76px; }',
  },
  {
    id: 'chalk-eraser-ledge',
    name: 'Chalkboard Chalk Stick',
    placement: 'hero-badge',
    description: 'Dusty white calcium-carbonate chalk stick resting cleanly on a slate tray.',
    svgMarkup:
      '<svg viewBox="0 0 96 24" xmlns="http://www.w3.org/2000/svg"><rect x="2" y="18" width="92" height="4" rx="1" fill="#6B7280" stroke="#374151" stroke-width="1"/><rect x="10" y="10" width="46" height="8" rx="2" fill="#F8FAFC" stroke="#94A3B8" stroke-width="1.2"/><rect x="64" y="8" width="22" height="10" rx="1.5" fill="#334155"/><rect x="64" y="14" width="22" height="4" rx="1" fill="#D97706"/></svg>',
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
      '<svg viewBox="0 0 96 52" xmlns="http://www.w3.org/2000/svg"><rect x="1" y="1" width="94" height="50" rx="2" fill="#F5ECD8" stroke="#6E4F33" stroke-width="1.5"/><path d="M1 16 H95 M1 32 H95 M48 16 V51" stroke="#A68B6B" stroke-width="1"/><text x="8" y="12" font-family="ui-monospace, monospace" font-size="8" font-weight="700" fill="#4A3522">823.912</text><text x="8" y="27" font-family="ui-monospace, monospace" font-size="7" fill="#6E4F33">DUE</text><text x="54" y="44" font-family="ui-monospace, monospace" font-size="7.5" font-weight="700" fill="#B23A2E">OCT 24</text></svg>',
    cssRules:
      '.dv-ornament[data-ornament="library-catalog-stamp"] { top: 12px; right: 14px; width: 96px; height: 52px; }\n.dv-ornament[data-ornament="library-catalog-stamp"] svg { width: 96px; height: 52px; }',
  },
  {
    id: 'cartouche-scarab',
    name: 'Royal Pharaonic Cartouche',
    placement: 'hero-badge',
    description: 'Gilded oval cartouche enclosing solar disc and stepped temple glyphs.',
    svgMarkup:
      '<svg viewBox="0 0 88 38" xmlns="http://www.w3.org/2000/svg"><rect x="3" y="3" width="78" height="32" rx="16" fill="#183A66" stroke="#D4AF37" stroke-width="3"/><rect x="7" y="7" width="70" height="24" rx="12" fill="none" stroke="#F4E3B2" stroke-width="0.9"/><path d="M81 3 V35" stroke="#D4AF37" stroke-width="3.5"/><circle cx="21" cy="19" r="5" fill="#D4AF37"/><path d="M35 12 H43 M39 12 V26 M35 26 H43" stroke="#F4E3B2" stroke-width="1.8"/><path d="M51 25 L55 13 L59 25 M52.5 21 H57.5" fill="none" stroke="#D4AF37" stroke-width="1.6"/><path d="M65 13 V25 M65 19 H71 M71 13 V25" stroke="#F4E3B2" stroke-width="1.6"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="cartouche-scarab"] { top: 12px; right: 14px; width: 88px; height: 38px; }\n.dv-ornament[data-ornament="cartouche-scarab"] svg { width: 88px; height: 38px; }',
  },
  {
    id: 'stained-rose-window',
    name: 'Gothic Rose Medallion',
    placement: 'hero-badge',
    description: 'Lead-camed stained-glass quatrefoil rosette glowing in cobalt, ruby, and amber.',
    svgMarkup:
      '<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><circle cx="32" cy="32" r="29" fill="#0F172A" stroke="#475569" stroke-width="2"/><g stroke="#0F172A" stroke-width="1.6"><path d="M32 32 L26 10 Q32 4 38 10 Z" fill="#DC2626"/><path d="M32 32 L43 13 Q51 13 51 21 Z" fill="#F59E0B"/><path d="M32 32 L54 26 Q60 32 54 38 Z" fill="#2563EB"/><path d="M32 32 L51 43 Q51 51 43 51 Z" fill="#16A34A"/><path d="M32 32 L38 54 Q32 60 26 54 Z" fill="#DC2626"/><path d="M32 32 L21 51 Q13 51 13 43 Z" fill="#F59E0B"/><path d="M32 32 L10 38 Q4 32 10 26 Z" fill="#2563EB"/><path d="M32 32 L13 21 Q13 13 21 13 Z" fill="#16A34A"/></g><circle cx="32" cy="32" r="14" fill="none" stroke="#94A3B8" stroke-width="1.4"/><circle cx="32" cy="32" r="6" fill="#FDE047" stroke="#0F172A" stroke-width="1.8"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="stained-rose-window"] { top: 12px; right: 14px; width: 64px; height: 64px; }\n.dv-ornament[data-ornament="stained-rose-window"] svg { width: 64px; height: 64px; }',
  },
  {
    id: 'tarot-arcana-frame',
    name: 'Arcana Moon & Star',
    placement: 'hero-badge',
    description: 'Gilded woodcut crescent moon and eight-pointed star seal framed in obsidian ink.',
    svgMarkup:
      '<svg viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"><rect x="2" y="2" width="56" height="56" rx="4" fill="#17121E" stroke="#D4AF37" stroke-width="2"/><rect x="6" y="6" width="48" height="48" rx="2" fill="none" stroke="#D4AF37" stroke-width="0.8" stroke-dasharray="2 2"/><path d="M33 14 A15 15 0 1 0 33 44 A11.5 11.5 0 1 1 33 14 Z" fill="#D4AF37"/><path d="M39 18 L40.8 25.2 L48 27 L40.8 28.8 L39 36 L37.2 28.8 L30 27 L37.2 25.2 Z" fill="#FDE68A"/><circle cx="43" cy="41" r="1.4" fill="#D4AF37"/><circle cx="15" cy="15" r="1.4" fill="#D4AF37"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="tarot-arcana-frame"] { top: 12px; right: 14px; width: 60px; height: 60px; }\n.dv-ornament[data-ornament="tarot-arcana-frame"] svg { width: 60px; height: 60px; }',
  },
];
