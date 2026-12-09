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
      '<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><path d="M10 22 L18 14 L26 22 L34 14 L42 22 L50 14" fill="none" stroke="#E85D9E" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="92" cy="20" r="8" fill="#2AA198"/><path d="M18 72 L38 56 L36 82 Z" fill="#F2C14E" stroke="#18181B" stroke-width="1.5"/><path d="M68 92 Q80 80 92 92 T116 92" fill="none" stroke="#2AA198" stroke-width="3.5" stroke-linecap="round"/><rect x="12" y="94" width="14" height="14" fill="#E85D9E" transform="rotate(22 19 101)"/><circle cx="104" cy="60" r="5" fill="#18181B"/><circle cx="62" cy="44" r="4" fill="#F2C14E"/></svg>',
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
      'The Penguin paperback horizontal band system: a full-width orange field split by two white rules and a left spine colophon notch.',
    svgMarkup:
      '<svg viewBox="0 0 32 24" xmlns="http://www.w3.org/2000/svg"><rect x="12" y="0" width="8" height="7" fill="#F6F0E4"/><rect x="12" y="17" width="8" height="7" fill="#F6F0E4"/><ellipse cx="16" cy="12" rx="2.4" ry="3.2" fill="#18181B"/><circle cx="16" cy="12" r="1" fill="#F6F0E4"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="triband-rule"] { top: 0; left: 0; right: 0; width: 100%; height: 24px; background: linear-gradient(180deg, #E8622C 0 7px, #F6F0E4 7px 9.5px, #E8622C 9.5px 14.5px, #F6F0E4 14.5px 17px, #E8622C 17px 24px); }\n.dv-ornament[data-ornament="triband-rule"] svg { width: 32px; height: 24px; }',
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
      '<svg viewBox="0 0 140 46" xmlns="http://www.w3.org/2000/svg"><rect x="0.5" y="0.5" width="139" height="45" fill="#FAFAF7" stroke="#C9C6BE"/><text x="10" y="14" font-family="ui-monospace, monospace" font-size="7" font-weight="700" fill="#1C1C1A">INV. 1968.042</text><path d="M10 19 H96 M10 25 H88" stroke="#1C1C1A" stroke-width="1.3"/><text x="10" y="37" font-family="ui-sans-serif, system-ui, sans-serif" font-size="6.5" letter-spacing="0.8" fill="#6E6B63">GALLERY IV</text><rect x="108" y="9" width="22" height="28" fill="none" stroke="#8A877E" stroke-width="1"/><path d="M113 15 H125 M113 21 H125 M113 27 H121" stroke="#8A877E" stroke-width="1"/></svg>',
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
  {
    id: 'constructivist-wedge',
    name: 'Constructivist Red Wedge',
    placement: 'hero-edges',
    description:
      'El Lissitzky-inspired crimson geometric wedge piercing an architectural charcoal circle.',
    svgMarkup:
      '<svg viewBox="0 0 90 90" xmlns="http://www.w3.org/2000/svg"><circle cx="56" cy="54" r="24" fill="#181818"/><path d="M6 12 L68 50 L28 66 Z" fill="#C81E1E"/><rect x="10" y="74" width="68" height="6" fill="#181818"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="constructivist-wedge"] { top: 12px; right: 14px; width: 90px; height: 90px; opacity: 0.9; }\n.dv-ornament[data-ornament="constructivist-wedge"] svg { width: 90px; height: 90px; }',
  },
  {
    id: 'bauhaus-triad',
    name: 'Bauhaus Primary Triad',
    placement: 'hero-badge',
    description:
      'Kandinsky form-color correspondence: yellow triangle, vermilion square, and ultramarine circle.',
    svgMarkup:
      '<svg viewBox="0 0 96 36" xmlns="http://www.w3.org/2000/svg"><path d="M18 4 L32 32 H4 Z" fill="#F2B705"/><rect x="38" y="4" width="26" height="28" fill="#D92B2B"/><circle cx="80" cy="18" r="14" fill="#1B4D9B"/><path d="M2 34 H94" stroke="#141414" stroke-width="2"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="bauhaus-triad"] { top: 14px; right: 16px; width: 96px; height: 36px; }\n.dv-ornament[data-ornament="bauhaus-triad"] svg { width: 96px; height: 36px; }',
  },
  {
    id: 'liquid-bloom',
    name: 'Psychedelic Liquid Wave',
    placement: 'hero-edges',
    description:
      'Organic late-1960s Fillmore concert poster contour waves in magenta, tangerine, and indigo.',
    svgMarkup:
      '<svg viewBox="0 0 110 110" xmlns="http://www.w3.org/2000/svg"><path d="M8 96 C26 42 54 68 74 28 C84 8 100 12 104 26 C108 42 84 54 96 76 C104 90 88 104 68 96 C46 86 30 108 8 96 Z" fill="#FF2E93" opacity="0.88"/><path d="M22 92 C36 52 58 72 74 42 C82 26 94 30 96 40 C98 52 80 62 88 78 C94 88 82 98 66 92 C48 84 36 100 22 92 Z" fill="#FF8C00"/><circle cx="74" cy="38" r="11" fill="#7C3AED"/><circle cx="74" cy="38" r="4.5" fill="#FDE047"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="liquid-bloom"] { right: 14px; bottom: 14px; width: 110px; height: 110px; opacity: 0.72; }\n.dv-ornament[data-ornament="liquid-bloom"] svg { width: 110px; height: 110px; }',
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
    description:
      'Off-axis 1990s deconstructivist registration ticks, crossed ink slashes, and raw baseline blocks.',
    svgMarkup:
      '<svg viewBox="0 0 90 90" xmlns="http://www.w3.org/2000/svg"><g stroke="#111111" stroke-width="2"><path d="M8 22 H74 M42 6 V52"/><path d="M14 66 L76 30" stroke="#E11D48" stroke-width="4.5"/><path d="M22 76 L80 44" stroke="#111111" stroke-width="1.5"/></g><rect x="46" y="54" width="34" height="16" fill="#FACC15" transform="rotate(9 63 62)"/><text x="63" y="65" font-family="ui-monospace, monospace" font-size="9" font-weight="900" fill="#111111" text-anchor="middle" transform="rotate(9 63 62)">NO.42</text></svg>',
    cssRules:
      '.dv-ornament[data-ornament="raygun-smudge"] { top: 14px; right: 16px; width: 90px; height: 90px; opacity: 0.85; }\n.dv-ornament[data-ornament="raygun-smudge"] svg { width: 90px; height: 90px; }',
  },
  {
    id: 'swiss-grid-cross',
    name: 'Swiss Registration Target',
    placement: 'stage-margin',
    description:
      'Minimalist Basel International Style press registration crosshair and typographic unit rule.',
    svgMarkup:
      '<svg viewBox="0 0 56 56" xmlns="http://www.w3.org/2000/svg"><circle cx="28" cy="28" r="14" fill="none" stroke="#D92B2B" stroke-width="1.5"/><path d="M28 4 V52 M4 28 H52" stroke="#111111" stroke-width="1.5"/><circle cx="28" cy="28" r="3" fill="#D92B2B"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="swiss-grid-cross"] { right: 16px; bottom: 16px; width: 56px; height: 56px; opacity: 0.85; }\n.dv-ornament[data-ornament="swiss-grid-cross"] svg { width: 56px; height: 56px; }',
  },
  {
    id: 'dada-cutout',
    name: 'Dada Collage Strip',
    placement: 'hero-badge',
    description:
      'Skewed broadside newsprint clipping with inverted letterpress bars and manicule accent.',
    svgMarkup:
      '<svg viewBox="0 0 96 42" xmlns="http://www.w3.org/2000/svg"><rect x="6" y="8" width="44" height="24" fill="#EFE7D6" stroke="#1C1917" stroke-width="1.2" transform="rotate(-5 28 20)"/><rect x="34" y="6" width="54" height="26" fill="#1C1917" transform="rotate(4 61 19)"/><rect x="42" y="12" width="38" height="14" fill="#DC2626" transform="rotate(4 61 19)"/><text x="23" y="24" font-family="ui-serif, Georgia, serif" font-size="13" font-weight="900" fill="#1C1917" transform="rotate(-5 28 20)">DA</text><text x="61" y="23" font-family="ui-monospace, monospace" font-size="11" font-weight="700" fill="#FACC15" text-anchor="middle" transform="rotate(4 61 19)">1916</text></svg>',
    cssRules:
      '.dv-ornament[data-ornament="dada-cutout"] { top: 12px; right: 14px; width: 96px; height: 42px; }\n.dv-ornament[data-ornament="dada-cutout"] svg { width: 96px; height: 42px; }',
  },
  {
    id: 'futurist-vectors',
    name: 'Futurist Speed Vectors',
    placement: 'hero-edges',
    description:
      'Sharp diagonal aerodynamic thrust blades inspired by Italian Futurist manifesto typography.',
    svgMarkup:
      '<svg viewBox="0 0 110 70" xmlns="http://www.w3.org/2000/svg"><path d="M8 62 L58 8 H74 L24 62 Z" fill="#D92B2B"/><path d="M40 62 L84 14 H94 L50 62 Z" fill="#141414"/><path d="M68 62 L102 24 H108 L74 62 Z" fill="#D92B2B"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="futurist-vectors"] { top: 12px; right: 14px; width: 110px; height: 70px; opacity: 0.85; }\n.dv-ornament[data-ornament="futurist-vectors"] svg { width: 110px; height: 70px; }',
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
      'A letterpress fleuron with a diamond heart, two curled leaves and an ornamental rule, signed like a printer colophon.',
    svgMarkup:
      '<svg viewBox="0 0 140 30" xmlns="http://www.w3.org/2000/svg"><path d="M4 15 H44 M96 15 H136" stroke="#2B2722" stroke-width="1"/><path d="M70 4 L80 15 L70 26 L60 15Z" fill="#2B2722"/><path d="M60 15 Q44 4 44 15 Q44 26 60 15Z M80 15 Q96 4 96 15 Q96 26 80 15Z" fill="none" stroke="#2B2722" stroke-width="1.4"/><circle cx="52" cy="15" r="1.5" fill="#2B2722"/><circle cx="88" cy="15" r="1.5" fill="#2B2722"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="printer-colophon"] { top: 10px; right: 14px; width: 140px; height: 30px; }\n.dv-ornament[data-ornament="printer-colophon"] svg { width: 140px; height: 30px; }',
  },
  {
    id: 'morris-foliate',
    name: 'Morris Foliate Band',
    placement: 'hero-top-bar',
    description:
      'A repeating William Morris vine and leaf band with symmetric stylized foliage in muted ink green.',
    svgMarkup:
      '<svg viewBox="0 0 240 24" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg"><rect width="240" height="24" fill="#F2ECDD"/><g fill="none" stroke="#4C5E3A" stroke-width="1.2"><path d="M0 12 Q15 2 30 12 Q45 22 60 12 Q75 2 90 12 Q105 22 120 12 Q135 2 150 12 Q165 22 180 12 Q195 2 210 12 Q225 22 240 12"/><path d="M15 8 Q10 2 18 2 Q24 6 15 8Z" fill="#4C5E3A"/><path d="M45 16 Q40 22 48 22 Q54 18 45 16Z" fill="#4C5E3A"/><path d="M75 8 Q70 2 78 2 Q84 6 75 8Z" fill="#4C5E3A"/><path d="M105 16 Q100 22 108 22 Q114 18 105 16Z" fill="#4C5E3A"/><path d="M135 8 Q130 2 138 2 Q144 6 135 8Z" fill="#4C5E3A"/><path d="M165 16 Q160 22 168 22 Q174 18 165 16Z" fill="#4C5E3A"/><path d="M195 8 Q190 2 198 2 Q204 6 195 8Z" fill="#4C5E3A"/><path d="M225 16 Q220 22 228 22 Q234 18 225 16Z" fill="#4C5E3A"/></g></svg>',
    cssRules:
      '.dv-ornament[data-ornament="morris-foliate"] { top: 0; left: 0; right: 0; width: 100%; height: 24px; opacity: 0.9; }\n.dv-ornament[data-ornament="morris-foliate"] svg { width: 100%; height: 24px; }',
  },
  {
    id: 'tategaki-rule',
    name: 'Tategaki Column Rule',
    placement: 'hero-edges',
    description:
      'A vertical Japanese setting rule with column marks and a small vermilion seal, framing right-to-left typography.',
    svgMarkup:
      '<svg viewBox="0 0 30 220" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg"><path d="M10 0 V220" stroke="#2A2A26" stroke-width="1"/><g stroke="#2A2A26" stroke-width="1"><path d="M10 18 H22 M10 54 H20 M10 90 H22 M10 126 H20 M10 162 H22 M10 198 H20"/></g><rect x="14" y="188" width="12" height="12" fill="#B3261E"/><path d="M17 192 H23 M17 195 H23 M17 198 H22" stroke="#F6EEE2" stroke-width="1"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="tategaki-rule"] { top: 30px; right: 8px; width: 30px; height: 220px; opacity: 0.8; }\n.dv-ornament[data-ornament="tategaki-rule"] svg { width: 30px; height: 220px; }',
  },
];
