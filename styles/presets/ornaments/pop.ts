import type { PresetOrnament } from '@/types/theme';

export const POP_ORNAMENTS: readonly PresetOrnament[] = [
  {
    id: 'deco-sunburst',
    name: 'Art Deco Sunburst',
    placement: 'hero-badge',
    description:
      'A fan of gold rays behind a stepped arch, the signature Gatsby marquee motif. It frames the upper-right corner like a cinema proscenium.',
    svgMarkup:
      '<svg viewBox="0 0 120 60" xmlns="http://www.w3.org/2000/svg"><g stroke="#D4AF37" stroke-width="2" fill="none"><path d="M60 58 V10"/><path d="M60 58 L28 16"/><path d="M60 58 L92 16"/><path d="M60 58 L12 30"/><path d="M60 58 L108 30"/><path d="M60 58 L4 46"/><path d="M60 58 L116 46"/></g><path d="M42 58 V34 Q60 18 78 34 V58" fill="none" stroke="#D4AF37" stroke-width="2"/><circle cx="60" cy="58" r="4" fill="#D4AF37"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="deco-sunburst"] { top: 10px; right: 12px; width: 120px; height: 60px; opacity: 0.9; }\n.dv-ornament[data-ornament="deco-sunburst"] svg { width: 120px; height: 60px; }',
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
    description:
      'Black rules divide the stage into unequal white, red, blue and yellow rectangles. The proportions are asymmetrical, in the spirit of De Stijl.',
    svgMarkup:
      '<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><rect width="80" height="80" fill="#F4F1E8"/><rect x="0" y="0" width="34" height="30" fill="#D62828"/><rect x="34" y="0" width="46" height="30" fill="#F4F1E8"/><rect x="0" y="30" width="34" height="50" fill="#F4F1E8"/><rect x="34" y="30" width="18" height="26" fill="#1D4E89"/><rect x="52" y="30" width="28" height="26" fill="#F2C14E"/><rect x="34" y="56" width="46" height="24" fill="#F4F1E8"/><g stroke="#141414" stroke-width="3"><path d="M34 0 V80 M0 30 H80 M52 30 V56 M34 56 H80"/></g></svg>',
    cssRules:
      '.dv-ornament[data-ornament="mondrian-blocks"] { right: 12px; bottom: 12px; width: 80px; height: 80px; opacity: 0.85; }\n.dv-ornament[data-ornament="mondrian-blocks"] svg { width: 80px; height: 80px; }',
  },
  {
    id: 'memphis-confetti',
    name: 'Memphis Confetti',
    placement: 'hero-edges',
    description:
      'Scattered squiggles, triangles and dots in Sottsass pink, teal and yellow. Each piece is deliberately misplaced, refusing any grid alignment.',
    svgMarkup:
      '<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><path d="M10 20 Q20 8 30 20 T50 20" fill="none" stroke="#E85D9E" stroke-width="4"/><circle cx="90" cy="18" r="8" fill="#2AA198"/><path d="M20 70 L36 58 L36 82Z" fill="#F2C14E"/><path d="M70 90 Q84 78 98 90 T118 90" fill="none" stroke="#2AA198" stroke-width="4"/><rect x="8" y="96" width="14" height="14" fill="#E85D9E" transform="rotate(18 8 96)"/><circle cx="108" cy="62" r="6" fill="#F2C14E"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="memphis-confetti"] { right: 16px; bottom: 16px; width: 120px; height: 120px; opacity: 0.6; }\n.dv-ornament[data-ornament="memphis-confetti"] svg { width: 120px; height: 120px; }',
  },
  {
    id: 'comic-starburst',
    name: 'Ben-Day Starburst',
    placement: 'hero-badge',
    description:
      'A jagged pop-art burst ringed by Ben-Day dots. It belongs on a newsstand cover, shouting a price or an exclamation.',
    svgMarkup:
      '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><defs><pattern id="benday" width="10" height="10" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r="2.2" fill="#1B1B1B"/></pattern></defs><circle cx="50" cy="50" r="46" fill="url(#benday)"/><path d="M50 8 L58 34 L82 18 L68 42 L94 50 L68 58 L82 82 L58 66 L50 92 L42 66 L18 82 L32 58 L6 50 L32 42 L18 18 L42 34Z" fill="#FFD400" stroke="#1B1B1B" stroke-width="3"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="comic-starburst"] { top: 10px; right: 12px; width: 100px; height: 100px; }\n.dv-ornament[data-ornament="comic-starburst"] svg { width: 100px; height: 100px; }',
  },
  {
    id: 'hanko-seal',
    name: 'Hanko Seal',
    placement: 'hero-badge',
    description:
      'A vermilion carved seal stamped into the corner. The square border and simplified strokes imitate a Japanese artist hanko.',
    svgMarkup:
      '<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><rect x="3" y="3" width="42" height="42" rx="3" fill="none" stroke="#B23A2E" stroke-width="4"/><path d="M14 14 H34 V20 H26 V34 H22 V20 H14Z" fill="#B23A2E"/><rect x="28" y="28" width="8" height="8" fill="#B23A2E"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="hanko-seal"] { top: 14px; right: 16px; width: 48px; height: 48px; opacity: 0.9; transform: rotate(-3deg); }\n.dv-ornament[data-ornament="hanko-seal"] svg { width: 48px; height: 48px; }',
  },
  {
    id: 'triband-rule',
    name: 'Penguin Tri-Band Rule',
    placement: 'hero-top-bar',
    description:
      'The Penguin paperback horizontal band system: an orange field split by two white rules. It turns the top edge into a paper cover header.',
    svgMarkup:
      '<svg viewBox="0 0 240 28" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg"><rect width="240" height="28" fill="#E8622C"/><rect y="8" width="240" height="3" fill="#F6F0E4"/><rect y="17" width="240" height="3" fill="#F6F0E4"/><rect x="16" y="0" width="10" height="8" fill="#F6F0E4"/><rect x="16" y="20" width="10" height="8" fill="#F6F0E4"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="triband-rule"] { top: 0; left: 0; width: 240px; height: 28px; }\n.dv-ornament[data-ornament="triband-rule"] svg { width: 240px; height: 28px; }',
  },
  {
    id: 'vinyl-spindle',
    name: 'Vinyl Spindle & Grooves',
    placement: 'hero-badge',
    description:
      'Concentric grooves and a centre spindle hole, drawn as a Blue Note record label. The rings are thin and geometric, never glossy.',
    svgMarkup:
      '<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><circle cx="32" cy="32" r="31" fill="#111111"/><g fill="none" stroke="#4B4B4B" stroke-width="1"><circle cx="32" cy="32" r="27"/><circle cx="32" cy="32" r="23"/><circle cx="32" cy="32" r="19"/></g><circle cx="32" cy="32" r="14" fill="#1D4E89"/><circle cx="32" cy="32" r="5" fill="#F6F0E4"/><path d="M32 18 V26" stroke="#F6F0E4" stroke-width="2"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="vinyl-spindle"] { top: 12px; right: 14px; width: 64px; height: 64px; }\n.dv-ornament[data-ornament="vinyl-spindle"] svg { width: 64px; height: 64px; }',
  },
  {
    id: 'masking-tape',
    name: 'Masking Tape Corner',
    placement: 'card-corners',
    description:
      'Two strips of torn masking tape hold the composition down. The semi-transparent ochre strips are slightly rotated and ragged at the ends.',
    svgMarkup:
      '<svg viewBox="0 0 140 60" xmlns="http://www.w3.org/2000/svg"><g fill="#C8A96B" opacity="0.75"><path d="M4 14 L120 4 L124 24 L8 34Z"/><path d="M120 4 L128 8 L124 24 L116 20Z"/></g><g fill="#C8A96B" opacity="0.55"><path d="M20 48 L130 36 L134 54 L24 66Z"/></g></svg>',
    cssRules:
      '.dv-ornament[data-ornament="masking-tape"] { top: 0; left: 0; width: 140px; height: 60px; }\n.dv-ornament[data-ornament="masking-tape"] svg { width: 140px; height: 60px; }',
  },
  {
    id: 'catalog-plate',
    name: 'Museum Catalog Plate',
    placement: 'stage-margin',
    description:
      'A quiet accession label with a hairline rule and catalogue number block. It is the white-cube wall text, reduced to a single plate.',
    svgMarkup:
      '<svg viewBox="0 0 140 46" xmlns="http://www.w3.org/2000/svg"><rect x="0.5" y="0.5" width="139" height="45" fill="#FAFAF7" stroke="#C9C6BE"/><path d="M12 14 H84 M12 21 H118 M12 28 H104" stroke="#1C1C1A" stroke-width="1.5"/><path d="M12 36 H44" stroke="#8A877E"/><rect x="108" y="10" width="20" height="20" fill="none" stroke="#8A877E"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="catalog-plate"] { right: 18px; bottom: 18px; width: 140px; height: 46px; }\n.dv-ornament[data-ornament="catalog-plate"] svg { width: 140px; height: 46px; }',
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
];
