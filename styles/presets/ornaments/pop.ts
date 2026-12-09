import type { PresetOrnament } from '@/types/theme';

export const POP_ORNAMENTS: readonly PresetOrnament[] = [
  {
    id: 'deco-sunburst',
    name: 'Art Deco Sunburst',
    placement: 'hero-badge',
    description: 'Stepped ziggurat sunburst with double-line chevrons and arched marquee, 1925 Art Deco geometry.',
    svgMarkup:
      '<svg viewBox="0 0 100 80" xmlns="http://www.w3.org/2000/svg"><g stroke="#D4A24C" stroke-width="1.5" fill="none"><path d="M50 38 L10 72 M50 38 L22 72 M50 38 L36 72 M50 38 L64 72 M50 38 L78 72 M50 38 L90 72 M50 38 L50 72"/><path d="M18 68 L30 56 L40 62 L50 50 L60 62 L70 56 L82 68"/></g><path d="M50 56 L35 72 H65 Z" fill="#F2D88A" stroke="#D4A24C" stroke-width="1.5"/><path d="M50 62 L41 72 H59 Z" fill="#D4A24C"/><path d="M20 74 H80 M16 78 H84" stroke="#D4A24C" stroke-width="1.5"/><circle cx="50" cy="40" r="3" fill="#F2D88A"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="deco-sunburst"] { bottom: -6px; left: 50%; margin-left: -100px; width: 200px; height: 100px; opacity: 0.6; }\n.dv-ornament[data-ornament="deco-sunburst"] svg { width: 200px; height: 100px; }',
  },
  {
    id: 'nouveau-arch',
    name: 'Art Nouveau Arch',
    placement: 'hero-edges',
    description:
      'A whiplash vine curls into a pointed Mucha arch. The linework is asymmetric and botanical, outlining the stage rather than sitting inside it.',
    svgMarkup:
      '<svg viewBox="0 0 160 320" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg"><path d="M20 310 V140 Q20 40 110 20 Q70 90 80 150 Q90 230 34 280" fill="none" stroke="#6B7F4E" stroke-width="3"/><path d="M80 150 Q120 170 130 220 Q110 200 80 188" fill="none" stroke="#A9844A" stroke-width="2"/><circle cx="110" cy="20" r="5" fill="#A9844A"/><circle cx="34" cy="280" r="4" fill="#6B7F4E"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="nouveau-arch"] { left: 12px; top: 12px; width: 160px; height: 240px; opacity: 0.55; }\n.dv-ornament[data-ornament="nouveau-arch"] svg { width: 160px; height: 240px; }',
  },
  {
    id: 'mondrian-blocks',
    name: 'Mondrian Neoplastic Grid',
    placement: 'card-corners',
    description: 'Asymmetric De Stijl neoplastic block grid with thick mullions, edge-to-edge with no outer box.',
    svgMarkup:
      '<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><rect width="80" height="80" fill="#F2EBDD"/><rect x="0" y="0" width="32" height="28" fill="#D93A2B"/><rect x="56" y="52" width="24" height="28" fill="#1F4E9C"/><rect x="0" y="56" width="18" height="24" fill="#F2C94C"/><g stroke="#111111" stroke-width="6"><path d="M32 0 V80 M56 28 V80 M0 28 H56 M0 56 H80 M56 52 H80 M18 56 V80"/></g></svg>',
    cssRules:
      '.dv-ornament[data-ornament="mondrian-blocks"] { top: 0; left: 0; width: 80px; height: 80px; opacity: 0.35; mix-blend-mode: multiply; }\n.dv-ornament[data-ornament="mondrian-blocks"] svg { width: 80px; height: 80px; }',
  },
  {
    id: 'memphis-confetti',
    name: 'Memphis Confetti',
    placement: 'hero-edges',
    description: 'Memphis Milano confetti scatter with Bacterio squiggle, zigzags, hard shadows and bold primitives.',
    svgMarkup:
      '<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><path d="M20 40 L30 28 L40 40 L50 28 L60 40" fill="none" stroke="#111111" stroke-width="3"/><path d="M22 42 L32 30 L42 42 L52 30 L62 42" fill="none" stroke="#F45BA6" stroke-width="2"/><path d="M66 18 C74 10 84 26 92 18 C100 10 108 26 116 18" fill="none" stroke="#111111" stroke-width="2.5"/><circle cx="86" cy="52" r="8" fill="#00A7A7" stroke="#111111" stroke-width="2"/><rect x="12" y="72" width="16" height="16" transform="rotate(12 20 80)" fill="#FFD400" stroke="#111111" stroke-width="2"/><path d="M78 78 L96 70 L96 96 Z" fill="#F45BA6" stroke="#111111" stroke-width="2"/><g stroke="#111111" stroke-width="2"><line x1="58" y1="86" x2="72" y2="100"/><line x1="72" y1="86" x2="58" y2="100"/></g><circle cx="54" cy="28" r="3" fill="#111111"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="memphis-confetti"] { top: 8px; right: 8px; width: 120px; height: 120px; }\n.dv-ornament[data-ornament="memphis-confetti"] svg { width: 120px; height: 120px; }',
  },
  {
    id: 'comic-starburst',
    name: 'Ben-Day Starburst',
    placement: 'hero-badge',
    description:
      'A CMYK pop-art starburst with red/cyan Ben-Day dots on newsprint cream and offset print registration.',
    svgMarkup:
      '<svg viewBox="0 0 96 96" xmlns="http://www.w3.org/2000/svg"><defs><pattern id="dv-ornament-comic-red" width="6" height="6" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.6" fill="#E53935"/></pattern><pattern id="dv-ornament-comic-cyan" width="6" height="6" patternUnits="userSpaceOnUse"><circle cx="4" cy="4" r="1.4" fill="#00AEEF"/></pattern></defs><path d="M48 4 L56 24 L76 10 L66 30 L92 34 L70 46 L90 68 L64 58 L58 90 L48 64 L30 86 L34 60 L8 64 L28 48 L6 28 L30 32 Z" fill="#FFF3C4" stroke="#111111" stroke-width="3"/><circle cx="50" cy="48" r="20" fill="url(#dv-ornament-comic-cyan)" opacity="0.35"/><circle cx="46" cy="46" r="18" fill="url(#dv-ornament-comic-red)" opacity="0.45"/><path d="M48 18 L54 34 L70 24 L62 40 L82 44 L64 52 L80 68 L58 60 L54 82 L46 60 L32 76 L36 56 L16 60 L32 48 L14 32 L34 36 Z" fill="#FFD400" stroke="#111111" stroke-width="2"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="comic-starburst"] { top: 10px; right: 10px; width: 96px; height: 96px; }\n.dv-ornament[data-ornament="comic-starburst"] svg { width: 96px; height: 96px; }',
  },
  {
    id: 'hanko-seal',
    name: 'Hanko Seal',
    placement: 'hero-badge',
    description: 'A vermilion hanko stamp with rough ink-bleed edges and carved negative-space character cuts.',
    svgMarkup:
      '<svg viewBox="0 0 72 72" xmlns="http://www.w3.org/2000/svg"><defs><filter id="dv-ornament-hanko-ink" x="-10%" y="-10%" width="130%" height="130%"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="1" seed="7" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="1.5"/></filter></defs><g filter="url(#dv-ornament-hanko-ink)"><rect x="7" y="7" width="58" height="58" rx="7" fill="none" stroke="#D64541" stroke-width="5"/><rect x="14" y="14" width="44" height="44" rx="3" fill="#D64541" opacity="0.08"/><g fill="#D64541"><path d="M24 22 H48 V27 H39 V50 H33 V27 H24 Z"/><rect x="22" y="36" width="28" height="4" rx="1"/><path d="M28 48 C34 44 40 44 46 48 L44 52 C39 49 35 49 30 52 Z"/></g></g></svg>',
    cssRules:
      '.dv-ornament[data-ornament="hanko-seal"] { top: 14px; right: 14px; width: 72px; height: 72px; }\n.dv-ornament[data-ornament="hanko-seal"] svg { width: 72px; height: 72px; transform: rotate(-6deg); }',
  },
  {
    id: 'triband-rule',
    name: 'Penguin Tri-Band Rule',
    placement: 'hero-top-bar',
    description: 'A Penguin paperback tri-band top rule: orange field, cream center band, and orange Penguin roundel mark.',
    svgMarkup:
      '<svg viewBox="0 0 240 20" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg"><rect width="240" height="20" fill="#F37021"/><rect x="0" y="6" width="240" height="8" fill="#F7F1E6"/><ellipse cx="28" cy="10" rx="8" ry="7" fill="#F37021"/><ellipse cx="28" cy="11" rx="4.5" ry="5" fill="#111111"/><circle cx="28" cy="6.5" r="1.2" fill="#F7F1E6"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="triband-rule"] { top: 0; left: 0; right: 0; width: 100%; height: 20px; }\n.dv-ornament[data-ornament="triband-rule"] svg { width: 100%; height: 20px; display: block; }',
  },
  {
    id: 'vinyl-spindle',
    name: 'Vinyl Spindle & Grooves',
    placement: 'hero-badge',
    description:
      'A Blue Note-style vinyl disc paired with an asymmetric cropped color bar, echoing Reid Miles layouts.',
    svgMarkup:
      '<svg viewBox="0 0 120 72" xmlns="http://www.w3.org/2000/svg"><rect x="62" y="6" width="52" height="60" fill="#1F6FB2"/><rect x="74" y="14" width="28" height="6" fill="#F2F2F2" opacity="0.9"/><rect x="74" y="26" width="20" height="4" fill="#111111" opacity="0.8"/><circle cx="36" cy="36" r="28" fill="#111111"/><g fill="none" stroke="#2E2E2E" stroke-width="1"><circle cx="36" cy="36" r="22"/><circle cx="36" cy="36" r="18"/><circle cx="36" cy="36" r="14"/></g><circle cx="36" cy="36" r="10" fill="#1F6FB2"/><circle cx="36" cy="36" r="2.5" fill="#F2F2F2"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="vinyl-spindle"] { top: 10px; right: 10px; width: 120px; height: 72px; opacity: 0.9; }\n.dv-ornament[data-ornament="vinyl-spindle"] svg { width: 120px; height: 72px; }',
  },
  {
    id: 'masking-tape',
    name: 'Masking Tape Corner',
    placement: 'card-corners',
    description:
      'A translucent masking tape strip with serrated torn edges and photocopy speckle grain, 1977 punk zine feel.',
    svgMarkup:
      '<svg viewBox="0 0 120 48" xmlns="http://www.w3.org/2000/svg"><defs><filter id="dv-ornament-tape-grain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="1.1" numOctaves="1" seed="9" result="n"/><feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.12 0" result="a"/><feBlend in="SourceGraphic" in2="a" mode="multiply"/></filter></defs><g filter="url(#dv-ornament-tape-grain)" opacity="0.78"><path d="M6 10 L12 6 L18 10 L24 6 L30 10 L36 6 L42 10 L48 6 L54 10 L60 6 L66 10 L72 6 L78 10 L84 6 L90 10 L96 6 L102 10 L108 6 L114 12 L110 18 L114 24 L108 30 L102 26 L96 30 L90 26 L84 30 L78 26 L72 30 L66 26 L60 30 L54 26 L48 30 L42 26 L36 30 L30 26 L24 30 L18 26 L12 30 L6 24 L10 18 Z" fill="#E8D7A0" stroke="#CDBA7A" stroke-width="1"/><path d="M20 14 L100 14" stroke="#D9C98C" stroke-width="0.8" opacity="0.6"/></g></svg>',
    cssRules:
      '.dv-ornament[data-ornament="masking-tape"] { top: -6px; left: 18px; width: 120px; height: 48px; }\n.dv-ornament[data-ornament="masking-tape"] svg { width: 120px; height: 48px; transform: rotate(-4deg); }',
  },
  {
    id: 'catalog-plate',
    name: 'Museum Catalog Plate',
    placement: 'stage-margin',
    description: 'A compact museum accession corner tag with catalog number and gallery mark, minimal and legible.',
    svgMarkup:
      '<svg viewBox="0 0 96 40" xmlns="http://www.w3.org/2000/svg"><rect x="1" y="1" width="94" height="38" rx="1" fill="#FAFAF7" stroke="#2E2A27" stroke-width="1"/><path d="M10 12 H56 M10 20 H44 M10 28 H36" stroke="#2E2A27" stroke-width="1.2" stroke-linecap="square"/><path d="M68 10 H86 V30 H68 Z" fill="none" stroke="#2E2A27" stroke-width="1"/><path d="M72 26 L76 18 L80 22 L84 14" fill="none" stroke="#2E2A27" stroke-width="1"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="catalog-plate"] { top: 12px; right: 12px; width: 96px; height: 40px; opacity: 0.85; }\n.dv-ornament[data-ornament="catalog-plate"] svg { width: 96px; height: 40px; }',
  },
  {
    id: 'rubric-dropcap',
    name: 'Rubricated Drop Cap',
    placement: 'hero-badge',
    description:
      'A vermilion illuminated initial with a gold hairline box and foliate curls. It is the rubricator’s mark at the start of a manuscript.',
    svgMarkup:
      '<svg viewBox="0 0 56 56" xmlns="http://www.w3.org/2000/svg"><rect x="2" y="2" width="52" height="52" fill="#F4E9D0" stroke="#B23A2E" stroke-width="2"/><path d="M16 14 H40 V20 H30 V42 H38 V46 H18 V42 H24 V20 H16Z" fill="#B23A2E"/><path d="M42 12 Q50 18 46 26 Q42 20 38 18" fill="none" stroke="#C9A227" stroke-width="2"/><circle cx="46" cy="30" r="2.5" fill="#C9A227"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="rubric-dropcap"] { top: 14px; right: 16px; width: 56px; height: 56px; }\n.dv-ornament[data-ornament="rubric-dropcap"] svg { width: 56px; height: 56px; }',
  },
  {
    id: 'constructivist-wedge',
    name: 'Constructivist Red Wedge',
    placement: 'hero-edges',
    description: 'A red Constructivist wedge piercing a dark circle with orbital arc and star, evoking Soviet space agitprop.',
    svgMarkup:
      '<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><circle cx="74" cy="60" r="28" fill="#1C1C1C"/><path d="M6 96 L96 18 L86 96 Z" fill="#D9382A"/><path d="M18 30 C44 18 82 18 108 40" fill="none" stroke="#D9382A" stroke-width="2"/><path d="M92 16 L95 24 L104 24 L97 29 L100 38 L92 32 L84 38 L87 29 L80 24 L89 24 Z" fill="#F2C94C"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="constructivist-wedge"] { bottom: 10px; left: 10px; width: 120px; height: 120px; opacity: 0.8; }\n.dv-ornament[data-ornament="constructivist-wedge"] svg { width: 120px; height: 120px; }',
  },
  {
    id: 'bauhaus-triad',
    name: 'Bauhaus Primary Triad',
    placement: 'hero-badge',
    description: 'Bauhaus triad with diagonal tension: yellow triangle, red square, blue circle overlapping on a baseline.',
    svgMarkup:
      '<svg viewBox="0 0 120 60" xmlns="http://www.w3.org/2000/svg"><path d="M62 46 H112" stroke="#111111" stroke-width="3"/><circle cx="78" cy="26" r="16" fill="#1F4E9C" opacity="0.92"/><rect x="42" y="18" width="24" height="24" transform="rotate(12 54 30)" fill="#D93A2B" opacity="0.9"/><path d="M12 46 L34 10 L56 46 Z" fill="#F2C94C" opacity="0.95"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="bauhaus-triad"] { top: 14px; right: 14px; width: 120px; height: 60px; }\n.dv-ornament[data-ornament="bauhaus-triad"] svg { width: 120px; height: 60px; }',
  },
  {
    id: 'liquid-bloom',
    name: 'Psychedelic Liquid Wave',
    placement: 'hero-edges',
    description: 'Psychedelic Fillmore-style liquid contour waves with tight high-contrast bands for optical vibration.',
    svgMarkup:
      '<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><g fill="none" stroke-width="2.2"><path d="M-5 92 C20 70 40 110 62 88 C84 66 98 98 126 78" stroke="#F25C54"/><path d="M-5 82 C20 60 40 100 62 78 C84 56 98 88 126 68" stroke="#F7B267"/><path d="M-5 72 C20 50 40 90 62 68 C84 46 98 78 126 58" stroke="#7A5AF8"/><path d="M-5 62 C20 40 40 80 62 58 C84 36 98 68 126 48" stroke="#F25C54"/><path d="M-5 52 C20 30 40 70 62 48 C84 26 98 58 126 38" stroke="#F7B267"/></g><circle cx="28" cy="30" r="10" fill="none" stroke="#7A5AF8" stroke-width="2.2"/><circle cx="28" cy="30" r="4" fill="#F25C54"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="liquid-bloom"] { bottom: -6px; right: -6px; width: 120px; height: 120px; opacity: 0.85; }\n.dv-ornament[data-ornament="liquid-bloom"] svg { width: 120px; height: 120px; }',
  },
  {
    id: 'zine-safety-pin',
    name: 'Photocopy Safety Pin',
    placement: 'hero-badge',
    description:
      'High-contrast Xerox punk zine cutout held by a coarse steel safety pin and torn newsprint block.',
    svgMarkup:
      '<svg viewBox="0 0 88 44" xmlns="http://www.w3.org/2000/svg"><rect x="4" y="6" width="78" height="32" fill="#111111" transform="rotate(-3 44 22)"/><rect x="8" y="10" width="70" height="24" fill="#F5F3EE" stroke="#111111" stroke-width="2"/><path d="M18 22 H68 M58 16 C68 16 68 28 58 28 H18 C12 28 12 16 18 16 Z" fill="none" stroke="#E11D48" stroke-width="2.4"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="zine-safety-pin"] { top: 12px; right: 14px; width: 88px; height: 44px; }\n.dv-ornament[data-ornament="zine-safety-pin"] svg { width: 88px; height: 44px; }',
  },
  {
    id: 'raygun-smudge',
    name: 'Ray Gun Crop Marks',
    placement: 'hero-edges',
    description: 'Ray Gun-era deconstructed crop marks with xerox smudge, diagonal slash and clipped label fragment.',
    svgMarkup:
      '<svg viewBox="0 0 100 80" xmlns="http://www.w3.org/2000/svg"><defs><filter id="dv-ornament-raygun-noise" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="1.2" numOctaves="1" seed="2" result="n"/><feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.18 0" result="a"/><feBlend in="SourceGraphic" in2="a" mode="multiply"/></filter></defs><g filter="url(#dv-ornament-raygun-noise)"><path d="M10 18 H28 M19 9 V27 M62 52 H88 M75 40 V64" stroke="#111111" stroke-width="1.2"/><path d="M8 70 L72 10" stroke="#D9382A" stroke-width="3" opacity="0.75"/><g transform="rotate(-12 68 28)"><rect x="48" y="18" width="40" height="20" fill="#F2C200"/><path d="M52 34 L56 22 L60 34 M66 34 V22 H72 V34 M76 22 H84 M80 22 V34 M86 22 H94" fill="none" stroke="#111111" stroke-width="1.6"/></g><g fill="#111111" opacity="0.25"><circle cx="34" cy="52" r="1"/><circle cx="40" cy="58" r="0.8"/><circle cx="26" cy="60" r="1.2"/><circle cx="58" cy="44" r="0.8"/></g></g></svg>',
    cssRules:
      '.dv-ornament[data-ornament="raygun-smudge"] { top: 8px; left: 8px; width: 120px; height: 96px; opacity: 0.85; }\n.dv-ornament[data-ornament="raygun-smudge"] svg { width: 120px; height: 96px; }',
  },
  {
    id: 'swiss-grid-cross',
    name: 'Swiss Registration Target',
    placement: 'stage-margin',
    description:
      'A Swiss Passerkreuz registration target with modular baseline ticks, evoking International Typographic grid construction.',
    svgMarkup:
      '<svg viewBox="0 0 44 44" xmlns="http://www.w3.org/2000/svg"><circle cx="22" cy="22" r="14" fill="none" stroke="#111111" stroke-width="1.2"/><path d="M22 4 V40 M4 22 H40" stroke="#111111" stroke-width="1.2"/><path d="M22 10 V34 M10 22 H34" stroke="#D52B1E" stroke-width="1.2"/><g stroke="#111111" stroke-width="0.8"><path d="M2 30 H6 M2 34 H6 M2 38 H6 M30 42 V38 M34 42 V38 M38 42 V38"/></g></svg>',
    cssRules:
      '.dv-ornament[data-ornament="swiss-grid-cross"] { top: 14px; right: 14px; width: 44px; height: 44px; opacity: 0.8; }\n.dv-ornament[data-ornament="swiss-grid-cross"] svg { width: 44px; height: 44px; }',
  },
  {
    id: 'dada-cutout',
    name: 'Dada Collage Strip',
    placement: 'hero-badge',
    description: 'Dada collage of rotated newsprint cutouts with a pointing manicule hand, 1916 Cabaret Voltaire energy.',
    svgMarkup:
      '<svg viewBox="0 0 120 70" xmlns="http://www.w3.org/2000/svg"><g transform="rotate(-5 40 35)"><rect x="8" y="18" width="64" height="34" fill="#F3ECD8" stroke="#111111" stroke-width="1.5"/><path d="M18 30 H54 M18 38 H46 M18 46 H38" stroke="#111111" stroke-width="2" stroke-linecap="square"/></g><g transform="rotate(7 86 30)"><rect x="62" y="12" width="44" height="28" fill="#111111"/><path d="M70 32 V20 H78 V32 M82 20 H90 M86 20 V32 M94 20 V32" fill="none" stroke="#F3ECD8" stroke-width="1.8"/></g><g transform="rotate(-10 24 52)" fill="#111111"><path d="M10 54 H24 V50 H28 V46 H32 V50 H36 V58 H10 Z"/><circle cx="30" cy="44" r="2"/></g></svg>',
    cssRules:
      '.dv-ornament[data-ornament="dada-cutout"] { top: 10px; right: 10px; width: 120px; height: 70px; }\n.dv-ornament[data-ornament="dada-cutout"] svg { width: 120px; height: 70px; }',
  },
  {
    id: 'futurist-vectors',
    name: 'Futurist Speed Vectors',
    placement: 'hero-edges',
    description: 'Futurist force lines and thrust wedges with converging perspective speed, Parole in Libert? motion.',
    svgMarkup:
      '<svg viewBox="0 0 140 90" xmlns="http://www.w3.org/2000/svg"><g fill="#1C1C1C"><path d="M0 84 L90 40 L84 50 Z" opacity="0.9"/><path d="M18 90 L118 36 L110 48 Z" opacity="0.7"/><path d="M50 90 L140 44 L132 56 Z" opacity="0.5"/></g><g fill="#D9382A"><path d="M22 58 L96 18 L90 30 Z"/><path d="M60 60 L132 24 L126 36 Z" opacity="0.8"/></g><g stroke="#1C1C1C" stroke-width="1.5"><path d="M0 70 L70 34 M10 76 L84 38 M30 82 L104 42"/></g></svg>',
    cssRules:
      '.dv-ornament[data-ornament="futurist-vectors"] { bottom: 0; right: 0; width: 160px; height: 100px; opacity: 0.8; }\n.dv-ornament[data-ornament="futurist-vectors"] svg { width: 160px; height: 100px; }',
  },
  {
    id: 'rocaille-scroll',
    name: 'Rocaille C-Scroll',
    placement: 'hero-edges',
    description:
      'An asymmetric rococo C-scroll and shell flourish in tarnished gilt, curling out of the lower corner.',
    svgMarkup:
      '<svg viewBox="0 0 150 150" xmlns="http://www.w3.org/2000/svg"><g fill="none" stroke="#B08D3F" stroke-width="3" stroke-linecap="round"><path d="M18 138 Q10 96 44 76 Q78 56 72 30 Q68 8 44 14 Q24 20 34 40 Q44 58 72 50 Q102 40 112 66 Q122 92 98 104 Q78 114 70 96"/><path d="M98 104 Q130 100 138 122"/><path d="M44 76 Q30 62 20 68"/><path d="M112 66 Q132 58 140 70"/></g><circle cx="18" cy="138" r="3" fill="#B08D3F"/><circle cx="138" cy="122" r="3" fill="#B08D3F"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="rocaille-scroll"] { bottom: 10px; left: 10px; width: 150px; height: 150px; opacity: 0.6; }\n.dv-ornament[data-ornament="rocaille-scroll"] svg { width: 150px; height: 150px; }',
  },
  {
    id: 'printer-colophon',
    name: 'Printer Colophon Fleuron',
    placement: 'hero-badge',
    description:
      'A Renaissance printer fleuron with tapered calligraphic leaves and hatched veins, Aldine-inspired.',
    svgMarkup:
      '<svg viewBox="0 0 72 72" xmlns="http://www.w3.org/2000/svg"><g fill="none" stroke="#5A4632" stroke-width="1.2" stroke-linecap="round"><path d="M36 10 C30 20 30 28 36 36 C42 28 42 20 36 10 Z" fill="#E8DCC8"/><path d="M36 62 C30 52 30 44 36 36 C42 44 42 52 36 62 Z" fill="#E8DCC8"/><path d="M10 36 C20 30 28 30 36 36 C28 42 20 42 10 36 Z" fill="#E8DCC8"/><path d="M62 36 C52 30 44 30 36 36 C44 42 52 42 62 36 Z" fill="#E8DCC8"/><path d="M36 16 V30 M36 42 V56 M16 36 H30 M42 36 H56"/><path d="M32 22 L36 26 L40 22 M32 50 L36 46 L40 50 M22 32 L26 36 L22 40 M50 32 L46 36 L50 40"/></g><circle cx="36" cy="36" r="3" fill="#5A4632"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="printer-colophon"] { top: 12px; right: 12px; width: 56px; height: 56px; opacity: 0.85; }\n.dv-ornament[data-ornament="printer-colophon"] svg { width: 56px; height: 56px; }',
  },
  {
    id: 'morris-foliate',
    name: 'Morris Foliate Band',
    placement: 'hero-top-bar',
    description: 'An Arts and Crafts foliate vine band with symmetric leaves and tendrils, undistorted across widths.',
    svgMarkup:
      '<svg viewBox="0 0 240 20" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg"><rect width="240" height="20" fill="#E7E1CF"/><path d="M0 10 C15 2 30 18 45 10 C60 2 75 18 90 10 C105 2 120 18 135 10 C150 2 165 18 180 10 C195 2 210 18 225 10 L240 10" fill="none" stroke="#5A6B4F" stroke-width="1.8"/><g fill="#7A8C64"><path d="M22 10 C22 5 28 4 32 6 C28 8 26 10 22 10 Z"/><path d="M22 10 C22 15 28 16 32 14 C28 12 26 10 22 10 Z"/><path d="M67 10 C67 5 73 4 77 6 C73 8 71 10 67 10 Z"/><path d="M67 10 C67 15 73 16 77 14 C73 12 71 10 67 10 Z"/><path d="M112 10 C112 5 118 4 122 6 C118 8 116 10 112 10 Z"/><path d="M112 10 C112 15 118 16 122 14 C118 12 116 10 112 10 Z"/><path d="M157 10 C157 5 163 4 167 6 C163 8 161 10 157 10 Z"/><path d="M157 10 C157 15 163 16 167 14 C163 12 161 10 157 10 Z"/><path d="M202 10 C202 5 208 4 212 6 C208 8 206 10 202 10 Z"/><path d="M202 10 C202 15 208 16 212 14 C208 12 206 10 202 10 Z"/></g></svg>',
    cssRules:
      '.dv-ornament[data-ornament="morris-foliate"] { top: 0; left: 0; right: 0; width: 100%; height: 20px; }\n.dv-ornament[data-ornament="morris-foliate"] svg { width: 100%; height: 20px; display: block; }',
  },
  {
    id: 'tategaki-rule',
    name: 'Tategaki Column Rule',
    placement: 'hero-edges',
    description: 'A vertical tategaki column rule with small red hanko seal, preserving proportions (no stretch).',
    svgMarkup:
      '<svg viewBox="0 0 16 120" preserveAspectRatio="xMidYMin meet" xmlns="http://www.w3.org/2000/svg"><path d="M8 0 V120" stroke="#2E2A27" stroke-width="1.2"/><g stroke="#8A847D" stroke-width="1"><path d="M5 12 H11 M5 28 H11 M5 44 H11 M5 60 H11 M5 76 H11 M5 92 H11 M5 108 H11"/></g><rect x="3" y="4" width="10" height="10" rx="1.5" fill="none" stroke="#C83C2D" stroke-width="1.2"/><path d="M6 7 H10 M8 7 V11 M6 11 H10" stroke="#C83C2D" stroke-width="0.9"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="tategaki-rule"] { top: 12px; right: 12px; width: 16px; height: 160px; }\n.dv-ornament[data-ornament="tategaki-rule"] svg { width: 16px; height: 100%; }',
  },
];
