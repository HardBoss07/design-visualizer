import type { PresetOrnament } from '@/types/theme';

export const DIGITAL_ORNAMENTS: readonly PresetOrnament[] = [
  {
    id: 'traffic-lights',
    name: 'Mac OS X Aqua Title Bar',
    placement: 'window-bar',
    description:
      'A full-width glossy Aqua window titlebar with red, amber and green traffic-light controls pinned on the left and a centred Lucida Grande window title.',
    svgMarkup:
      '<svg viewBox="0 0 54 16" xmlns="http://www.w3.org/2000/svg"><g stroke="rgba(0,0,0,0.28)" stroke-width="1"><circle cx="8" cy="8" r="6" fill="#FF5F57"/><circle cx="25" cy="8" r="6" fill="#FEBC2E"/><circle cx="42" cy="8" r="6" fill="#28C840"/></g><g fill="#FFFFFF" opacity="0.7"><circle cx="6" cy="6" r="1.6"/><circle cx="23" cy="6" r="1.6"/><circle cx="40" cy="6" r="1.6"/></g></svg>',
    cssRules:
      '.dv-ornament[data-ornament="traffic-lights"] { height: 28px; padding: 0 14px; background: linear-gradient(180deg, #F5F7FA 0%, #D8E1EC 100%); border-bottom: 1px solid #9DB6CC; box-shadow: inset 0 1px 0 rgba(255,255,255,0.9), 0 1px 3px rgba(27,42,58,0.14); color: #1B2A3A; font-family: "Lucida Grande", "Segoe UI", sans-serif; font-size: 12px; font-weight: 700; }\n.dv-ornament[data-ornament="traffic-lights"]::before { content: "Design Visualizer"; position: absolute; left: 50%; transform: translateX(-50%); white-space: nowrap; }\n.dv-ornament[data-ornament="traffic-lights"] svg { width: 54px; height: 16px; flex-shrink: 0; }',
  },
  {
    id: 'win95-titlebar',
    name: 'Windows 95 Title Bar',
    placement: 'window-bar',
    description:
      'A full-width sticky Win32 navy-to-blue gradient titlebar with crisp 3D-bevelled minimize, maximize and close buttons pinned to the right.',
    svgMarkup:
      '<svg viewBox="0 0 52 16" xmlns="http://www.w3.org/2000/svg"><g fill="#C0C0C0" stroke="#000000" stroke-width="1"><rect x="1" y="1" width="15" height="14"/><rect x="18" y="1" width="15" height="14"/><rect x="36" y="1" width="15" height="14"/></g><path d="M5 11 H11 M22 4 H29 V11 H22 Z M22 5 H29 M40 4 L47 11 M47 4 L40 11" fill="none" stroke="#000000" stroke-width="1.4"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="win95-titlebar"] { height: 26px; padding: 0 6px 0 10px; background: linear-gradient(90deg, #000080 0%, #1084D0 100%); border-bottom: 2px solid #000000; box-shadow: inset 0 1px 0 #FFFFFF, inset 0 -1px 0 #808080; color: #FFFFFF; font-family: "Tahoma", "Segoe UI", sans-serif; font-size: 11px; font-weight: 700; letter-spacing: 0.01em; }\n.dv-ornament[data-ornament="win95-titlebar"]::before { content: "Design Visualizer - Windows 95"; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }\n.dv-ornament[data-ornament="win95-titlebar"] svg { width: 52px; height: 16px; flex-shrink: 0; }',
  },
  {
    id: 'next-dock',
    name: 'NeXTSTEP Dock',
    placement: 'hero-badge',
    description:
      'A vertical NeXT dock of beveled grey tiles with a single blue selected tile. It is the 1990 workstation shelf, squared off and monochrome.',
    svgMarkup:
      '<svg viewBox="0 0 30 116" xmlns="http://www.w3.org/2000/svg"><rect x="1" y="1" width="28" height="114" rx="2" fill="#B8B8B8" stroke="#4A4A4A"/><g stroke="#4A4A4A"><rect x="5" y="6" width="20" height="20" fill="#E6E6E6"/><rect x="5" y="30" width="20" height="20" fill="#2A5DB0"/><rect x="5" y="54" width="20" height="20" fill="#E6E6E6"/><rect x="5" y="78" width="20" height="20" fill="#E6E6E6"/></g><path d="M9 16 H21 M9 40 H21 M9 64 H21 M9 88 H21" stroke="#666" stroke-width="2"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="next-dock"] { top: 14px; right: 14px; width: 30px; height: 116px; }\n.dv-ornament[data-ornament="next-dock"] svg { width: 30px; height: 116px; }',
  },
  {
    id: 'c64-cursor',
    name: 'Commodore 64 Cursor',
    placement: 'hero-badge',
    description:
      'A chunky pixel arrow and blinking block cursor in C64 border blue. Everything is snapped to an 8px grid with no anti-aliasing.',
    svgMarkup:
      '<svg viewBox="0 0 48 40" shape-rendering="crispEdges" xmlns="http://www.w3.org/2000/svg"><path d="M4 2 H8 V6 H12 V10 H16 V14 H20 V18 H16 V18 H16 V22 H12 V18 H8 V24 H4Z" fill="#7C70DA"/><rect x="30" y="22" width="12" height="12" fill="#7C70DA"/><rect x="2" y="30" width="44" height="4" fill="#7C70DA"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="c64-cursor"] { top: 12px; right: 14px; width: 48px; height: 40px; }\n.dv-ornament[data-ornament="c64-cursor"] svg { width: 48px; height: 40px; }',
  },
  {
    id: 'spectrum-ribbon',
    name: 'Spectrum Colour Ribbon',
    placement: 'hero-top-bar',
    description:
      'The ZX Spectrum rainbow stripe: red, yellow, green and cyan bars spanning the full width over a black keyline.',
    svgMarkup:
      '<svg viewBox="0 0 200 14" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg"><rect width="200" height="14" fill="#000000"/><rect y="2" width="50" height="3" fill="#D62828"/><rect x="50" y="2" width="50" height="3" fill="#F2C14E"/><rect x="100" y="2" width="50" height="3" fill="#3DDC84"/><rect x="150" y="2" width="50" height="3" fill="#2AA198"/><rect y="9" width="50" height="3" fill="#D62828"/><rect x="50" y="9" width="50" height="3" fill="#F2C14E"/><rect x="100" y="9" width="50" height="3" fill="#3DDC84"/><rect x="150" y="9" width="50" height="3" fill="#2AA198"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="spectrum-ribbon"] { top: 0; left: 0; right: 0; width: 100%; height: 14px; }\n.dv-ornament[data-ornament="spectrum-ribbon"] svg { width: 100%; height: 14px; }',
  },
  {
    id: 'breach-hex',
    name: 'Breach Protocol Hex',
    placement: 'hero-badge',
    description:
      'A hexagonal intrusion glyph with a scanning chevron and node ticks. The cyan linework reads as a hacking minigame overlay.',
    svgMarkup:
      '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><path d="M50 4 L90 27 V73 L50 96 L10 73 V27Z" fill="none" stroke="#00F0FF" stroke-width="2"/><path d="M50 18 L78 34 V66 L50 82 L22 66 V34Z" fill="none" stroke="#FF2A6D" stroke-width="1.6"/><circle cx="50" cy="50" r="10" fill="none" stroke="#00F0FF" stroke-width="2"/><g fill="#00F0FF"><rect x="48" y="6" width="4" height="8"/><rect x="48" y="86" width="4" height="8"/><rect x="6" y="48" width="8" height="4"/><rect x="86" y="48" width="8" height="4"/></g></svg>',
    cssRules:
      '.dv-ornament[data-ornament="breach-hex"] { top: 10px; right: 12px; width: 100px; height: 100px; opacity: 0.8; }\n.dv-ornament[data-ornament="breach-hex"] svg { width: 100px; height: 100px; }',
  },
  {
    id: 'metro-flourish',
    name: 'Frutiger Metro Flourish',
    placement: 'hero-edges',
    description:
      'A sweeping vector ribbon with translucent nodes, the 2008 “metro” illustration style. It wraps the edge of the composition like a screensaver bloom.',
    svgMarkup:
      '<svg viewBox="0 0 200 320" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg"><path d="M10 300 C80 240 30 180 100 130 C170 80 110 30 190 4" fill="none" stroke="#39B6E8" stroke-width="26" opacity="0.35"/><path d="M10 300 C80 240 30 180 100 130 C170 80 110 30 190 4" fill="none" stroke="#7AD7F0" stroke-width="8"/><g fill="#FFFFFF"><circle cx="100" cy="130" r="7"/><circle cx="160" cy="52" r="5"/><circle cx="42" cy="232" r="5"/></g></svg>',
    cssRules:
      '.dv-ornament[data-ornament="metro-flourish"] { right: 16px; top: 16px; width: 160px; height: 256px; opacity: 0.5; }\n.dv-ornament[data-ornament="metro-flourish"] svg { width: 160px; height: 256px; }',
  },
  {
    id: 'cde-pager',
    name: 'CDE Front Panel Pager',
    placement: 'hero-badge',
    description:
      'A Motif/CDE front-panel pager with a beveled trough and four square page buttons. The grey 3D chassis is deliberately unfashionable.',
    svgMarkup:
      '<svg viewBox="0 0 64 28" xmlns="http://www.w3.org/2000/svg"><rect x="1" y="1" width="62" height="26" fill="#B8B8B8" stroke="#4A4A4A" stroke-width="2"/><rect x="6" y="6" width="40" height="16" fill="#8A8A8A" stroke="#4A4A4A"/><g fill="#C8C8C8" stroke="#4A4A4A"><rect x="50" y="5" width="10" height="8"/><rect x="50" y="15" width="10" height="8"/></g><path d="M10 14 H42" stroke="#2A2A2A" stroke-width="2"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="cde-pager"] { top: 12px; right: 14px; width: 64px; height: 28px; }\n.dv-ornament[data-ornament="cde-pager"] svg { width: 64px; height: 28px; }',
  },
  {
    id: 'nokia-bars',
    name: 'Nokia Signal Bars',
    placement: 'hero-badge',
    description:
      'The monochrome LCD signal ladder and battery pill from a Nokia 3310. Chunky pixels and a segmented outline sell the 84×48 display.',
    svgMarkup:
      '<svg viewBox="0 0 64 24" shape-rendering="crispEdges" xmlns="http://www.w3.org/2000/svg"><rect x="1" y="1" width="40" height="22" fill="#C7D3B8" stroke="#2F3A2A"/><g fill="#2F3A2A"><rect x="5" y="15" width="5" height="5"/><rect x="12" y="12" width="5" height="8"/><rect x="19" y="9" width="5" height="11"/><rect x="26" y="6" width="5" height="14"/><rect x="33" y="4" width="4" height="16"/></g><rect x="44" y="4" width="18" height="16" fill="none" stroke="#2F3A2A" stroke-width="2"/><rect x="46" y="6" width="11" height="12" fill="#2F3A2A"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="nokia-bars"] { top: 12px; right: 14px; width: 64px; height: 24px; }\n.dv-ornament[data-ornament="nokia-bars"] svg { width: 64px; height: 24px; }',
  },
  {
    id: 'kbd-shortcut',
    name: 'Keyboard Shortcut Keys',
    placement: 'hero-badge',
    description:
      'A trio of dark keycaps with a command glyph and a hairline border. The caps are rendered like the Linear command palette affordance.',
    svgMarkup:
      '<svg viewBox="0 0 100 28" xmlns="http://www.w3.org/2000/svg"><g fill="#1B1B1F" stroke="#3A3A42" stroke-width="1.5"><rect x="1" y="4" width="26" height="20" rx="5"/><rect x="33" y="4" width="26" height="20" rx="5"/><rect x="65" y="4" width="34" height="20" rx="5"/></g><path d="M9 14 H19 M14 9 V19" stroke="#B9B9C6" stroke-width="1.6"/><path d="M41 14 H51 M41 18 H51" stroke="#B9B9C6" stroke-width="1.6"/><circle cx="79" cy="14" r="3.4" fill="none" stroke="#B9B9C6" stroke-width="1.6"/><path d="M74 14 H84" stroke="#B9B9C6" stroke-width="1.2"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="kbd-shortcut"] { top: 14px; right: 16px; width: 100px; height: 28px; }\n.dv-ornament[data-ornament="kbd-shortcut"] svg { width: 100px; height: 28px; }',
  },
  {
    id: 'm3-pill-cluster',
    name: 'Material 3 Pill Cluster',
    placement: 'hero-badge',
    description:
      'A cluster of tonal Material 3 pills with a primary filled pill and two outlined companions. Generous radii and soft tonal surfaces are the whole point.',
    svgMarkup:
      '<svg viewBox="0 0 132 28" xmlns="http://www.w3.org/2000/svg"><rect x="1" y="4" width="54" height="20" rx="10" fill="#6750A4"/><rect x="61" y="4" width="34" height="20" rx="10" fill="#EADDFF" stroke="#79747E"/><rect x="101" y="4" width="30" height="20" rx="10" fill="none" stroke="#79747E"/><g fill="#FFFFFF"><rect x="12" y="12" width="32" height="4" rx="2"/></g><rect x="70" y="12" width="16" height="4" rx="2" fill="#6750A4"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="m3-pill-cluster"] { top: 12px; right: 14px; width: 132px; height: 28px; }\n.dv-ornament[data-ornament="m3-pill-cluster"] svg { width: 132px; height: 28px; }',
  },
  {
    id: 'mica-accent-pill',
    name: 'Fluent Mica Accent Pill',
    placement: 'hero-badge',
    description:
      'A Windows 11 Mica accent pill with a soft inner highlight and hairline stroke. It reads as a control that floats on a translucent material.',
    svgMarkup:
      '<svg viewBox="0 0 120 30" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="mica-g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF" stop-opacity="0.35"/><stop offset="1" stop-color="#FFFFFF" stop-opacity="0.06"/></linearGradient></defs><rect x="1" y="4" width="118" height="22" rx="11" fill="#0067C0" stroke="#8AB4D9"/><rect x="3" y="6" width="114" height="9" rx="5" fill="url(#mica-g)"/><rect x="14" y="13" width="46" height="4" rx="2" fill="#FFFFFF"/><rect x="70" y="13" width="34" height="4" rx="2" fill="#BFD9F2"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="mica-accent-pill"] { top: 12px; right: 14px; width: 120px; height: 30px; }\n.dv-ornament[data-ornament="mica-accent-pill"] svg { width: 120px; height: 30px; }',
  },
];
