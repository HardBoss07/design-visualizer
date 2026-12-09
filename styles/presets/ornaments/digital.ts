import type { PresetOrnament } from '@/types/theme';

export const DIGITAL_ORNAMENTS: readonly PresetOrnament[] = [
  {
    id: 'traffic-lights',
    name: 'Mac OS X Aqua Title Bar',
    placement: 'window-bar',
    description:
      'A full-width glossy Aqua window titlebar with red, amber and green traffic-light controls pinned on the left and a centred Lucida Grande window title.',
    svgMarkup:
      '<svg viewBox="0 0 54 16" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg"><g stroke="rgba(0,0,0,0.32)" stroke-width="1"><circle cx="8" cy="8" r="6" fill="#FF5F57"/><circle cx="25" cy="8" r="6" fill="#FEBC2E"/><circle cx="42" cy="8" r="6" fill="#28C840"/></g><g fill="#FFFFFF" opacity="0.72"><ellipse cx="6.5" cy="5.5" rx="2.2" ry="1.3"/><ellipse cx="23.5" cy="5.5" rx="2.2" ry="1.3"/><ellipse cx="40.5" cy="5.5" rx="2.2" ry="1.3"/></g></svg>',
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
      '<svg viewBox="0 0 52 16" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg"><g fill="#C0C0C0" stroke="#000000" stroke-width="1"><rect x="1" y="1" width="15" height="14"/><rect x="18" y="1" width="15" height="14"/><rect x="36" y="1" width="15" height="14"/></g><path d="M2 14 V2 H15 M19 14 V2 H32 M37 14 V2 H50" fill="none" stroke="#FFFFFF" stroke-width="1"/><path d="M5 11 H11 M22 4 H29 V11 H22 Z M22 5.5 H29 M40 4 L47 11 M47 4 L40 11" fill="none" stroke="#000000" stroke-width="1.4"/></svg>',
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
      '<svg viewBox="0 0 200 14" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg"><rect width="200" height="14" fill="#000000"/><path d="M110 14 L124 0 H142 L128 14 Z" fill="#D62828"/><path d="M128 14 L142 0 H160 L146 14 Z" fill="#F2C14E"/><path d="M146 14 L160 0 H178 L164 14 Z" fill="#3DDC84"/><path d="M164 14 L178 0 H196 L182 14 Z" fill="#2AA198"/></svg>',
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
      '<svg viewBox="0 0 160 256" xmlns="http://www.w3.org/2000/svg"><path d="M12 244 C78 196 24 144 88 102 C148 64 96 22 152 6" fill="none" stroke="#39B6E8" stroke-width="24" opacity="0.32" stroke-linecap="round"/><path d="M12 244 C78 196 24 144 88 102 C148 64 96 22 152 6" fill="none" stroke="#0284C7" stroke-width="7" stroke-linecap="round"/><path d="M36 250 C96 206 54 156 112 118 C154 90 128 50 156 34" fill="none" stroke="#84CC16" stroke-width="5" opacity="0.7" stroke-linecap="round"/><g fill="#FFFFFF" stroke="#0284C7" stroke-width="2"><circle cx="88" cy="102" r="6"/><circle cx="134" cy="42" r="4.5"/><circle cx="44" cy="194" r="4.5"/></g><circle cx="112" cy="118" r="4" fill="#84CC16"/></svg>',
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
      '<svg viewBox="0 0 64 28" xmlns="http://www.w3.org/2000/svg"><rect x="1" y="1" width="62" height="26" fill="#AEB2B8" stroke="#3E4147" stroke-width="1.5"/><path d="M2 26 V2 H62" fill="none" stroke="#E5E7EB" stroke-width="1.5"/><g stroke="#3E4147" stroke-width="1"><rect x="5" y="5" width="12" height="8" fill="#6A89A7"/><rect x="19" y="5" width="12" height="8" fill="#C4C7CC"/><rect x="5" y="15" width="12" height="8" fill="#C4C7CC"/><rect x="19" y="15" width="12" height="8" fill="#C4C7CC"/></g><rect x="35" y="5" width="24" height="18" fill="#8C9096" stroke="#3E4147"/><path d="M39 10 H55 M39 14 H51 M39 18 H53" stroke="#1F2937" stroke-width="1.5"/></svg>',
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
    name: 'Command Palette Field',
    placement: 'hero-badge',
    description:
      'A Linear-style command palette: focused violet search field with a magnifier, placeholder bar and a return keycap.',
    svgMarkup:
      '<svg viewBox="0 0 112 30" xmlns="http://www.w3.org/2000/svg"><rect x="1" y="3" width="110" height="24" rx="8" fill="#141419" stroke="#8B7CF6" stroke-width="1.5"/><circle cx="20" cy="15" r="5" fill="none" stroke="#8B7CF6" stroke-width="2"/><path d="M24 19 L29 24" stroke="#8B7CF6" stroke-width="2" stroke-linecap="round"/><rect x="38" y="13" width="38" height="4" rx="2" fill="#5A5A6E"/><rect x="83" y="8" width="18" height="14" rx="4" fill="#1D1D24" stroke="#2A2A33"/><path d="M88 15 H96 M93 12 L96 15 L93 18" fill="none" stroke="#B9B0FF" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="kbd-shortcut"] { top: 14px; right: 16px; width: 112px; height: 30px; }\n.dv-ornament[data-ornament="kbd-shortcut"] svg { width: 112px; height: 30px; }',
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
  {
    id: 'teletext-header',
    name: 'Ceefax Mosaic Header',
    placement: 'hero-top-bar',
    description:
      'Eight-color SAA5050 teletext mosaic blocks spanning the top channel bar in primary red, yellow, cyan, green, and magenta.',
    svgMarkup:
      '<svg viewBox="0 0 240 10" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg"><rect width="240" height="10" fill="#000000"/><g><rect x="0" y="0" width="12" height="5" fill="#FF0000"/><rect x="12" y="5" width="12" height="5" fill="#FF0000"/><rect x="24" y="0" width="24" height="10" fill="#FFFF00"/><rect x="48" y="0" width="12" height="5" fill="#00FF00"/><rect x="60" y="5" width="12" height="5" fill="#00FF00"/><rect x="72" y="0" width="24" height="10" fill="#00FFFF"/><rect x="96" y="0" width="12" height="5" fill="#FF00FF"/><rect x="108" y="5" width="12" height="5" fill="#FF00FF"/><rect x="120" y="0" width="24" height="10" fill="#FFFFFF"/></g><text x="194" y="8.5" font-family="ui-monospace, monospace" font-size="9" font-weight="700" fill="#00FF00" text-anchor="middle">P100 CEEFAX</text></svg>',
    cssRules:
      '.dv-ornament[data-ornament="teletext-header"] { top: 0; left: 0; right: 0; width: 100%; height: 10px; }\n.dv-ornament[data-ornament="teletext-header"] svg { width: 100%; height: 10px; }',
  },
  {
    id: 'vhs-osd-play',
    name: 'VHS Tracking OSD',
    placement: 'hero-badge',
    description:
      'A camcorder on-screen display bound to the preset palette: inset-black panel, red play cue, tape-speed ticks and a scanline tracking band.',
    svgMarkup:
      '<svg viewBox="0 0 96 32" xmlns="http://www.w3.org/2000/svg"><rect x="1" y="1" width="94" height="30" rx="2" fill="var(--ds-bg-inset)" stroke="var(--ds-border-color)" stroke-width="1.5"/><path d="M10 8 L26 16 L10 24 Z" fill="var(--ds-accent-primary)"/><g fill="var(--ds-text-primary)"><rect x="34" y="9" width="40" height="3"/><rect x="34" y="15" width="28" height="3"/><rect x="34" y="21" width="46" height="3"/></g><circle cx="86" cy="9" r="3" fill="var(--ds-accent-highlight)"/><rect x="82" y="19" width="8" height="6" fill="var(--ds-accent-secondary)"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="vhs-osd-play"] { top: 14px; right: 16px; width: 96px; height: 32px; }\n.dv-ornament[data-ornament="vhs-osd-play"]::after { content: ""; position: absolute; inset: 0; background: repeating-linear-gradient(0deg, transparent 0 2px, rgba(0, 0, 0, 0.28) 2px 3px); pointer-events: none; }\n.dv-ornament[data-ornament="vhs-osd-play"] svg { width: 96px; height: 32px; }',
  },
  {
    id: 'msdos-menubar',
    name: 'MS-DOS Edit Menu Bar',
    placement: 'window-bar',
    description:
      'Full-width MS-DOS 5.0 silver menu bar over cobalt screen chrome with highlighted accelerator key ticks.',
    svgMarkup:
      '<svg viewBox="0 0 60 16" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg"><rect x="1" y="1" width="58" height="14" fill="#AAAAAA" stroke="#000000" stroke-width="1"/><rect x="4" y="3" width="18" height="10" fill="#0000AA"/><text x="13" y="11" font-family="ui-monospace, monospace" font-size="8" font-weight="700" fill="#FFFF55" text-anchor="middle">F1</text><text x="39" y="11" font-family="ui-monospace, monospace" font-size="8" font-weight="700" fill="#AA0000" text-anchor="middle">ESC</text></svg>',
    cssRules:
      '.dv-ornament[data-ornament="msdos-menubar"] { height: 24px; padding: 0 12px; background: #AAAAAA; border-bottom: 2px solid #000000; color: #000000; font-family: "IBM Plex Mono", monospace; font-size: 12px; font-weight: 700; }\n.dv-ornament[data-ornament="msdos-menubar"]::before { content: "File   Edit   Search   View   Options   Help"; white-space: nowrap; }\n.dv-ornament[data-ornament="msdos-menubar"] svg { width: 60px; height: 16px; flex-shrink: 0; }',
  },
  {
    id: 'amiga-titlebar',
    name: 'Amiga Workbench 1.3 Bar',
    placement: 'window-bar',
    description:
      'Top Workbench strip in cobalt blue and cream with iconic depth-arrangement gadgets.',
    svgMarkup:
      '<svg viewBox="0 0 54 16" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg"><rect x="1" y="1" width="22" height="14" fill="#FFFFFF" stroke="#0055AA" stroke-width="2"/><rect x="5" y="4" width="8" height="6" fill="#FF8800"/><rect x="10" y="7" width="9" height="6" fill="#0055AA"/><rect x="29" y="1" width="24" height="14" fill="#FFFFFF" stroke="#0055AA" stroke-width="2"/><rect x="34" y="4" width="14" height="8" fill="#0055AA"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="amiga-titlebar"] { height: 26px; padding: 0 10px; background: #FFFFFF; border-bottom: 2px solid #0055AA; color: #0055AA; font-family: "Silkscreen", monospace; font-size: 11px; font-weight: 700; }\n.dv-ornament[data-ornament="amiga-titlebar"]::before { content: "Workbench 1.3  -  68000 RAM"; white-space: nowrap; }\n.dv-ornament[data-ornament="amiga-titlebar"] svg { width: 54px; height: 16px; flex-shrink: 0; }',
  },
  {
    id: 'gameboy-bezel-led',
    name: 'DMG LCD Status Bezel',
    placement: 'hero-edges',
    description:
      'A DMG screen strip drawn entirely from the preset palette: olive LCD, dark signal bars, battery cells, power LED and the two racing pinstripes.',
    svgMarkup:
      '<svg viewBox="0 0 120 28" xmlns="http://www.w3.org/2000/svg"><rect x="1" y="1" width="118" height="26" rx="3" fill="var(--ds-bg-surface)" stroke="var(--ds-border-color)" stroke-width="2"/><rect x="6" y="5" width="74" height="18" fill="var(--ds-bg-page)" stroke="var(--ds-accent-primary)" stroke-width="1.5"/><g fill="var(--ds-accent-primary)"><rect x="11" y="15" width="4" height="5"/><rect x="17" y="12" width="4" height="8"/><rect x="23" y="9" width="4" height="11"/><rect x="29" y="6" width="4" height="14"/></g><rect x="48" y="8" width="22" height="11" fill="none" stroke="var(--ds-accent-primary)" stroke-width="1.5"/><rect x="50" y="10" width="12" height="7" fill="var(--ds-accent-primary)"/><rect x="70" y="11" width="3" height="5" fill="var(--ds-accent-primary)"/><circle cx="96" cy="10" r="3.5" fill="var(--ds-danger)"/><path d="M88 19 H116" stroke="var(--ds-accent-secondary)" stroke-width="2"/><path d="M88 23 H108" stroke="var(--ds-accent-primary)" stroke-width="1.5"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="gameboy-bezel-led"] { top: 12px; right: 14px; width: 120px; height: 28px; }\n.dv-ornament[data-ornament="gameboy-bezel-led"] svg { width: 120px; height: 28px; }',
  },
  {
    id: 'winamp-eq-bar',
    name: 'Winamp Spectrum Analyzer',
    placement: 'hero-badge',
    description:
      'Nine-band classic green, amber, and red peak spectrum analyzer housed in brushed slate.',
    svgMarkup:
      '<svg viewBox="0 0 108 32" xmlns="http://www.w3.org/2000/svg"><rect x="1" y="1" width="106" height="30" fill="#11131A" stroke="#475569" stroke-width="1.5"/><g fill="#22C55E"><rect x="8" y="16" width="8" height="11"/><rect x="19" y="12" width="8" height="15"/><rect x="30" y="18" width="8" height="9"/><rect x="41" y="10" width="8" height="17"/><rect x="52" y="14" width="8" height="13"/><rect x="63" y="20" width="8" height="7"/><rect x="74" y="13" width="8" height="14"/><rect x="85" y="17" width="8" height="10"/></g><g fill="#FACC15"><rect x="19" y="8" width="8" height="3"/><rect x="41" y="6" width="8" height="3"/><rect x="74" y="9" width="8" height="3"/></g><rect x="41" y="3" width="8" height="2" fill="#EF4444"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="winamp-eq-bar"] { top: 12px; right: 14px; width: 108px; height: 32px; }\n.dv-ornament[data-ornament="winamp-eq-bar"] svg { width: 108px; height: 32px; }',
  },
  {
    id: 'templeos-sprite-bar',
    name: 'VGA 16-Color Frame Bar',
    placement: 'hero-top-bar',
    description: 'Classic 640x480 16-color VGA palette strip echoing TempleOS window chrome.',
    svgMarkup:
      '<svg viewBox="0 0 160 10" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg"><rect width="160" height="10" fill="#0000AA"/><rect x="2" y="2" width="156" height="6" fill="none" stroke="#55FFFF" stroke-width="1"/><g fill="#FFFF55"><rect x="12" y="4" width="16" height="2"/><rect x="44" y="4" width="16" height="2"/><rect x="100" y="4" width="16" height="2"/><rect x="132" y="4" width="16" height="2"/></g><path d="M80 1 V9 M76 4 H84" stroke="#FFFFFF" stroke-width="1.6"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="templeos-sprite-bar"] { top: 0; left: 0; right: 0; width: 100%; height: 10px; }\n.dv-ornament[data-ornament="templeos-sprite-bar"] svg { width: 100%; height: 10px; }',
  },
  {
    id: 'aero-glass-orb',
    name: 'Aero Specular Glass Orb',
    placement: 'hero-badge',
    description:
      'Glossy translucent sapphire dome with curved specular reflection crescent inspired by Windows Vista/7 Aero.',
    svgMarkup:
      '<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><defs><radialGradient id="aero-g" cx="0.5" cy="0.35" r="0.65"><stop offset="0" stop-color="#E0F7FF"/><stop offset="0.45" stop-color="#22A7E8"/><stop offset="1" stop-color="#0B4F8A"/></radialGradient></defs><circle cx="24" cy="24" r="21" fill="url(#aero-g)" stroke="#FFFFFF" stroke-width="2"/><path d="M10 18 Q24 8 38 18 Q24 14 10 18Z" fill="#FFFFFF" opacity="0.72"/><rect x="15" y="15" width="8" height="8" rx="1" fill="#FFFFFF" opacity="0.88"/><rect x="25" y="15" width="8" height="8" rx="1" fill="#FFFFFF" opacity="0.72"/><rect x="15" y="25" width="8" height="8" rx="1" fill="#FFFFFF" opacity="0.72"/><rect x="25" y="25" width="8" height="8" rx="1" fill="#FFFFFF" opacity="0.88"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="aero-glass-orb"] { top: 12px; right: 14px; width: 48px; height: 48px; }\n.dv-ornament[data-ornament="aero-glass-orb"] svg { width: 48px; height: 48px; }',
  },
  {
    id: 'xerox-star-window',
    name: 'Xerox 8010 Star Titlebar',
    placement: 'window-bar',
    description:
      '1981 Xerox Star solid black window header bar with inverted white document icon and crisp corner control boxes.',
    svgMarkup:
      '<svg viewBox="0 0 36 16" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg"><rect x="1" y="2" width="14" height="12" fill="#FFFFFF"/><rect x="19" y="2" width="14" height="12" fill="#FFFFFF"/><path d="M5 6 H11 M5 9 H11 M23 5 L29 11 M29 5 L23 11" stroke="#000000" stroke-width="1.5"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="xerox-star-window"] { height: 24px; padding: 0 8px; background: #111111; border-bottom: 1px solid #000000; color: #FFFFFF; font-family: "IBM Plex Sans", sans-serif; font-size: 11px; font-weight: 700; }\n.dv-ornament[data-ornament="xerox-star-window"]::before { content: "Star 8010 Desktop  -  Folder"; white-space: nowrap; }\n.dv-ornament[data-ornament="xerox-star-window"] svg { width: 36px; height: 16px; flex-shrink: 0; }',
  },
  {
    id: 'terminal-prompt-bar',
    name: 'Tmux Session Status Bar',
    placement: 'window-bar',
    description:
      'Monochrome green phosphor tmux status strip pinning session index and active shell window.',
    svgMarkup:
      '<svg viewBox="0 0 40 16" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg"><rect x="1" y="2" width="38" height="12" rx="1.5" fill="#14532D" stroke="#22C55E" stroke-width="1"/><path d="M7 5 L12 8 L7 11" fill="none" stroke="#4ADE80" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><rect x="15" y="10" width="7" height="1.8" fill="#4ADE80"/><rect x="28" y="4" width="8" height="8" rx="1" fill="#22C55E"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="terminal-prompt-bar"] { height: 24px; padding: 0 12px; background: #0B140E; border-bottom: 1px solid #1E3A2A; color: #4ADE80; font-family: "JetBrains Mono", monospace; font-size: 11px; font-weight: 600; }\n.dv-ornament[data-ornament="terminal-prompt-bar"]::before { content: "[0] 1:zsh*  |  pts/0  |  utf-8"; white-space: nowrap; }\n.dv-ornament[data-ornament="terminal-prompt-bar"] svg { width: 40px; height: 16px; flex-shrink: 0; }',
  },
  {
    id: 'apple-dock',
    name: 'Floating App Dock',
    placement: 'stage-margin',
    description:
      'A frosted rounded-rectangle dock of colorful app tiles with a single running-indicator dot.',
    svgMarkup:
      '<svg viewBox="0 0 214 52" xmlns="http://www.w3.org/2000/svg"><rect x="1" y="8" width="212" height="42" rx="14" fill="rgba(255,255,255,0.28)" stroke="rgba(255,255,255,0.5)"/><g stroke="rgba(0,0,0,0.14)"><rect x="14" y="14" width="30" height="30" rx="8" fill="#38BDF8"/><rect x="53" y="14" width="30" height="30" rx="8" fill="#0EA5E9"/><rect x="92" y="14" width="30" height="30" rx="8" fill="#FB7185"/><rect x="131" y="14" width="30" height="30" rx="8" fill="#1E293B"/><rect x="170" y="14" width="30" height="30" rx="8" fill="#6366F1"/></g><path d="M23 23 V26 M35 23 V26 M22 33 Q29 38 36 33" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round"/><circle cx="68" cy="29" r="9" fill="none" stroke="#FFFFFF" stroke-width="1.6"/><path d="M68 23 L71 29 L68 35 L65 29 Z" fill="#FFFFFF"/><path d="M103 35 V24 L113 22 V33" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="101" cy="35" r="2.2" fill="#FFFFFF"/><circle cx="111" cy="33" r="2.2" fill="#FFFFFF"/><path d="M138 24 L144 29 L138 34 M146 34 H154" fill="none" stroke="#4ADE80" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><rect x="176" y="23" width="18" height="12" rx="2" fill="none" stroke="#FFFFFF" stroke-width="1.6"/><path d="M176 24 L185 30 L194 24" fill="none" stroke="#FFFFFF" stroke-width="1.6"/><circle cx="29" cy="47" r="1.7" fill="#FFFFFF"/><circle cx="107" cy="47" r="1.7" fill="#FFFFFF"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="apple-dock"] { bottom: 8px; left: 50%; width: 214px; height: 52px; transform: translateX(-50%); }\n.dv-ornament[data-ornament="apple-dock"] svg { width: 214px; height: 52px; }',
  },
  {
    id: 'mac-pixel-cursor',
    name: 'Macintosh Pixel Cursor',
    placement: 'hero-badge',
    description:
      'The original 1-bit Macintosh arrow pointer with its hard black outline and white fill.',
    svgMarkup:
      '<svg viewBox="0 0 24 30" xmlns="http://www.w3.org/2000/svg"><path d="M2 2 V24 L8 18 L12 28 L16 26 L12 16 H20 Z" fill="#FFFFFF" stroke="#111111" stroke-width="2" stroke-linejoin="miter"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="mac-pixel-cursor"] { top: 14px; right: 16px; width: 24px; height: 30px; }\n.dv-ornament[data-ornament="mac-pixel-cursor"] svg { width: 24px; height: 30px; }',
  },
  {
    id: 'metro-tile-grid',
    name: 'Metro Live Tile Grid',
    placement: 'hero-badge',
    description:
      'A 2x2 cluster of flat Windows Metro live tiles in cyan, magenta, lime and amber, set flush without gaps.',
    svgMarkup:
      '<svg viewBox="0 0 76 76" xmlns="http://www.w3.org/2000/svg"><rect x="2" y="2" width="46" height="34" fill="#00A4EF"/><rect x="52" y="2" width="22" height="34" fill="#F65314"/><rect x="2" y="40" width="22" height="34" fill="#7CBB00"/><rect x="28" y="40" width="46" height="34" fill="#FFB900"/><g fill="#FFFFFF" opacity="0.92"><rect x="8" y="26" width="18" height="3"/><rect x="57" y="26" width="10" height="3"/><rect x="7" y="64" width="10" height="3"/><rect x="34" y="64" width="20" height="3"/></g><circle cx="15" cy="14" r="4" fill="none" stroke="#FFFFFF" stroke-width="1.8"/><path d="M60 12 L66 16 L60 20 Z" fill="#FFFFFF"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="metro-tile-grid"] { top: 12px; right: 14px; width: 76px; height: 76px; }\n.dv-ornament[data-ornament="metro-tile-grid"] svg { width: 76px; height: 76px; }',
  },
  {
    id: 'command-palette',
    name: 'Command Palette Overlay',
    placement: 'hero-badge',
    description:
      'A floating search palette with a magnifier glyph, two selected rows and a right-aligned ⌘K shortcut chip.',
    svgMarkup:
      '<svg viewBox="0 0 220 76" xmlns="http://www.w3.org/2000/svg"><rect x="1" y="1" width="218" height="74" rx="8" fill="rgba(24,24,27,0.92)" stroke="rgba(255,255,255,0.18)"/><circle cx="22" cy="22" r="6" fill="none" stroke="#A1A1AA" stroke-width="1.6"/><path d="M26 26 L31 31" stroke="#A1A1AA" stroke-width="1.6"/><rect x="42" y="17" width="90" height="7" rx="3.5" fill="rgba(255,255,255,0.28)"/><g fill="rgba(255,255,255,0.1)"><rect x="10" y="38" width="200" height="14" rx="4"/><rect x="10" y="56" width="200" height="12" rx="4"/></g><rect x="18" y="42" width="60" height="5" rx="2.5" fill="rgba(255,255,255,0.5)"/><rect x="18" y="60" width="44" height="4" rx="2" fill="rgba(255,255,255,0.35)"/><rect x="188" y="41" width="18" height="10" rx="3" fill="none" stroke="rgba(255,255,255,0.4)"/><path d="M192 44 H202 M192 47 H202" stroke="rgba(255,255,255,0.6)" stroke-width="1"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="command-palette"] { top: 10px; right: 12px; width: 220px; height: 76px; opacity: 0.95; }\n.dv-ornament[data-ornament="command-palette"] svg { width: 220px; height: 76px; }',
  },
];
