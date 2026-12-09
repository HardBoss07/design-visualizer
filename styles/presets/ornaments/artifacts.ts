import type { PresetOrnament } from '@/types/theme';

export const ARTIFACT_ORNAMENTS: readonly PresetOrnament[] = [
  {
    id: 'torn-receipt',
    name: 'Torn Thermal Receipt Edge',
    placement: 'hero-top-bar',
    description:
      'A thermal receipt tear strip with a dashed perforation line and serrated edge, like a point-of-sale printout.',
    svgMarkup:
      '<svg viewBox="0 0 240 14" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg"><rect width="240" height="14" fill="#F6F1E6"/><path d="M0 8 H240" stroke="#A79F8F" stroke-width="1" stroke-dasharray="4 3"/><path d="M0 14 L6 10 L12 14 L18 10 L24 14 L30 10 L36 14 L42 10 L48 14 L54 10 L60 14 L66 10 L72 14 L78 10 L84 14 L90 10 L96 14 L102 10 L108 14 L114 10 L120 14 L126 10 L132 14 L138 10 L144 14 L150 10 L156 14 L162 10 L168 14 L174 10 L180 14 L186 10 L192 14 L198 10 L204 14 L210 10 L216 14 L222 10 L228 14 L234 10 L240 14 V14 H0 Z" fill="#E8E1D2" stroke="#B9B1A0" stroke-width="0.8"/></svg>',
    cssRules:
      '.dv-hero, .ds-surface { border-bottom: 2px dashed var(--ds-border-color); }\n.dv-ornament[data-ornament="torn-receipt"] { top: auto; bottom: -1px; left: 0; right: 0; width: 100%; height: 14px; }\n.dv-ornament[data-ornament="torn-receipt"] svg { width: 100%; height: 14px; display: block; }',
  },
  {
    id: 'tilted-stamp',
    name: 'Tilted Rubber Stamp',
    placement: 'hero-badge',
    description:
      'A tilted crimson rubber stamp with double border and cancellation cross, slightly off-axis like a declassified ink stamp.',
    svgMarkup:
      '<svg viewBox="0 0 150 66" xmlns="http://www.w3.org/2000/svg"><defs><filter id="dv-ornament-stamp-ink" x="-5%" y="-10%" width="110%" height="130%"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="1" seed="3" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="1.2" xChannelSelector="R" yChannelSelector="G"/></filter></defs><g filter="url(#dv-ornament-stamp-ink)" transform="rotate(-2 75 33)" fill="none" stroke="#B23A2E" opacity="0.86"><rect x="5" y="7" width="140" height="52" rx="4" stroke-width="3"/><rect x="11" y="13" width="128" height="40" rx="2" stroke-width="1.5"/><path d="M24 27 H84 M24 36 H112 M24 45 H72" stroke-width="2.2"/><path d="M104 24 L128 44 M128 24 L104 44" stroke-width="4"/></g></svg>',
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
      'A Byzantine mosaic border of gold, lapis and porphyry tesserae with slight hand-laid jitter.',
    svgMarkup:
      '<svg viewBox="0 0 240 12" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg"><rect width="240" height="12" fill="#8B5E2A"/><g><rect x="2" y="2" width="8" height="8" fill="#D4AF37" transform="rotate(-1 6 6)"/><rect x="12" y="2" width="8" height="8" fill="#1F4E9C" transform="rotate(1 16 6)"/><rect x="22" y="2" width="8" height="8" fill="#D4AF37" transform="rotate(-2 26 6)"/><rect x="32" y="2" width="8" height="8" fill="#7A2E2E" transform="rotate(1 36 6)"/><rect x="42" y="2" width="8" height="8" fill="#D4AF37" transform="rotate(-1 46 6)"/><rect x="52" y="2" width="8" height="8" fill="#1F4E9C" transform="rotate(2 56 6)"/><rect x="62" y="2" width="8" height="8" fill="#D4AF37" transform="rotate(-1 66 6)"/><rect x="72" y="2" width="8" height="8" fill="#7A2E2E" transform="rotate(1 76 6)"/><rect x="82" y="2" width="8" height="8" fill="#D4AF37" transform="rotate(-2 86 6)"/><rect x="92" y="2" width="8" height="8" fill="#1F4E9C" transform="rotate(1 96 6)"/><rect x="102" y="2" width="8" height="8" fill="#D4AF37" transform="rotate(-1 106 6)"/><rect x="112" y="2" width="8" height="8" fill="#7A2E2E" transform="rotate(2 116 6)"/><rect x="122" y="2" width="8" height="8" fill="#D4AF37" transform="rotate(-1 126 6)"/><rect x="132" y="2" width="8" height="8" fill="#1F4E9C" transform="rotate(1 136 6)"/><rect x="142" y="2" width="8" height="8" fill="#D4AF37" transform="rotate(-2 146 6)"/><rect x="152" y="2" width="8" height="8" fill="#7A2E2E" transform="rotate(1 156 6)"/><rect x="162" y="2" width="8" height="8" fill="#D4AF37" transform="rotate(-1 166 6)"/><rect x="172" y="2" width="8" height="8" fill="#1F4E9C" transform="rotate(2 176 6)"/><rect x="182" y="2" width="8" height="8" fill="#D4AF37" transform="rotate(-1 186 6)"/><rect x="192" y="2" width="8" height="8" fill="#7A2E2E" transform="rotate(1 196 6)"/><rect x="202" y="2" width="8" height="8" fill="#D4AF37" transform="rotate(-2 206 6)"/><rect x="212" y="2" width="8" height="8" fill="#1F4E9C" transform="rotate(1 216 6)"/><rect x="222" y="2" width="8" height="8" fill="#D4AF37" transform="rotate(-1 226 6)"/></g></svg>',
    cssRules:
      '.dv-ornament[data-ornament="tesserae-border"] { top: 0; left: 0; right: 0; width: 100%; height: 12px; }\n.dv-ornament[data-ornament="tesserae-border"] svg { width: 100%; height: 12px; display: block; }',
  },
  {
    id: 'chiseled-pediment',
    name: 'Chiseled Stone Frieze',
    placement: 'hero-top-bar',
    description:
      'A limestone frieze with incised wedge marks and sunlit lower bevels for carved depth.',
    svgMarkup:
      '<svg viewBox="0 0 240 16" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="dv-ornament-stone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#D8CDB8"/><stop offset="1" stop-color="#B8AA93"/></linearGradient></defs><rect width="240" height="16" fill="url(#dv-ornament-stone)"/><g fill="#8F826D"><path d="M14 4 L22 4 L18 11 Z"/><path d="M44 4 L52 4 L48 11 Z"/><path d="M74 4 L82 4 L78 11 Z"/><path d="M104 4 L112 4 L108 11 Z"/><path d="M134 4 L142 4 L138 11 Z"/><path d="M164 4 L172 4 L168 11 Z"/><path d="M194 4 L202 4 L198 11 Z"/><path d="M224 4 L232 4 L228 11 Z"/></g><g fill="#EFE7D8" opacity="0.7"><path d="M14 11 L22 11 L18 12.2 Z"/><path d="M44 11 L52 11 L48 12.2 Z"/><path d="M74 11 L82 11 L78 12.2 Z"/><path d="M104 11 L112 11 L108 12.2 Z"/><path d="M134 11 L142 11 L138 12.2 Z"/><path d="M164 11 L172 11 L168 12.2 Z"/><path d="M194 11 L202 11 L198 12.2 Z"/><path d="M224 11 L232 11 L228 12.2 Z"/></g></svg>',
    cssRules:
      '.dv-ornament[data-ornament="chiseled-pediment"] { top: 0; left: 0; right: 0; width: 100%; height: 16px; }\n.dv-ornament[data-ornament="chiseled-pediment"] svg { width: 100%; height: 16px; display: block; }',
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
      'A Victorian chromolithographic ribbon crest with burgundy field, gold filigree scrolls and register highlights.',
    svgMarkup:
      '<svg viewBox="0 0 240 20" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg"><rect width="240" height="20" fill="#6D1F2A"/><path d="M0 10 C30 2 60 18 90 10 C120 2 150 18 180 10 C210 2 230 14 240 10" fill="none" stroke="#D4AF37" stroke-width="1.5"/><path d="M0 14 C30 6 60 22 90 14 C120 6 150 22 180 14 C210 6 230 18 240 14" fill="none" stroke="#F3D77A" stroke-width="0.8" opacity="0.8"/><g fill="none" stroke="#D4AF37" stroke-width="1"><path d="M20 6 C24 2 30 2 34 6 C30 10 24 10 20 6 Z"/><path d="M206 6 C210 2 216 2 220 6 C216 10 210 10 206 6 Z"/></g><path d="M112 10 L120 2 L128 10 L120 18 Z" fill="#D4AF37" stroke="#F8E7A1" stroke-width="1"/><path d="M116 10 L120 6 L124 10 L120 14 Z" fill="#6D1F2A"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="chrome-litho-ribbon"] { top: 0; left: 0; right: 0; width: 100%; height: 20px; }\n.dv-ornament[data-ornament="chrome-litho-ribbon"] svg { width: 100%; height: 20px; display: block; }',
  },
  {
    id: 'botanical-specimen-tag',
    name: 'Herbarium Specimen Tag',
    placement: 'hero-badge',
    description:
      'A herbarium specimen tag with clipped corner, eyelet, linen tie thread and a veined pressed leaf.',
    svgMarkup:
      '<svg viewBox="0 0 96 120" xmlns="http://www.w3.org/2000/svg"><path d="M10 10 H70 L86 26 V110 H10 Z" fill="#F7F1E3" stroke="#7A6A52" stroke-width="1.5"/><circle cx="20" cy="20" r="4" fill="none" stroke="#7A6A52" stroke-width="1.2"/><circle cx="20" cy="20" r="1.5" fill="#D8D0C0"/><path d="M20 16 C14 8 8 6 2 8" fill="none" stroke="#A89B86" stroke-width="1"/><path d="M48 44 C34 50 28 66 34 86 C46 80 58 64 56 48 C54 40 50 42 48 44 Z" fill="#7FA36B" stroke="#5E7D4F" stroke-width="1"/><path d="M38 80 C44 68 48 58 52 46 M40 66 L48 62 M44 74 L50 70" fill="none" stroke="#EAF2E3" stroke-width="0.8"/><g stroke="#A89B86" stroke-width="1"><path d="M18 96 H60 M18 104 H52"/></g></svg>',
    cssRules:
      '.dv-ornament[data-ornament="botanical-specimen-tag"] { top: 10px; right: 10px; width: 72px; height: 90px; }\n.dv-ornament[data-ornament="botanical-specimen-tag"] svg { width: 72px; height: 90px; }',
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
    description: 'Dusty white chalk stick and felt eraser on a slate tray, with faint chalk smudges and grain.',
    svgMarkup:
      '<svg viewBox="0 0 96 28" xmlns="http://www.w3.org/2000/svg"><rect x="2" y="20" width="92" height="5" rx="1" fill="#6B7280" stroke="#374151" stroke-width="1"/><g fill="#FFFFFF" opacity="0.35"><ellipse cx="28" cy="17" rx="16" ry="2.2"/><ellipse cx="52" cy="15" rx="10" ry="1.6"/></g><rect x="10" y="10" width="46" height="9" rx="2" fill="#F8FAFC" stroke="#94A3B8" stroke-width="1.2"/><g fill="#CBD5E1" opacity="0.7"><circle cx="16" cy="13" r="0.5"/><circle cx="28" cy="16" r="0.4"/><circle cx="42" cy="13" r="0.5"/><circle cx="50" cy="15" r="0.4"/></g><rect x="64" y="8" width="22" height="12" rx="1.5" fill="#334155"/><rect x="64" y="15" width="22" height="5" rx="1" fill="#D97706"/><path d="M66 10 H84" stroke="#475569" stroke-width="0.8"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="chalk-eraser-ledge"] { top: 14px; right: 16px; width: 96px; height: 28px; }\n.dv-ornament[data-ornament="chalk-eraser-ledge"] svg { width: 96px; height: 28px; }',
  },
  {
    id: 'library-catalog-stamp',
    name: 'Ex-Libris Catalog Stamp',
    placement: 'hero-badge',
    description:
      'A dark-academia library checkout card with Dewey decimal, due-date column and red OCT 24 stamp on aged paper.',
    svgMarkup:
      '<svg viewBox="0 0 120 84" xmlns="http://www.w3.org/2000/svg"><defs><filter id="dv-ornament-library-age" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="1" seed="4" result="n"/><feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.06 0" result="a"/><feBlend in="SourceGraphic" in2="a" mode="multiply"/></filter></defs><g filter="url(#dv-ornament-library-age)"><rect x="2" y="2" width="116" height="80" rx="2" fill="#F5ECD8" stroke="#5A4632" stroke-width="1.5"/><path d="M12 20 H108 M12 34 H108 M12 48 H108 M12 62 H108 M70 20 V76" stroke="#C9BDA6" stroke-width="1"/><g fill="#5A4632" font-family="ui-serif, Georgia, serif" font-size="7"><text x="12" y="14">AUTHOR / TITLE</text><text x="72" y="14">DUE</text><text x="12" y="30">823.912</text><text x="12" y="44">EX-LIBRIS</text></g><g transform="rotate(-12 88 52)" fill="none" stroke="#B23A2E" stroke-width="1.5"><rect x="68" y="42" width="40" height="20" rx="2"/><text x="88" y="56" font-family="ui-sans-serif, Arial, sans-serif" font-size="9" font-weight="700" fill="#B23A2E" stroke="none" text-anchor="middle">OCT 24</text></g></g></svg>',
    cssRules:
      '.dv-ornament[data-ornament="library-catalog-stamp"] { top: 10px; right: 10px; width: 120px; height: 84px; }\n.dv-ornament[data-ornament="library-catalog-stamp"] svg { width: 120px; height: 84px; }',
  },
  {
    id: 'cartouche-scarab',
    name: 'Royal Pharaonic Cartouche',
    placement: 'hero-badge',
    description:
      'A royal cartouche with rope border, shen base and stylized Egyptian hieroglyph silhouettes (ankh, scarab, eye).',
    svgMarkup:
      '<svg viewBox="0 0 72 120" xmlns="http://www.w3.org/2000/svg"><rect x="6" y="10" width="60" height="96" rx="30" fill="#F3E7C3" stroke="#C9A227" stroke-width="3"/><rect x="12" y="16" width="48" height="84" rx="24" fill="none" stroke="#1F4E9C" stroke-width="1.5"/><path d="M28 106 H44 V116 H28 Z" fill="#C9A227" stroke="#8A6A12" stroke-width="1"/><g fill="#1F4E9C"><ellipse cx="36" cy="36" rx="8" ry="6"/><circle cx="36" cy="30" r="3"/><path d="M24 36 H18 M48 36 H54 M30 31 L26 27 M42 31 L46 27 M30 41 L26 45 M42 41 L46 45" stroke="#1F4E9C" stroke-width="1.2"/><path d="M24 58 H48 L44 64 H28 Z"/><circle cx="36" cy="72" r="5" fill="none" stroke="#1F4E9C" stroke-width="1.5"/><circle cx="38" cy="72" r="2"/><path d="M36 82 V96 M30 88 H42" stroke="#1F4E9C" stroke-width="2" fill="none"/></g></svg>',
    cssRules:
      '.dv-ornament[data-ornament="cartouche-scarab"] { top: 10px; right: 10px; width: 54px; height: 90px; }\n.dv-ornament[data-ornament="cartouche-scarab"] svg { width: 54px; height: 90px; }',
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
