import type { PresetOrnament } from '@/types/theme';

export const MATERIAL_ORNAMENTS: readonly PresetOrnament[] = [
  {
    id: 'brutal-sticker',
    name: 'Neo-Brutalist Sticker',
    placement: 'hero-badge',
    description:
      'A rotated sticker with a thick black outline and a hard offset shadow. The lime fill and slanted label are the Gumroad/Figma brutalism signature.',
    svgMarkup:
      '<svg viewBox="0 0 120 40" xmlns="http://www.w3.org/2000/svg"><rect x="8" y="10" width="104" height="26" rx="3" fill="#111111"/><rect x="4" y="4" width="104" height="26" rx="3" fill="#C6FF4A" stroke="#111111" stroke-width="3"/><path d="M16 17 H60 M16 23 H48" stroke="#111111" stroke-width="4"/><path d="M78 10 L92 30 M92 10 L78 30" stroke="#111111" stroke-width="4"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="brutal-sticker"] { top: 10px; right: 12px; width: 120px; height: 40px; transform: rotate(-4deg); }\n.dv-ornament[data-ornament="brutal-sticker"] svg { width: 120px; height: 40px; }',
  },
  {
    id: 'arch-tile',
    name: 'Mediterranean Arch Tile',
    placement: 'card-corners',
    description:
      'A repeating limewashed arch tile in terracotta and cream. The rounded niche and hand-cut border evoke a Mediterranean courtyard.',
    svgMarkup:
      '<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><rect width="80" height="80" fill="#E8D9C0"/><path d="M12 74 V34 Q12 12 40 12 Q68 12 68 34 V74Z" fill="#C96F4A"/><path d="M22 74 V36 Q22 22 40 22 Q58 22 58 36 V74Z" fill="#E8D9C0"/><path d="M32 74 V40 Q32 34 40 34 Q48 34 48 40 V74Z" fill="#8C4A34"/><g stroke="#A98A66" stroke-width="2"><path d="M0 8 H80 M0 72 H80"/></g></svg>',
    cssRules:
      '.dv-ornament[data-ornament="arch-tile"] { right: 12px; bottom: 12px; width: 80px; height: 80px; opacity: 0.8; }\n.dv-ornament[data-ornament="arch-tile"] svg { width: 80px; height: 80px; }',
  },
  {
    id: 'stitch-seam',
    name: 'Linen Stitch Seam',
    placement: 'hero-edges',
    description:
      'A dashed running stitch traces the inner edge like hand-sewn linen. Tiny thread ticks give the border a woven, domestic softness.',
    svgMarkup:
      '<svg viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><rect x="3" y="3" width="34" height="34" fill="none" stroke="#8A7A62" stroke-width="1.4" stroke-dasharray="4 4"/><g stroke="#B9A88C" stroke-width="1"><path d="M7 0 V6 M13 0 V6 M19 0 V6 M25 0 V6 M31 0 V6"/><path d="M7 34 V40 M13 34 V40 M19 34 V40 M25 34 V40 M31 34 V40"/><path d="M0 7 H6 M0 13 H6 M0 19 H6 M0 25 H6 M0 31 H6"/><path d="M34 7 H40 M34 13 H40 M34 19 H40 M34 25 H40 M34 31 H40"/></g></svg>',
    cssRules:
      '.dv-ornament[data-ornament="stitch-seam"] { right: 14px; bottom: 14px; width: 40px; height: 40px; }\n.dv-ornament[data-ornament="stitch-seam"] svg { width: 40px; height: 40px; }',
  },
  {
    id: 'kintsugi-vein',
    name: 'Kintsugi Gold Vein',
    placement: 'card-corners',
    description:
      'A branching gold repair seam crosses the corner like lacquer dusted with metal. The fracture is irregular and glows against the dark urushi ground.',
    svgMarkup:
      '<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><path d="M0 18 L20 26 L34 16 L52 30 L74 24 L96 40 L120 34" fill="none" stroke="#C9A227" stroke-width="3"/><path d="M34 16 L28 4 M52 30 L62 44 L58 60 M74 24 L82 12" fill="none" stroke="#E4C15A" stroke-width="2"/><circle cx="52" cy="30" r="2.4" fill="#F4DF8E"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="kintsugi-vein"] { right: 14px; bottom: 14px; width: 120px; height: 120px; opacity: 0.85; }\n.dv-ornament[data-ornament="kintsugi-vein"] svg { width: 120px; height: 120px; }',
  },
  {
    id: 'prism-seal',
    name: 'Dichroic Prism Seal',
    placement: 'hero-badge',
    description:
      'A circular foil seal split into iridescent wedges. The angular bands shift from violet to cyan to warm gold, like dichroic glass.',
    svgMarkup:
      '<svg viewBox="0 0 72 72" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="prism-g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#B28DFF"/><stop offset="0.4" stop-color="#5EE7DF"/><stop offset="0.7" stop-color="#FFB86B"/><stop offset="1" stop-color="#FF6FB5"/></linearGradient></defs><circle cx="36" cy="36" r="32" fill="url(#prism-g)"/><g stroke="#FFFFFF" stroke-width="2" opacity="0.75"><path d="M36 4 V68 M4 36 H68"/></g><circle cx="36" cy="36" r="14" fill="none" stroke="#FFFFFF" stroke-width="2"/><path d="M24 48 L48 24" stroke="#FFFFFF" stroke-width="2"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="prism-seal"] { top: 12px; right: 14px; width: 72px; height: 72px; }\n.dv-ornament[data-ornament="prism-seal"] svg { width: 72px; height: 72px; }',
  },
  {
    id: 'bento-status-dot',
    name: 'Bento Status Dot',
    placement: 'hero-badge',
    description:
      'A compact bento chip pairing a pulsing status dot with two metadata bars. It reads as a modular dashboard cell, not a badge.',
    svgMarkup:
      '<svg viewBox="0 0 96 30" xmlns="http://www.w3.org/2000/svg"><rect x="1" y="1" width="94" height="28" rx="8" fill="#F5F5F7" stroke="#D2D2D7"/><circle cx="15" cy="15" r="5" fill="#34C759"/><rect x="27" y="9" width="38" height="4" rx="2" fill="#1D1D1F"/><rect x="27" y="17" width="24" height="4" rx="2" fill="#86868B"/><circle cx="78" cy="15" r="4" fill="#0071E3"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="bento-status-dot"] { top: 12px; right: 14px; width: 96px; height: 30px; }\n.dv-ornament[data-ornament="bento-status-dot"] svg { width: 96px; height: 30px; }',
  },
  {
    id: 'guilloche-wave',
    name: 'Guilloche Security Wave',
    placement: 'hero-edges',
    description:
      'Interlaced security-print sine waves fan across the edge. The fine engine-turned lines are the anti-counterfeit language of passports and banknotes.',
    svgMarkup:
      '<svg viewBox="0 0 200 120" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg"><g fill="none" stroke="#1D4E89" stroke-width="0.8" opacity="0.5"><path d="M0 20 Q25 0 50 20 T100 20 T150 20 T200 20"/><path d="M0 32 Q25 12 50 32 T100 32 T150 32 T200 32"/><path d="M0 44 Q25 24 50 44 T100 44 T150 44 T200 44"/><path d="M0 88 Q25 68 50 88 T100 88 T150 88 T200 88"/><path d="M0 100 Q25 80 50 100 T100 100 T150 100 T200 100"/></g></svg>',
    cssRules:
      '.dv-ornament[data-ornament="guilloche-wave"] { right: 16px; bottom: 16px; width: 200px; height: 120px; }\n.dv-ornament[data-ornament="guilloche-wave"] svg { width: 200px; height: 120px; }',
  },
  {
    id: 'compass-rose',
    name: 'Admiralty Compass Rose',
    placement: 'card-corners',
    description:
      'An eight-point nautical compass rose with rhumb ticks and a north needle. It is engraved chart furniture, drawn in ink on paper.',
    svgMarkup:
      '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><circle cx="50" cy="50" r="38" fill="none" stroke="#1C3A34" stroke-width="1.5"/><circle cx="50" cy="50" r="28" fill="none" stroke="#1C3A34" stroke-width="1"/><path d="M50 6 L58 42 L94 50 L58 58 L50 94 L42 58 L6 50 L42 42Z" fill="#1C3A34" opacity="0.85"/><path d="M50 20 L54 46 L80 50 L54 54 L50 80 L46 54 L20 50 L46 46Z" fill="#E8DCC2"/><circle cx="50" cy="50" r="4" fill="#B23A2E"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="compass-rose"] { right: 16px; bottom: 16px; width: 100px; height: 100px; opacity: 0.8; }\n.dv-ornament[data-ornament="compass-rose"] svg { width: 100px; height: 100px; }',
  },
  {
    id: 'plate-registration',
    name: 'Cyanotype Registration Marks',
    placement: 'card-corners',
    description:
      'Corner registration targets and a tiny plate number, as used to align a cyanotype contact print. The crosshair circles sit in the margin.',
    svgMarkup:
      '<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><g fill="none" stroke="#F2F7FA" stroke-width="1.5"><circle cx="12" cy="12" r="8"/><path d="M12 0 V24 M0 12 H24"/><circle cx="108" cy="108" r="8"/><path d="M108 96 V120 M96 108 H120"/></g><rect x="46" y="106" width="28" height="10" fill="none" stroke="#F2F7FA"/><path d="M52 109 H68 M52 112 H62" stroke="#F2F7FA"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="plate-registration"] { right: 14px; bottom: 14px; width: 120px; height: 120px; opacity: 0.75; }\n.dv-ornament[data-ornament="plate-registration"] svg { width: 120px; height: 120px; }',
  },
  {
    id: 'orbital-reticle',
    name: 'Celestial Orbital Reticle',
    placement: 'hero-badge',
    description:
      'A brass astrolabe reticle with an off-centre orbital ring and star ticks. The circles are engraved, not glowing.',
    svgMarkup:
      '<svg viewBox="0 0 90 90" xmlns="http://www.w3.org/2000/svg"><g fill="none" stroke="#C9A227"><circle cx="45" cy="45" r="40" stroke-width="2"/><circle cx="45" cy="45" r="30" stroke-width="1"/><ellipse cx="45" cy="45" rx="38" ry="16" stroke-width="1.4"/><ellipse cx="45" cy="45" rx="16" ry="38" stroke-width="1.4"/></g><g fill="#C9A227"><circle cx="45" cy="5" r="2.5"/><circle cx="45" cy="85" r="2.5"/><circle cx="5" cy="45" r="2.5"/><circle cx="85" cy="45" r="2.5"/><circle cx="73" cy="20" r="2"/></g><path d="M45 45 L60 30" stroke="#E4C15A" stroke-width="2"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="orbital-reticle"] { top: 12px; right: 14px; width: 90px; height: 90px; opacity: 0.9; }\n.dv-ornament[data-ornament="orbital-reticle"] svg { width: 90px; height: 90px; }',
  },
  {
    id: 'hollerith-holes',
    name: 'Hollerith Punch Holes',
    placement: 'card-corners',
    description:
      'A miniature 80-column Hollerith card with rectangular chads and a corner cut. The grid is the data structure itself.',
    svgMarkup:
      '<svg viewBox="0 0 120 54" xmlns="http://www.w3.org/2000/svg"><path d="M2 2 H104 L118 16 V52 H2Z" fill="#F2E8CE" stroke="#8A7A5C"/><g fill="#8A7A5C"><rect x="8" y="8" width="4" height="6"/><rect x="16" y="8" width="4" height="6"/><rect x="24" y="16" width="4" height="6"/><rect x="32" y="8" width="4" height="6"/><rect x="40" y="24" width="4" height="6"/><rect x="48" y="8" width="4" height="6"/><rect x="56" y="16" width="4" height="6"/><rect x="64" y="8" width="4" height="6"/><rect x="72" y="24" width="4" height="6"/><rect x="80" y="8" width="4" height="6"/><rect x="88" y="16" width="4" height="6"/><rect x="96" y="8" width="4" height="6"/><rect x="8" y="36" width="4" height="6"/><rect x="24" y="36" width="4" height="6"/><rect x="40" y="36" width="4" height="6"/><rect x="56" y="36" width="4" height="6"/><rect x="72" y="36" width="4" height="6"/><rect x="88" y="36" width="4" height="6"/></g></svg>',
    cssRules:
      '.dv-ornament[data-ornament="hollerith-holes"] { right: 12px; bottom: 12px; width: 120px; height: 54px; opacity: 0.85; }\n.dv-ornament[data-ornament="hollerith-holes"] svg { width: 120px; height: 54px; }',
  },
  {
    id: 'groove-rings',
    name: 'Test Pressing Groove Rings',
    placement: 'card-corners',
    description:
      'A white-label test pressing with fine concentric grooves and a handwritten catalogue mark. The rings are tight and mechanical.',
    svgMarkup:
      '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><circle cx="50" cy="50" r="48" fill="#F2EFE8" stroke="#1B1B1B"/><g fill="none" stroke="#C9C4B8" stroke-width="0.8"><circle cx="50" cy="50" r="42"/><circle cx="50" cy="50" r="38"/><circle cx="50" cy="50" r="34"/><circle cx="50" cy="50" r="30"/><circle cx="50" cy="50" r="26"/></g><circle cx="50" cy="50" r="16" fill="#1B1B1B"/><circle cx="50" cy="50" r="4" fill="#F2EFE8"/><path d="M28 26 Q40 20 52 26" fill="none" stroke="#B23A2E" stroke-width="2"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="groove-rings"] { right: 14px; bottom: 14px; width: 100px; height: 100px; opacity: 0.8; }\n.dv-ornament[data-ornament="groove-rings"] svg { width: 100px; height: 100px; }',
  },
  {
    id: 'clay-pill-puff',
    name: 'Soft Claymorphic Capsule',
    placement: 'hero-badge',
    description:
      'Inflated matte silicone pill with specular top highlight and deep cushioned outer shadow.',
    svgMarkup:
      '<svg viewBox="0 0 96 40" xmlns="http://www.w3.org/2000/svg"><rect x="4" y="6" width="88" height="28" rx="14" fill="#A5B4FC"/><rect x="10" y="9" width="76" height="10" rx="5" fill="#E0E7FF" opacity="0.72"/><circle cx="24" cy="20" r="6" fill="#F472B6"/><rect x="38" y="17" width="38" height="6" rx="3" fill="#4338CA"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="clay-pill-puff"] { top: 12px; right: 14px; width: 96px; height: 40px; }\n.dv-ornament[data-ornament="clay-pill-puff"] svg { width: 96px; height: 40px; }',
  },
  {
    id: 'neumorphic-dial',
    name: 'Extruded Soft-UI Dial',
    placement: 'hero-badge',
    description:
      'Circular extruded matte hardware dial matching the stage surface with recessed indicator dot.',
    svgMarkup:
      '<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><circle cx="32" cy="32" r="28" fill="#E4E9F0" stroke="#FFFFFF" stroke-width="2"/><circle cx="32" cy="32" r="18" fill="#DCE2EC" stroke="#B8C2D1" stroke-width="1.5"/><circle cx="40" cy="24" r="3.5" fill="#4F46E5"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="neumorphic-dial"] { top: 12px; right: 14px; width: 64px; height: 64px; }\n.dv-ornament[data-ornament="neumorphic-dial"] svg { width: 64px; height: 64px; }',
  },
  {
    id: 'riso-reg-marks',
    name: 'Riso Spot-Ink Registration',
    placement: 'card-corners',
    description: 'Misregistered fluorescent-pink and soy-blue Risograph drum alignment crosshairs.',
    svgMarkup:
      '<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><g fill="none" stroke-width="1.5"><circle cx="30" cy="30" r="14" stroke="#FF48B0"/><path d="M30 8 V52 M8 30 H52" stroke="#FF48B0"/><circle cx="34" cy="34" r="14" stroke="#0078BF"/><path d="M34 12 V56 M12 34 H56" stroke="#0078BF"/></g></svg>',
    cssRules:
      '.dv-ornament[data-ornament="riso-reg-marks"] { right: 14px; bottom: 14px; width: 64px; height: 64px; opacity: 0.85; }\n.dv-ornament[data-ornament="riso-reg-marks"] svg { width: 64px; height: 64px; }',
  },
  {
    id: 'pipboy-vats-reticle',
    name: 'V.A.T.S. Phosphor Reticle',
    placement: 'hero-badge',
    description: 'CRT emerald targeting brackets and segmented Vault-Tec condition bar.',
    svgMarkup:
      '<svg viewBox="0 0 88 44" xmlns="http://www.w3.org/2000/svg"><path d="M8 14 V6 H22 M66 6 H80 V14 M8 30 V38 H22 M66 38 H80 V30" fill="none" stroke="#39FF6A" stroke-width="2"/><g fill="#39FF6A"><rect x="18" y="18" width="12" height="8"/><rect x="33" y="18" width="12" height="8"/><rect x="48" y="18" width="12" height="8"/></g><rect x="63" y="18" width="8" height="8" fill="#14532D"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="pipboy-vats-reticle"] { top: 12px; right: 14px; width: 88px; height: 44px; }\n.dv-ornament[data-ornament="pipboy-vats-reticle"] svg { width: 88px; height: 44px; }',
  },
  {
    id: 'vaporwave-bust-win',
    name: 'Vaporwave Chrome Window',
    placement: 'window-bar',
    description:
      'Win95 window bar tinted in sunset magenta-to-cyan gradient with crisp pixel window gadgets.',
    svgMarkup:
      '<svg viewBox="0 0 52 16" xmlns="http://www.w3.org/2000/svg"><g fill="#E2D9EC" stroke="#2D1B4E" stroke-width="1"><rect x="1" y="1" width="15" height="14"/><rect x="18" y="1" width="15" height="14"/><rect x="36" y="1" width="15" height="14"/></g><path d="M5 11 H11 M22 4 H29 V11 H22 Z M40 4 L47 11 M47 4 L40 11" fill="none" stroke="#2D1B4E" stroke-width="1.4"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="vaporwave-bust-win"] { height: 26px; padding: 0 8px 0 12px; background: linear-gradient(90deg, #FF71CE 0%, #B967FF 52%, #01CDFE 100%); border-bottom: 2px solid #2D1B4E; color: #FFFFFF; font-family: "IBM Plex Mono", monospace; font-size: 11px; font-weight: 700; letter-spacing: 0.08em; }\n.dv-ornament[data-ornament="vaporwave-bust-win"]::before { content: "A E S T H E T I C . E X E"; white-space: nowrap; }\n.dv-ornament[data-ornament="vaporwave-bust-win"] svg { width: 52px; height: 16px; flex-shrink: 0; }',
  },
  {
    id: 'solarpunk-leaf-panel',
    name: 'Solarpunk Leaf Cell',
    placement: 'hero-badge',
    description:
      'Organic Art Nouveau solar-cell leaf vein medallion combining terracotta brass and botanical green.',
    svgMarkup:
      '<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><circle cx="32" cy="32" r="28" fill="#ECFDF5" stroke="#166534" stroke-width="2"/><path d="M18 44 Q18 18 46 18 Q46 46 18 44 Z" fill="#15803D"/><path d="M18 44 L44 20 M28 34 L28 24 M34 28 L42 28" stroke="#FDE047" stroke-width="2" fill="none"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="solarpunk-leaf-panel"] { top: 12px; right: 14px; width: 64px; height: 64px; }\n.dv-ornament[data-ornament="solarpunk-leaf-panel"] svg { width: 64px; height: 64px; }',
  },
  {
    id: 'acid-chrome-shard',
    name: 'Acid Tribal Starburst',
    placement: 'hero-badge',
    description: 'Sharp neo-Y2K chrome-rimmed four-point acid starburst floating over obsidian.',
    svgMarkup:
      '<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><path d="M32 2 L38 26 L62 32 L38 38 L32 62 L26 38 L2 32 L26 26 Z" fill="#CCFF00" stroke="#0B0B0D" stroke-width="2"/><circle cx="32" cy="32" r="5" fill="#0B0B0D"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="acid-chrome-shard"] { top: 12px; right: 14px; width: 64px; height: 64px; }\n.dv-ornament[data-ornament="acid-chrome-shard"] svg { width: 64px; height: 64px; }',
  },
  {
    id: 'geocities-counter',
    name: '1998 LCD Hit Counter',
    placement: 'hero-badge',
    description:
      'Retro beveled web counter displaying glowing green visitor digits inside a slate frame.',
    svgMarkup:
      '<svg viewBox="0 0 112 28" xmlns="http://www.w3.org/2000/svg"><rect x="1" y="1" width="110" height="26" fill="#090D0B" stroke="#9CA3AF" stroke-width="2"/><g fill="#22C55E"><rect x="8" y="6" width="10" height="16"/><rect x="23" y="6" width="10" height="16"/><rect x="38" y="6" width="10" height="16"/><rect x="53" y="6" width="10" height="16"/><rect x="68" y="6" width="10" height="16"/></g><circle cx="94" cy="14" r="5" fill="#FACC15"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="geocities-counter"] { top: 12px; right: 14px; width: 112px; height: 28px; }\n.dv-ornament[data-ornament="geocities-counter"] svg { width: 112px; height: 28px; }',
  },
  {
    id: 'y2k-chrome-pill',
    name: 'Y2K Gel Chrome Capsule',
    placement: 'hero-badge',
    description:
      'Early-2000s brushed-silver and Bondi-blue gel pill emblem with crisp specular bar.',
    svgMarkup:
      '<svg viewBox="0 0 104 34" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="y2k-g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E0F2FE"/><stop offset="0.5" stop-color="#0EA5E9"/><stop offset="1" stop-color="#0369A1"/></linearGradient></defs><rect x="2" y="4" width="100" height="26" rx="13" fill="url(#y2k-g)" stroke="#CBD5E1" stroke-width="2"/><rect x="10" y="7" width="84" height="7" rx="3.5" fill="#FFFFFF" opacity="0.65"/><circle cx="20" cy="17" r="4" fill="#FFFFFF"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="y2k-chrome-pill"] { top: 12px; right: 14px; width: 104px; height: 34px; }\n.dv-ornament[data-ornament="y2k-chrome-pill"] svg { width: 104px; height: 34px; }',
  },
  {
    id: 'eink-folio-mark',
    name: 'Carta Folio Crop Mark',
    placement: 'stage-margin',
    description: 'Hairline page folio corner bracket inspired by E Ink Carta book-reader margins.',
    svgMarkup:
      '<svg viewBox="0 0 44 44" xmlns="http://www.w3.org/2000/svg"><path d="M6 38 H38 V6" fill="none" stroke="#3B3A36" stroke-width="1.5"/><rect x="14" y="24" width="16" height="6" fill="#3B3A36"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="eink-folio-mark"] { right: 16px; bottom: 16px; width: 44px; height: 44px; opacity: 0.7; }\n.dv-ornament[data-ornament="eink-folio-mark"] svg { width: 44px; height: 44px; }',
  },
];
