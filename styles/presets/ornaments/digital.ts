import type { PresetOrnament } from '@/types/theme';

export const DIGITAL_ORNAMENTS: readonly PresetOrnament[] = [
  {
    id: 'traffic-lights',
    name: 'Mac OS X Aqua Title Bar',
    placement: 'window-bar',
    description: 'Mac OS X Tiger Aqua traffic-light controls on a brushed-metal title bar strip.',
    svgMarkup:
      '<svg viewBox="0 0 54 16" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="dv-ornament-aqua-red" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FF8A80"/><stop offset="1" stop-color="#D83A2F"/></linearGradient><linearGradient id="dv-ornament-aqua-yellow" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFD57A"/><stop offset="1" stop-color="#D89A1A"/></linearGradient><linearGradient id="dv-ornament-aqua-green" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8AF28A"/><stop offset="1" stop-color="#1FA834"/></linearGradient></defs><g stroke="rgba(0,0,0,0.34)" stroke-width="0.9"><circle cx="8" cy="8" r="6" fill="url(#dv-ornament-aqua-red)"/><circle cx="25" cy="8" r="6" fill="url(#dv-ornament-aqua-yellow)"/><circle cx="42" cy="8" r="6" fill="url(#dv-ornament-aqua-green)"/></g><g fill="#FFFFFF" opacity="0.78"><ellipse cx="8" cy="5.3" rx="3" ry="1.6"/><ellipse cx="25" cy="5.3" rx="3" ry="1.6"/><ellipse cx="42" cy="5.3" rx="3" ry="1.6"/></g><g fill="#FFFFFF" opacity="0.28"><ellipse cx="8" cy="11.3" rx="2.6" ry="1.1"/><ellipse cx="25" cy="11.3" rx="2.6" ry="1.1"/><ellipse cx="42" cy="11.3" rx="2.6" ry="1.1"/></g></svg>',
    cssRules:
      '.dv-ornament[data-ornament="traffic-lights"] { height: 28px; padding: 0 14px; background: linear-gradient(180deg, #F5F7FA 0%, #D8E1EC 100%); border-bottom: 1px solid #9DB6CC; box-shadow: inset 0 1px 0 rgba(255,255,255,0.9), 0 1px 3px rgba(27,42,58,0.14); color: #1B2A3A; font-family: "Lucida Grande", "Segoe UI", sans-serif; font-size: 12px; font-weight: 700; }\n.dv-ornament[data-ornament="traffic-lights"]::before { content: "Design Visualizer"; position: absolute; left: 50%; transform: translateX(-50%); white-space: nowrap; }\n.dv-ornament[data-ornament="traffic-lights"] svg { width: 54px; height: 16px; flex-shrink: 0; }',
  },
  {
    id: 'win95-titlebar',
    name: 'Windows 95 Title Bar',
    placement: 'window-bar',
    description: 'Classic Win95 title bar strip with navy gradient and 3D beveled window controls.',
    svgMarkup:
      '<svg viewBox="0 0 52 16" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg"><g fill="#C0C0C0" stroke="#000000" stroke-width="1"><rect x="1" y="1" width="15" height="14"/><rect x="18" y="1" width="15" height="14"/><rect x="36" y="1" width="15" height="14"/></g><path d="M2 14 V2 H15 M19 14 V2 H32 M37 14 V2 H50" fill="none" stroke="#FFFFFF" stroke-width="1"/><path d="M15 2 V14 H2 M32 2 V14 H19 M50 2 V14 H37" fill="none" stroke="#808080" stroke-width="1"/><path d="M5 11 H11 M22 4 H29 V11 H22 Z M22 5.5 H29 M40 4 L47 11 M47 4 L40 11" fill="none" stroke="#000000" stroke-width="1.4"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="win95-titlebar"] { height: 26px; padding: 0 6px 0 10px; background: linear-gradient(90deg, #000080 0%, #1084D0 100%); border-bottom: 2px solid #000000; box-shadow: inset 0 1px 0 #FFFFFF, inset 0 -1px 0 #808080; color: #FFFFFF; font-family: "Tahoma", "Segoe UI", sans-serif; font-size: 11px; font-weight: 700; letter-spacing: 0.01em; }\n.dv-ornament[data-ornament="win95-titlebar"]::before { content: "Design Visualizer - Windows 95"; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }\n.dv-ornament[data-ornament="win95-titlebar"] svg { width: 52px; height: 16px; flex-shrink: 0; }',
  },
  {
    id: 'next-dock',
    name: 'NeXTSTEP Dock',
    placement: 'stage-margin',
    description:
      'A vertical NeXTSTEP dock column with chiseled tiles and pixel app motifs, placed at the stage margin.',
    svgMarkup:
      '<svg viewBox="0 0 44 160" xmlns="http://www.w3.org/2000/svg"><rect width="44" height="160" fill="#9A9A9A"/><g fill="#D8D8D8" stroke="#5A5A5A" stroke-width="1"><rect x="4" y="6" width="36" height="32"/><rect x="4" y="44" width="36" height="32"/><rect x="4" y="82" width="36" height="32" fill="#5577AA"/><rect x="4" y="120" width="36" height="32"/></g><g fill="none" stroke="#2E2E2E" stroke-width="1.2"><rect x="12" y="14" width="20" height="14" rx="1"/><path d="M16 20 H28 M16 24 H24"/><rect x="14" y="52" width="16" height="16"/><path d="M18 56 L26 64 M26 56 L18 64"/><rect x="12" y="92" width="20" height="12" rx="1"/><path d="M12 96 L22 101 L32 96"/><path d="M18 130 L22 126 L26 130 L22 134 Z"/></g></svg>',
    cssRules:
      '.dv-ornament[data-ornament="next-dock"] { top: 24px; left: 12px; width: 44px; height: 160px; }\n.dv-ornament[data-ornament="next-dock"] svg { width: 44px; height: 160px; }',
  },
  {
    id: 'c64-cursor',
    name: 'Commodore 64 Cursor',
    placement: 'hero-badge',
    description:
      'A Commodore 64 READY prompt badge with pixel pointer and blinking block cursor, crisp-edged.',
    svgMarkup:
      '<svg viewBox="0 0 72 36" shape-rendering="crispEdges" xmlns="http://www.w3.org/2000/svg"><rect width="72" height="36" fill="#352879"/><rect x="2" y="2" width="68" height="32" fill="#6C5EB5"/><g fill="#A8A0E8"><rect x="8" y="10" width="4" height="2"/><rect x="8" y="12" width="2" height="6"/><rect x="10" y="14" width="2" height="2"/><rect x="12" y="12" width="2" height="6"/><rect x="14" y="10" width="2" height="2"/><rect x="16" y="10" width="2" height="8"/><rect x="20" y="10" width="6" height="2"/><rect x="20" y="14" width=\"4\" height=\"2\"/><rect x=\"20\" y=\"18\" width=\"6\" height=\"2\"/><rect x=\"20\" y=\"10\" width=\"2\" height=\"8\"/><rect x=\"28\" y=\"10\" width=\"2\" height=\"8\"/><rect x=\"30\" y=\"10\" width=\"4\" height=\"2\"/><rect x=\"34\" y=\"10\" width=\"2\" height=\"8\"/><rect x=\"30\" y=\"14\" width=\"4\" height=\"2\"/><rect x=\"38\" y=\"10\" width=\"2\" height=\"8\"/><rect x=\"40\" y=\"10\" width=\"4\" height=\"2\"/><rect x=\"40\" y=\"18\" width=\"4\" height=\"2\"/><rect x=\"44\" y=\"10\" width=\"2\" height=\"8\"/><rect x=\"48\" y=\"10\" width=\"2\" height=\"4\"/><rect x=\"50\" y=\"14\" width=\"2\" height=\"2\"/><rect x=\"52\" y=\"16\" width=\"2\" height=\"2\"/><rect x=\"54\" y=\"10\" width=\"2\" height=\"4\"/></g><rect x="8" y="22" width="8" height="8" fill="#A8A0E8"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="c64-cursor"] { top: 10px; right: 10px; width: 72px; height: 36px; }\n.dv-ornament[data-ornament="c64-cursor"] svg { width: 72px; height: 36px; }',
  },
  {
    id: 'spectrum-ribbon',
    name: 'Spectrum Colour Ribbon',
    placement: 'hero-top-bar',
    description: 'ZX Spectrum rainbow ribbon in classic bright 1-bit RGB primaries on black.',
    svgMarkup:
      '<svg viewBox="0 0 240 8" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg"><rect width="240" height="8" fill="#000000"/><g transform="skewX(-45)"><rect x="20" y="0" width="20" height="8" fill="#FF0000"/><rect x="40" y="0" width="20" height="8" fill="#FFFF00"/><rect x="60" y="0" width="20" height="8" fill="#00FF00"/><rect x="80" y="0" width="20" height="8" fill="#00FFFF"/></g></svg>',
    cssRules:
      '.dv-ornament[data-ornament="spectrum-ribbon"] { top: 0; left: 0; right: 0; width: 100%; height: 8px; }\n.dv-ornament[data-ornament="spectrum-ribbon"] svg { width: 100%; height: 8px; display: block; }',
  },
  {
    id: 'breach-hex',
    name: 'Breach Protocol Hex',
    placement: 'hero-badge',
    description:
      'Neon breach-protocol hex reticle with scanning chevron and micro hex-code matrix for netrunner HUD flavor.',
    svgMarkup:
      '<svg viewBox="0 0 84 84" xmlns="http://www.w3.org/2000/svg"><g fill="none" stroke="#00F0FF" stroke-width="1.5"><path d="M42 6 L72 24 V60 L42 78 L12 60 V24 Z"/><path d="M42 18 L60 29 V51 L42 62 L24 51 V29 Z" stroke="#FF2A6D"/></g><path d="M42 10 V18 M42 66 V74 M16 42 H24 M60 42 H68" stroke="#00F0FF" stroke-width="1.5"/><path d="M36 36 L42 30 L48 36" fill="none" stroke="#FF2A6D" stroke-width="1.5"/><circle cx="42" cy="42" r="2.5" fill="#00F0FF"/><g fill="#00F0FF" font-family="ui-monospace, monospace" font-size="5"><text x="18" y="74">1C</text><text x="38" y="74">55</text><text x="58" y="74">BD</text></g></svg>',
    cssRules:
      '.dv-ornament[data-ornament="breach-hex"] { top: 10px; right: 10px; width: 84px; height: 84px; }\n.dv-ornament[data-ornament="breach-hex"] svg { width: 84px; height: 84px; }',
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
      'A Motif CDE workspace pager with 3D chisel bevels and a simplified 4-workspace switcher icon.',
    svgMarkup:
      '<svg viewBox="0 0 96 52" xmlns="http://www.w3.org/2000/svg"><rect width="96" height="52" fill="#7F8C9A"/><rect x="4" y="6" width="88" height="40" fill="#94A3B1" stroke="#4E5963" stroke-width="1"/><g><rect x="8" y="10" width="38" height="14" fill="#6F8292" stroke="#E6EBEF" stroke-width="1"/><rect x="50" y="10" width="38" height="14" fill="#A8B6C2" stroke="#4E5963" stroke-width="1"/><rect x="8" y="28" width="38" height="14" fill="#A8B6C2" stroke="#4E5963" stroke-width="1"/><rect x="50" y="28" width="38" height="14" fill="#A8B6C2" stroke="#4E5963" stroke-width="1"/></g><g stroke="#2F3A42" stroke-width="0.8" fill="none"><path d="M12 14 H20 M12 18 H18 M54 14 H60 M54 18 H58 M12 32 H16 M12 36 H18 M54 32 H60 M54 36 H58"/></g><path d="M4 6 H92 M4 6 V46" stroke="#E6EBEF" stroke-width="1"/><path d="M92 46 H4 M92 46 V6" stroke="#4E5963" stroke-width="1"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="cde-pager"] { top: 12px; right: 12px; width: 96px; height: 52px; }\n.dv-ornament[data-ornament="cde-pager"] svg { width: 96px; height: 52px; }',
  },
  {
    id: 'nokia-bars',
    name: 'Nokia Signal Bars',
    placement: 'hero-badge',
    description:
      'Nokia 3310 monochrome LCD signal and battery HUD with crisp pixel bars and antenna icon.',
    svgMarkup:
      '<svg viewBox="0 0 96 28" shape-rendering="crispEdges" xmlns="http://www.w3.org/2000/svg"><rect width="96" height="28" rx="2" fill="#C7D3B8" stroke="#8A9A7B" stroke-width="1"/><g fill="#2C3326"><rect x="6" y="18" width="2" height="2"/><rect x="8" y="16" width="2" height="4"/><rect x="10" y="14" width="2" height=\"6\"/><rect x=\"12\" y=\"12\" width=\"2\" height=\"8\"/><rect x=\"14\" y=\"10\" width=\"2\" height=\"10\"/><rect x=\"18\" y=\"18\" width=\"4\" height=\"4\"/><rect x=\"24\" y=\"15\" width=\"4\" height=\"7\"/><rect x=\"30\" y=\"12\" width=\"4\" height=\"10\"/><rect x=\"36\" y=\"9\" width=\"4\" height=\"13\"/><rect x=\"42\" y=\"6\" width=\"4\" height=\"16\" fill=\"none\" stroke=\"#2C3326\" stroke-width=\"1\"/></g><g transform=\"translate(58,6)\" fill=\"#2C3326\"><rect x=\"0\" y=\"2\" width=\"24\" height=\"12\" fill=\"none\" stroke=\"#2C3326\" stroke-width=\"1\"/><rect x=\"24\" y=\"5\" width=\"2\" height=\"6\"/><rect x=\"2\" y=\"4\" width=\"4\" height=\"8\"/><rect x=\"8\" y=\"4\" width=\"4\" height=\"8\"/><rect x=\"14\" y=\"4\" width=\"4\" height=\"8\"/></g></svg>',
    cssRules:
      '.dv-ornament[data-ornament="nokia-bars"] { top: 10px; right: 10px; width: 96px; height: 28px; }\n.dv-ornament[data-ornament="nokia-bars"] svg { width: 96px; height: 28px; }',
  },
  {
    id: 'kbd-shortcut',
    name: 'Command Palette Field',
    placement: 'hero-badge',
    description: 'A compact command-palette keycap hint showing ?K in a dark recessed badge.',
    svgMarkup:
      '<svg viewBox="0 0 96 36" xmlns="http://www.w3.org/2000/svg"><rect x="1" y="1" width="94" height="34" rx="10" fill="#1C1C22" stroke="#3A3A44" stroke-width="1.5"/><circle cx="18" cy="18" r="7" fill="none" stroke="#A78BFA" stroke-width="1.5"/><path d="M23 23 L27 27" stroke="#A78BFA" stroke-width="1.5" stroke-linecap="round"/><g fill="#2A2A33" stroke="#52525B" stroke-width="1"><rect x="44" y="8" width="20" height="20" rx="5"/><rect x="68" y="8" width="20" height="20" rx="5"/></g><g fill="#E4E4E7" font-family="ui-sans-serif, system-ui, sans-serif" font-size="11" font-weight="600" text-anchor="middle"><text x="54" y="22">?</text><text x="78" y="22">K</text></g></svg>',
    cssRules:
      '.dv-ornament[data-ornament="kbd-shortcut"] { top: 12px; right: 12px; width: 96px; height: 36px; }\n.dv-ornament[data-ornament="kbd-shortcut"] svg { width: 96px; height: 36px; }',
  },
  {
    id: 'm3-pill-cluster',
    name: 'Material 3 Pill Cluster',
    placement: 'hero-badge',
    description: 'Material 3 expressive cluster with tonal pills and a scalloped accent shape.',
    svgMarkup:
      '<svg viewBox="0 0 132 52" xmlns="http://www.w3.org/2000/svg"><rect x="4" y="6" width="58" height="22" rx="11" fill="#6750A4"/><rect x="68" y="6" width="36" height="22" rx="11" fill="#EADDFF"/><rect x="26" y="30" width="54" height="18" rx="9" fill="#79747E"/><path d="M104 24 l6 2 4-5 4 5 6-2 2 6 5 4-5 4-2 6-6-2-4 5-4-5-6 2-2-6-5-4 5-4z" fill="#D0BCFF" stroke="#6750A4" stroke-width="1"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="m3-pill-cluster"] { top: 12px; right: 12px; width: 132px; height: 52px; }\n.dv-ornament[data-ornament="m3-pill-cluster"] svg { width: 132px; height: 52px; }',
  },
  {
    id: 'mica-accent-pill',
    name: 'Fluent Mica Accent Pill',
    placement: 'hero-badge',
    description:
      'A Windows 11 Fluent Mica pill with translucent neutral surface, top-lit border and subtle accent bleed.',
    svgMarkup:
      '<svg viewBox="0 0 120 40" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="dv-ornament-mica-fill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F7FAFD" stop-opacity="0.95"/><stop offset="1" stop-color="#DCEAF7" stop-opacity="0.75"/></linearGradient><linearGradient id="dv-ornament-mica-stroke" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#8FB3D9"/></linearGradient></defs><rect x="4" y="6" width="112" height="28" rx="14" fill="url(#dv-ornament-mica-fill)" stroke="url(#dv-ornament-mica-stroke)" stroke-width="1.5"/><rect x="10" y="10" width="44" height="6" rx="3" fill="#0067C0" opacity="0.18"/><circle cx="96" cy="20" r="6" fill="#0067C0"/><path d="M93 20 L96 17 L99 20 L96 23 Z" fill="#FFFFFF"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="mica-accent-pill"] { top: 12px; right: 12px; width: 120px; height: 40px; }\n.dv-ornament[data-ornament="mica-accent-pill"] svg { width: 120px; height: 40px; }',
  },
  {
    id: 'teletext-header',
    name: 'Ceefax Mosaic Header',
    placement: 'hero-top-bar',
    description:
      'A BBC Ceefax teletext header with 8-color mosaic blocks and blocky page/index marks.',
    svgMarkup:
      '<svg viewBox="0 0 240 12" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg"><rect width="240" height="12" fill="#000000"/><g><rect x="0" y="0" width="12" height="12" fill="#0000FF"/><rect x="12" y="0" width="12" height="12" fill="#FF0000"/><rect x="24" y="0" width="12" height="12" fill="#FFFF00"/><rect x="36" y="0" width="12" height="12" fill="#00FF00"/><rect x="48" y="0" width="12" height="12" fill="#00FFFF"/><rect x="60" y="0" width="12" height="12" fill="#FF00FF"/><rect x="72" y="0" width="12" height="12" fill="#FFFFFF"/></g><g fill="#00FF00"><rect x="96" y="2" width="4" height="2"/><rect x="96" y="4" width="2" height="6"/><rect x="96" y="8" width="4" height="2"/><rect x="102" y="2" width="4" height="8"/><rect x="104" y="2" width="2" height="2"/><rect x="108" y="2" width="4" height="8"/><rect x="110" y="2" width="2" height="2"/><rect x="114" y="2" width="4" height="2"/><rect x="114" y="5" width="4" height=\"2\"/><rect x=\"114\" y=\"8\" width=\"4\" height=\"2\"/><rect x=\"114\" y=\"2\" width=\"2\" height=\"8\"/><rect x=\"120\" y=\"2\" width=\"2\" height=\"8\"/><rect x=\"122\" y=\"2\" width=\"4\" height=\"2\"/><rect x=\"124\" y=\"4\" width=\"2\" height=\"2\"/><rect x=\"122\" y=\"6\" width=\"4\" height=\"2\"/><rect x=\"126\" y=\"8\" width=\"2\" height=\"2\"/><rect x=\"130\" y=\"2\" width=\"2\" height=\"8\"/><rect x=\"132\" y=\"2\" width=\"2\" height=\"2\"/><rect x=\"134\" y=\"4\" width=\"2\" height=\"2\"/><rect x=\"136\" y=\"2\" width=\"2\" height=\"8\"/></g><g fill=\"#FFFF00\"><rect x=\"160\" y=\"2\" width=\"4\" height=\"2\"/><rect x=\"160\" y=\"5\" width=\"4\" height=\"2\"/><rect x=\"160\" y=\"8\" width=\"4\" height=\"2\"/><rect x=\"162\" y=\"2\" width=\"2\" height=\"8\"/><rect x=\"166\" y=\"2\" width=\"4\" height=\"8\"/><rect x=\"166\" y=\"2\" width=\"2\" height=\"8\"/><rect x=\"172\" y=\"2\" width=\"4\" height=\"8\"/><rect x=\"172\" y=\"2\" width=\"2\" height=\"8\"/><rect x=\"174\" y=\"2\" width=\"2\" height=\"8\"/></g></svg>',
    cssRules:
      '.dv-ornament[data-ornament="teletext-header"] { top: 0; left: 0; right: 0; width: 100%; height: 12px; }\n.dv-ornament[data-ornament="teletext-header"] svg { width: 100%; height: 12px; display: block; }',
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
      'Full-width MS-DOS 5.0 menu bar with silver strip, F1 help and ESC status keys on cobalt/CRT accents.',
    svgMarkup:
      '<svg viewBox="0 0 60 16" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg"><rect x="1" y="1" width="58" height="14" fill="#AAAAAA" stroke="#000000" stroke-width="1"/><rect x="3" y="3" width="22" height="10" fill="#0000AA"/><path d="M7 11 V5 H12 M7 8 H11 M16 6.5 L18 5 V11 M16 11 H20" fill="none" stroke="#FFFF55" stroke-width="1.3"/><rect x="28" y="3" width="29" height="10" fill="#AA0000"/><path d="M36 5 H32 V11 H36 M32 8 H35 M43 5 H39 V8 H43 V11 H39 M50 5 H46 V11 H50" fill="none" stroke="#FFFFFF" stroke-width="1.3"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="msdos-menubar"] { height: 24px; padding: 0 12px; background: #AAAAAA; border-bottom: 2px solid #000000; color: #000000; font-family: "IBM Plex Mono", monospace; font-size: 12px; font-weight: 700; }\n.dv-ornament[data-ornament="msdos-menubar"]::before { content: "File   Edit   Search   View   Options   Help"; white-space: nowrap; }\n.dv-ornament[data-ornament="msdos-menubar"] svg { width: 60px; height: 16px; flex-shrink: 0; }',
  },
  {
    id: 'amiga-titlebar',
    name: 'Amiga Workbench 1.3 Bar',
    placement: 'window-bar',
    description:
      'A full-width Amiga Workbench 1.3 title bar with cobalt/white pinstripe and orange depth gadgets.',
    svgMarkup:
      '<svg viewBox="0 0 54 16" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg"><rect x="1" y="1" width="22" height="14" fill="#FFFFFF" stroke="#0055AA" stroke-width="2"/><rect x="5" y="4" width="8" height="6" fill="#FF8800"/><rect x="10" y="7" width="9" height="6" fill="#0055AA"/><rect x="29" y="1" width="24" height="14" fill="#FFFFFF" stroke="#0055AA" stroke-width="2"/><path d="M34 5 H43 V11 H34 Z M38 5 V3 H48 V9 H43" fill="none" stroke="#0055AA" stroke-width="1.4"/></svg>',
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
      'Winamp-style spectrum analyzer with green/yellow/red segments, peak caps and a beveled dark bezel.',
    svgMarkup:
      '<svg viewBox="0 0 120 44" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="dv-ornament-winamp-seg" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#22C55E"/><stop offset="0.6" stop-color="#A3E635"/><stop offset="0.8" stop-color="#FACC15"/><stop offset="1" stop-color="#EF4444"/></linearGradient></defs><rect width="120" height="44" rx="2" fill="#2B3442" stroke="#6B7280" stroke-width="1.5"/><rect x="3" y="3" width="114" height="38" rx="1" fill="#111827"/><g fill="url(#dv-ornament-winamp-seg)"><rect x="10" y="16" width="6" height="20" rx="0.5"/><rect x="20" y="10" width="6" height="26" rx="0.5"/><rect x="30" y="20" width="6" height="16" rx="0.5"/><rect x="40" y="8" width="6" height="28" rx="0.5"/><rect x="50" y="14" width="6" height="22" rx="0.5"/><rect x="60" y="18" width="6" height="18" rx="0.5"/><rect x="70" y="12" width="6" height="24" rx="0.5"/><rect x="80" y="22" width="6" height="14" rx="0.5"/><rect x="90" y="10" width="6" height="26" rx="0.5"/><rect x="100" y="16" width="6" height="20" rx="0.5"/></g><g fill="#E5E7EB"><rect x="10" y="13" width="6" height="1.5"/><rect x="20" y="7" width="6" height="1.5"/><rect x="30" y="17" width="6" height="1.5"/><rect x="40" y="5" width="6" height="1.5"/><rect x="50" y="11" width="6" height="1.5"/><rect x="60" y="15" width="6" height="1.5"/><rect x="70" y="9" width="6" height="1.5"/><rect x="80" y="19" width="6" height="1.5"/><rect x="90" y="7" width="6" height="1.5"/><rect x="100" y="13" width="6" height="1.5"/></g><g fill="#67E8F9" font-family="ui-monospace, monospace" font-size="4"><text x="8" y="40">KBPS</text><text x="88" y="40">KHZ</text></g></svg>',
    cssRules:
      '.dv-ornament[data-ornament="winamp-eq-bar"] { top: 10px; right: 10px; width: 120px; height: 44px; }\n.dv-ornament[data-ornament="winamp-eq-bar"] svg { width: 120px; height: 44px; }',
  },
  {
    id: 'templeos-sprite-bar',
    name: 'VGA 16-Color Frame Bar',
    placement: 'hero-top-bar',
    description:
      'Classic 640x480 VGA 16-color palette strip with a crisp white cross sprite, echoing TempleOS chrome.',
    svgMarkup:
      '<svg viewBox="0 0 160 12" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg"><rect width="160" height="12" fill="#0000AA"/><g><rect x="0" y="0" width="10" height="3" fill="#000000"/><rect x="10" y="0" width="10" height="3" fill="#0000AA"/><rect x="20" y="0" width="10" height="3" fill="#00AA00"/><rect x="30" y="0" width="10" height="3" fill="#00AAAA"/><rect x="40" y="0" width="10" height="3" fill="#AA0000"/><rect x="50" y="0" width="10" height="3" fill="#AA00AA"/><rect x="60" y="0" width="10" height="3" fill="#AA5500"/><rect x="70" y="0" width="10" height="3" fill="#AAAAAA"/><rect x="80" y="0" width="10" height="3" fill="#555555"/><rect x="90" y="0" width="10" height="3" fill="#5555FF"/><rect x="100" y="0" width="10" height="3" fill="#55FF55"/><rect x="110" y="0" width="10" height="3" fill="#55FFFF"/><rect x="120" y="0" width="10" height="3" fill="#FF5555"/><rect x="130" y="0" width="10" height="3" fill="#FF55FF"/><rect x="140" y="0" width="10" height="3" fill="#FFFF55"/><rect x="150" y="0" width="10" height="3" fill="#FFFFFF"/></g><path d="M80 2 V11 M75 7 H85" stroke="#FFFFFF" stroke-width="1.5"/><rect x="2" y="4" width="156" height="6" fill="none" stroke="#55FFFF" stroke-width="1"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="templeos-sprite-bar"] { top: 0; left: 0; right: 0; width: 100%; height: 12px; }\n.dv-ornament[data-ornament="templeos-sprite-bar"] svg { width: 100%; height: 12px; }',
  },
  {
    id: 'aero-glass-orb',
    name: 'Aero Specular Glass Orb',
    placement: 'hero-badge',
    description:
      'A Frutiger Aero glass orb with aqua caustic glow, specular crescent and bottom rim light.',
    svgMarkup:
      '<svg viewBox="0 0 72 72" xmlns="http://www.w3.org/2000/svg"><defs><radialGradient id="dv-ornament-aero-orb" cx="35%" cy="30%" r="70%"><stop offset="0" stop-color="#D7F3FF"/><stop offset="0.45" stop-color="#4CB7F5"/><stop offset="1" stop-color="#0A4FA8"/></radialGradient><radialGradient id="dv-ornament-aero-caustic" cx="50%" cy="80%" r="50%"><stop offset="0" stop-color="#A7F3D0" stop-opacity="0.9"/><stop offset="1" stop-color="#A7F3D0" stop-opacity="0"/></radialGradient></defs><circle cx="36" cy="36" r="30" fill="url(#dv-ornament-aero-orb)" stroke="#7DD3FC" stroke-width="1.5"/><ellipse cx="36" cy="52" rx="16" ry="8" fill="url(#dv-ornament-aero-caustic)"/><path d="M18 28 C20 16 30 10 42 12 C34 14 26 22 24 32 C22 30 20 29 18 28 Z" fill="#FFFFFF" opacity="0.7"/><path d="M16 46 C20 56 30 60 42 58" fill="none" stroke="#FFFFFF" stroke-width="2" opacity="0.45" stroke-linecap="round"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="aero-glass-orb"] { top: 10px; right: 10px; width: 72px; height: 72px; }\n.dv-ornament[data-ornament="aero-glass-orb"] svg { width: 72px; height: 72px; }',
  },
  {
    id: 'xerox-star-window',
    name: 'Xerox 8010 Star Titlebar',
    placement: 'window-bar',
    description:
      '1981 Xerox Star solid black window header bar with inverted white document/property icons and crisp corner control boxes.',
    svgMarkup:
      '<svg viewBox="0 0 36 16" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg"><rect x="1" y="2" width="14" height="12" fill="#FFFFFF"/><rect x="19" y="2" width="14" height="12" fill="#FFFFFF"/><path d="M4 5 H12 M4 8 H12 M4 11 H10" stroke="#000000" stroke-width="1.2"/><path d="M23 5 L29 11 M29 5 L23 11" stroke="#000000" stroke-width="1.5"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="xerox-star-window"] { height: 24px; padding: 0 8px; background: #111111; border-bottom: 1px solid #000000; color: #FFFFFF; font-family: "IBM Plex Sans", sans-serif; font-size: 11px; font-weight: 700; }\n.dv-ornament[data-ornament="xerox-star-window"]::before { content: "Star 8010 Desktop  -  Folder"; white-space: nowrap; }\n.dv-ornament[data-ornament="xerox-star-window"] svg { width: 36px; height: 16px; flex-shrink: 0; }',
  },
  {
    id: 'terminal-prompt-bar',
    name: 'Tmux Session Status Bar',
    placement: 'window-bar',
    description:
      'Monochrome green phosphor tmux status strip with sharp character-cell blocks and powerline segment edges.',
    svgMarkup:
      '<svg viewBox="0 0 40 16" shape-rendering="crispEdges" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg"><rect x="1" y="2" width="38" height="12" fill="#14532D" stroke="#22C55E" stroke-width="1"/><path d="M1 2 H14 L19 8 L14 14 H1 Z" fill="#22C55E"/><path d="M6 5 L10 8 L6 11" fill="none" stroke="#052E16" stroke-width="1.6"/><rect x="23" y="6" width="4" height="4" fill="#4ADE80"/><rect x="30" y="6" width="4" height="4" fill="#4ADE80"/></svg>',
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
      'Classic Susan Kare 1-bit Macintosh arrow cursor with crisp pixel staircase edges.',
    svgMarkup:
      '<svg viewBox="0 0 24 36" shape-rendering="crispEdges" xmlns="http://www.w3.org/2000/svg"><path d="M2 2 H4 V4 H6 V6 H8 V8 H10 V10 H12 V12 H14 V14 H16 V16 H18 V18 H12 V20 H14 V22 H16 V24 H18 V26 H16 V28 H14 V28 H12 V26 H10 V24 H8 V22 H6 V26 H4 V28 H2 Z" fill="#FFFFFF" stroke="#000000" stroke-width="1"/><path d="M3 4 H4 V6 H6 V8 H8 V10 H10 V12 H12 V14 H14 V16 H10 V20 H12 V22 H14 V24 H15 V25 H14 V26 H13 V25 H11 V23 H9 V21 H7 V20 H5 V24 H4 V4 Z" fill="#000000"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="mac-pixel-cursor"] { top: 10px; right: 14px; width: 24px; height: 36px; }\n.dv-ornament[data-ornament="mac-pixel-cursor"] svg { width: 24px; height: 36px; }',
  },
  {
    id: 'metro-tile-grid',
    name: 'Metro Live Tile Grid',
    placement: 'hero-badge',
    description:
      'Windows Metro live tile grid in primary tile palette with a split-tile counter cue.',
    svgMarkup:
      '<svg viewBox="0 0 88 60" xmlns="http://www.w3.org/2000/svg"><rect width="88" height="60" fill="#1F1F1F"/><rect x="4" y="4" width="38" height="24" fill="#00A4EF"/><rect x="46" y="4" width="16" height="24" fill="#7CBB00"/><rect x="66" y="4" width="18" height="10" fill="#FFB900"/><rect x="66" y="18" width="18" height="10" fill="#F65314"/><rect x="4" y="32" width="18" height="24" fill="#F65314"/><rect x="26" y="32" width="36" height="24" fill="#00A4EF"/><rect x="66" y="32" width="18" height="24" fill="#7CBB00"/><rect x="50" y="36" width="8" height="8" fill="#FFFFFF" opacity="0.9"/><text x="55" y="52" font-family="Segoe UI, ui-sans-serif, sans-serif" font-size="8" fill="#FFFFFF" text-anchor="end">12</text></svg>',
    cssRules:
      '.dv-ornament[data-ornament="metro-tile-grid"] { top: 10px; right: 10px; width: 88px; height: 60px; }\n.dv-ornament[data-ornament="metro-tile-grid"] svg { width: 88px; height: 60px; }',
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
