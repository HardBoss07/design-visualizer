import type { PresetOrnament } from '@/types/theme';

export const MATERIAL_ORNAMENTS: readonly PresetOrnament[] = [
  {
    id: 'brutal-sticker',
    name: 'Acid Neo-Brutalist Tag',
    placement: 'hero-badge',
    description:
      'A lime neo-brutalist sticker tag with hard shadow and punchy bars, readable as a graphic badge.',
    svgMarkup:
      '<svg viewBox="0 0 140 64" xmlns="http://www.w3.org/2000/svg"><path d="M10 18 L120 12 L132 34 L118 54 L8 58 Z" fill="#111111"/><path d="M6 14 L116 8 L128 30 L114 50 L4 54 Z" fill="#C6FF4A" stroke="#111111" stroke-width="3"/><rect x="18" y="22" width="34" height="8" rx="4" fill="#FF5FA2" stroke="#111111" stroke-width="2"/><path d="M58 24 H104 M58 34 H96" stroke="#111111" stroke-width="3" stroke-linecap="round"/><circle cx="104" cy="40" r="6" fill="#FFFFFF" stroke="#111111" stroke-width="2"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="brutal-sticker"] { top: 12px; right: 12px; width: 140px; height: 64px; }\n.dv-ornament[data-ornament="brutal-sticker"] svg { width: 140px; height: 64px; }',
  },
  {
    id: 'arch-tile',
    name: 'Mediterranean Arch Tile',
    placement: 'card-corners',
    description:
      'A Mediterranean terracotta arch corner with open frame and subtle plaster speckle texture.',
    svgMarkup:
      '<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><defs><pattern id="dv-ornament-arch-speckle" width="8" height="8" patternUnits="userSpaceOnUse"><circle cx="1" cy="2" r="0.4" fill="#D9CDB8" opacity="0.6"/><circle cx="5" cy="6" r="0.35" fill="#C9BBA3" opacity="0.5"/></pattern></defs><path d="M4 76 V28 A36 36 0 0 1 76 28 V76" fill="none" stroke="#D97757" stroke-width="6"/><path d="M14 76 V34 A26 26 0 0 1 66 34 V76" fill="none" stroke="#E8DCC8" stroke-width="8"/><path d="M14 76 V34 A26 26 0 0 1 66 34 V76" fill="url(#dv-ornament-arch-speckle)" stroke="none"/><path d="M0 78 H80" stroke="#C96A4B" stroke-width="4"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="arch-tile"] { bottom: 0; left: 0; width: 80px; height: 80px; opacity: 0.8; }\n.dv-ornament[data-ornament="arch-tile"] svg { width: 80px; height: 80px; }',
  },
  {
    id: 'stitch-seam',
    name: 'Linen Running Stitch',
    placement: 'hero-edges',
    description:
      'An open L-shaped linen seam with running stitches and a whip-stitched corner, like hand-sewn cloth.',
    svgMarkup:
      '<svg viewBox="0 0 56 56" xmlns="http://www.w3.org/2000/svg"><path d="M6 50 V6 H50" fill="none" stroke="#B8AFA1" stroke-width="1.6" stroke-dasharray="5 3" stroke-linecap="round"/><g stroke="#8F867A" stroke-width="1.2" stroke-linecap="round"><path d="M2 10 L10 10 M2 18 L10 18 M2 26 L10 26 M2 34 L10 34 M2 42 L10 42 M10 2 L10 10 M18 2 L18 10 M26 2 L26 10 M34 2 L34 10 M42 2 L42 10 M2 2 L10 10"/></g></svg>',
    cssRules:
      '.dv-ornament[data-ornament="stitch-seam"] { top: 14px; left: 14px; width: 56px; height: 56px; opacity: 0.7; }\n.dv-ornament[data-ornament="stitch-seam"] svg { width: 56px; height: 56px; }',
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
      '<svg viewBox="0 0 72 72" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="dv-ornament-prism" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#B28DFF"/><stop offset="0.38" stop-color="#5EE7DF"/><stop offset="0.72" stop-color="#FFB86B"/><stop offset="1" stop-color="#FF6FB5"/></linearGradient></defs><circle cx="36" cy="36" r="32" fill="url(#dv-ornament-prism)" stroke="#FFFFFF" stroke-width="1.5"/><path d="M36 10 L58 48 H14 Z" fill="none" stroke="#FFFFFF" stroke-width="1.8" opacity="0.88"/><path d="M36 10 L46 48 M36 10 L26 48" stroke="#FFFFFF" stroke-width="1.1" opacity="0.65"/><circle cx="36" cy="35" r="4" fill="#FFFFFF" opacity="0.9"/></svg>',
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
      'Interlaced guilloche sine bands and rosette hint, like fine banknote security engraving.',
    svgMarkup:
      '<svg viewBox="0 0 240 40" xmlns="http://www.w3.org/2000/svg"><g fill="none" stroke-width="0.8"><path d="M0 10 C20 0 40 20 60 10 C80 0 100 20 120 10 C140 0 160 20 180 10 C200 0 220 20 240 10" stroke="#6FA8A0"/><path d="M0 16 C20 6 40 26 60 16 C80 6 100 26 120 16 C140 6 160 26 180 16 C200 6 220 26 240 16" stroke="#8FBFB6"/><path d="M0 22 C20 12 40 32 60 22 C80 12 100 32 120 22 C140 12 160 32 180 22 C200 12 220 32 240 22" stroke="#6FA8A0"/><path d="M0 28 C20 18 40 38 60 28 C80 18 100 38 120 28 C140 18 160 38 180 28 C200 18 220 38 240 28" stroke="#8FBFB6"/><path d="M0 30 C20 40 40 20 60 30 C80 40 100 20 120 30 C140 40 160 20 180 30 C200 40 220 20 240 30" stroke="#5E9C93" opacity="0.8"/><circle cx="120" cy="20" r="8" stroke="#6FA8A0"/><circle cx="120" cy="20" r="5" stroke="#8FBFB6"/></g></svg>',
    cssRules:
      '.dv-ornament[data-ornament="guilloche-wave"] { bottom: 0; left: 0; right: 0; width: 100%; height: 40px; opacity: 0.7; }\n.dv-ornament[data-ornament="guilloche-wave"] svg { width: 100%; height: 40px; }',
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
      'Prussian-blue plate registration crosses and a ruled crop frame, like a cyanotype contact print edge.',
    svgMarkup:
      '<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><rect x="6" y="6" width="68" height="68" fill="none" stroke="#BFD3E6" stroke-width="1.2"/><g stroke="#E8F2FA" stroke-width="1.2"><path d="M10 18 H24 M17 11 V25"/><path d="M56 18 H70 M63 11 V25"/><path d="M10 62 H24 M17 55 V69"/><path d="M56 62 H70 M63 55 V69"/></g><g fill="none" stroke="#BFD3E6" stroke-width="0.8"><circle cx="17" cy="18" r="4"/><circle cx="63" cy="18" r="4"/><circle cx="17" cy="62" r="4"/><circle cx="63" cy="62" r="4"/></g><path d="M34 40 H46 M40 34 V46" stroke="#E8F2FA" stroke-width="1"/><path d="M6 30 H2 M6 50 H2 M30 6 V2 M50 6 V2" stroke="#BFD3E6" stroke-width="1"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="plate-registration"] { top: 10px; right: 10px; width: 80px; height: 80px; opacity: 0.75; }\n.dv-ornament[data-ornament="plate-registration"] svg { width: 80px; height: 80px; }',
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
      'A punched manila card with corner cut and rectangular data holes aligned to a strict 12-row matrix.',
    svgMarkup:
      '<svg viewBox="0 0 70 100" xmlns="http://www.w3.org/2000/svg"><path d="M1 1 H52 L69 18 V99 H1 Z" fill="#E8D7A8" stroke="#8A7652"/><path d="M52 1 V18 H69" fill="#DCC892" stroke="#8A7652"/><g fill="#F6F0D8"><rect x="12" y="24" width="6" height="5" rx="0.5"/><rect x="24" y="24" width="6" height="5" rx="0.5"/><rect x="36" y="24" width="6" height="5" rx="0.5"/><rect x="48" y="24" width="6" height="5" rx="0.5"/><rect x="12" y="34" width="6" height="5" rx="0.5"/><rect x="36" y="34" width="6" height="5" rx="0.5"/><rect x="48" y="34" width="6" height="5" rx="0.5"/><rect x="12" y="44" width="6" height="5" rx="0.5"/><rect x="24" y="44" width="6" height="5" rx="0.5"/><rect x="12" y="54" width="6" height="5" rx="0.5"/><rect x="48" y="54" width="6" height="5" rx="0.5"/><rect x="24" y="64" width="6" height="5" rx="0.5"/><rect x="36" y="64" width="6" height="5" rx="0.5"/><rect x="12" y="74" width="6" height="5" rx="0.5"/><rect x="36" y="74" width="6" height="5" rx="0.5"/><rect x="48" y="74" width="6" height="5" rx="0.5"/><rect x="24" y="84" width="6" height="5" rx="0.5"/></g><g fill="#C4AE78"><circle cx="6" cy="26.5" r="0.8"/><circle cx="6" cy="36.5" r="0.8"/><circle cx="6" cy="46.5" r="0.8"/><circle cx="6" cy="56.5" r="0.8"/><circle cx="6" cy="66.5" r="0.8"/><circle cx="6" cy="76.5" r="0.8"/><circle cx="6" cy="86.5" r="0.8"/></g><path d="M8 8 H24 M8 14 H18" stroke="#9A8664" stroke-width="1.2"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="hollerith-holes"] { top: 10px; right: 10px; width: 70px; height: 100px; opacity: 0.85; }\n.dv-ornament[data-ornament="hollerith-holes"] svg { width: 70px; height: 100px; }',
  },
  {
    id: 'groove-rings',
    name: 'Test Pressing Groove Rings',
    placement: 'card-corners',
    description:
      'A black vinyl test pressing with white label, concentric grooves and a red grease-pencil matrix mark.',
    svgMarkup:
      '<svg viewBox="0 0 96 96" xmlns="http://www.w3.org/2000/svg"><circle cx="48" cy="48" r="44" fill="#141414" stroke="#2A2A2A" stroke-width="2"/><g fill="none" stroke="#2F2F2F" stroke-width="0.8"><circle cx="48" cy="48" r="38"/><circle cx="48" cy="48" r="34"/><circle cx="48" cy="48" r="30"/><circle cx="48" cy="48" r="26"/><circle cx="48" cy="48" r="22"/></g><circle cx="48" cy="48" r="16" fill="#F5F1E8" stroke="#D8D2C6"/><circle cx="48" cy="48" r="3" fill="#141414"/><path d="M60 60 L78 72" stroke="#D64541" stroke-width="2.5" stroke-linecap="round"/><path d="M62 18 H78" stroke="#D64541" stroke-width="1.5"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="groove-rings"] { bottom: 10px; right: 10px; width: 96px; height: 96px; opacity: 0.9; }\n.dv-ornament[data-ornament="groove-rings"] svg { width: 96px; height: 96px; }',
  },
  {
    id: 'clay-pill-puff',
    name: 'Soft Claymorphic Capsule',
    placement: 'hero-badge',
    description:
      'A squishy claymorphic capsule with inner highlight/shadow feel and glossy candy accent.',
    svgMarkup:
      '<svg viewBox="0 0 120 56" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="dv-ornament-clay-fill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FDECF2"/><stop offset="1" stop-color="#EBC7D8"/></linearGradient><filter id="dv-ornament-clay-shadow" x="-10%" y="-10%" width="130%" height="160%"><feDropShadow dx="0" dy="4" stdDeviation="3" flood-color="#B889A0" flood-opacity="0.45"/><feDropShadow dx="0" dy="-2" stdDeviation="2" flood-color="#FFFFFF" flood-opacity="0.8"/></filter></defs><rect x="8" y="8" width="104" height="36" rx="18" fill="url(#dv-ornament-clay-fill)" filter="url(#dv-ornament-clay-shadow)"/><rect x="18" y="14" width="60" height="10" rx="5" fill="#FFFFFF" opacity="0.55"/><rect x="18" y="34" width="46" height="4" rx="2" fill="#C98BA6" opacity="0.25"/><circle cx="96" cy="26" r="9" fill="#FF8FB3"/><circle cx="93" cy="23" r="3" fill="#FFFFFF" opacity="0.7"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="clay-pill-puff"] { top: 12px; right: 12px; width: 120px; height: 56px; }\n.dv-ornament[data-ornament="clay-pill-puff"] svg { width: 120px; height: 56px; }',
  },
  {
    id: 'neumorphic-dial',
    name: 'Extruded Soft-UI Dial',
    placement: 'hero-badge',
    description: 'A soft-UI extruded dial with dual shadows and theme-friendly neutral fills.',
    svgMarkup:
      '<svg viewBox="0 0 72 72" xmlns="http://www.w3.org/2000/svg"><defs><filter id="dv-ornament-neu-shadow" x="-20%" y="-20%" width="140%" height="160%"><feDropShadow dx="4" dy="4" stdDeviation="3" flood-color="#A3B1C6" flood-opacity="0.6"/><feDropShadow dx="-4" dy="-4" stdDeviation="3" flood-color="#FFFFFF" flood-opacity="0.9"/></filter></defs><circle cx="36" cy="36" r="26" fill="var(--ds-bg-surface, #E4E9F0)" filter="url(#dv-ornament-neu-shadow)"/><circle cx="36" cy="36" r="18" fill="none" stroke="var(--ds-border-color, #C9D3DF)" stroke-width="1"/><path d="M36 20 V36 L46 44" fill="none" stroke="var(--ds-accent-primary, #7B8CA3)" stroke-width="2.5" stroke-linecap="round"/><circle cx="36" cy="36" r="3" fill="var(--ds-accent-primary, #7B8CA3)"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="neumorphic-dial"] { top: 10px; right: 10px; width: 72px; height: 72px; }\n.dv-ornament[data-ornament="neumorphic-dial"] svg { width: 72px; height: 72px; }',
  },
  {
    id: 'riso-reg-marks',
    name: 'Riso Spot-Ink Registration',
    placement: 'card-corners',
    description:
      'Fluorescent pink and blue Riso registration crosses with multiply overprint where inks overlap.',
    svgMarkup:
      '<svg viewBox="0 0 72 72" xmlns="http://www.w3.org/2000/svg"><g style="mix-blend-mode:multiply"><g stroke="#FF48B0" stroke-width="2"><path d="M14 18 H30 M22 10 V26"/><circle cx="22" cy="18" r="7" fill="none"/></g><g stroke="#0078BF" stroke-width="2" transform="translate(24 24)"><path d="M14 18 H30 M22 10 V26"/><circle cx="22" cy="18" r="7" fill="none"/></g></g></svg>',
    cssRules:
      '.dv-ornament[data-ornament="riso-reg-marks"] { top: 10px; left: 10px; width: 72px; height: 72px; opacity: 0.9; }\n.dv-ornament[data-ornament="riso-reg-marks"] svg { width: 72px; height: 72px; }',
  },
  {
    id: 'pipboy-vats-reticle',
    name: 'V.A.T.S. Phosphor Reticle',
    placement: 'hero-badge',
    description:
      'Pip-Boy V.A.T.S. targeting reticle with corner brackets, scanlines and condition bar in phosphor green.',
    svgMarkup:
      '<svg viewBox="0 0 96 72" xmlns="http://www.w3.org/2000/svg"><defs><pattern id="dv-ornament-pipboy-scan" width="4" height="4" patternUnits="userSpaceOnUse"><rect width="4" height="2" fill="#39FF6A" opacity="0.06"/></pattern></defs><rect width="96" height="72" rx="4" fill="#0A1A0D"/><rect width="96" height="72" rx="4" fill="url(#dv-ornament-pipboy-scan)"/><g stroke="#39FF6A" stroke-width="1.8" fill="none"><path d="M18 18 H10 V26 M78 18 H86 V26 M18 54 H10 V46 M78 54 H86 V46"/><circle cx="48" cy="34" r="12"/><path d="M48 16 V22 M48 46 V52 M30 34 H36 M60 34 H66"/></g><circle cx="48" cy="34" r="2" fill="#39FF6A"/><g fill="#39FF6A"><rect x="24" y="60" width="10" height="4"/><rect x="36" y="60" width="10" height="4"/><rect x="48" y="60" width="10" height="4" opacity="0.35"/><rect x="60" y="60" width="10" height="4" opacity="0.2"/></g></svg>',
    cssRules:
      '.dv-ornament[data-ornament="pipboy-vats-reticle"] { top: 10px; right: 10px; width: 96px; height: 72px; }\n.dv-ornament[data-ornament="pipboy-vats-reticle"] svg { width: 96px; height: 72px; }',
  },
  {
    id: 'vaporwave-bust-win',
    name: 'Vaporwave Chrome Window',
    placement: 'window-bar',
    description:
      'A vaporwave window bar with sunset magenta-to-cyan gradient, Win95 controls and a marble bust silhouette.',
    svgMarkup:
      '<svg viewBox="0 0 76 16" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg"><g fill="#E8DCC8" stroke="#2D1B4E" stroke-width="0.7"><path d="M4 15 V10 C4 7.5 6 6.5 6 5 C6 3.5 7.5 2.5 9 2.5 C10.5 2.5 12 3.5 12 5 C12 6.5 14 7.5 14 10 V15 Z"/><circle cx="9" cy="5.2" r="2.3" fill="#F3E9D7"/></g><g fill="#E2D9EC" stroke="#2D1B4E" stroke-width="1"><rect x="24" y="1" width="15" height="14"/><rect x="41" y="1" width="15" height="14"/><rect x="59" y="1" width="15" height="14"/></g><path d="M28 11 H34 M45 4 H52 V11 H45 Z M45 5.5 H52 M63 4 L70 11 M70 4 L63 11" fill="none" stroke="#2D1B4E" stroke-width="1.4"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="vaporwave-bust-win"] { height: 26px; padding: 0 8px 0 12px; background: linear-gradient(90deg, #FF71CE 0%, #B967FF 52%, #01CDFE 100%); border-bottom: 2px solid #2D1B4E; color: #FFFFFF; font-family: "IBM Plex Mono", monospace; font-size: 11px; font-weight: 700; letter-spacing: 0.08em; }\n.dv-ornament[data-ornament="vaporwave-bust-win"]::before { content: "A E S T H E T I C . E X E"; white-space: nowrap; }\n.dv-ornament[data-ornament="vaporwave-bust-win"] svg { width: 76px; height: 16px; flex-shrink: 0; }',
  },
  {
    id: 'solarpunk-leaf-panel',
    name: 'Solar Leaf Array',
    placement: 'hero-badge',
    description:
      'A sun-and-seedling medallion: terracotta rays behind a brass sun, with two deep-green leaves rising from a gold stem. A solar array grown rather than built.',
    svgMarkup:
      '<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><circle cx="32" cy="32" r="30" fill="#FFFDF7" stroke="#1E4D3B" stroke-width="2"/><g stroke="#C85A32" stroke-width="2" stroke-linecap="round"><path d="M32 4 V10"/><path d="M32 54 V60"/><path d="M4 32 H10"/><path d="M54 32 H60"/><path d="M12 12 L16.5 16.5"/><path d="M47.5 47.5 L52 52"/><path d="M52 12 L47.5 16.5"/><path d="M16.5 47.5 L12 52"/></g><circle cx="32" cy="24" r="10" fill="#E6A82E" stroke="#1E4D3B" stroke-width="1.5"/><path d="M32 54 V36" stroke="#1E4D3B" stroke-width="2" stroke-linecap="round"/><path d="M32 45 Q20 44 18 33 Q29 33 32 41 Z" fill="#1E4D3B"/><path d="M32 41 Q44 40 46 29 Q35 29 32 37 Z" fill="#1E4D3B"/><path d="M32 44 Q24 42 21 37 M32 40 Q40 38 43 33" stroke="#E6A82E" stroke-width="1.2" fill="none"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="solarpunk-leaf-panel"] { top: 12px; right: 14px; width: 64px; height: 64px; }\n.dv-ornament[data-ornament="solarpunk-leaf-panel"] svg { width: 64px; height: 64px; }',
  },
  {
    id: 'acid-chrome-shard',
    name: 'Acid Tribal Starburst',
    placement: 'hero-badge',
    description:
      'Sharp neo-Y2K liquid-chrome four-point starburst with acid-lime fill and curved tribal barbs.',
    svgMarkup:
      '<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="dv-ornament-acid-chrome" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F5F5F5"/><stop offset="0.35" stop-color="#A3A3A3"/><stop offset="0.5" stop-color="#111111"/><stop offset="0.75" stop-color="#D4D4D4"/><stop offset="1" stop-color="#737373"/></linearGradient></defs><path d="M32 2 L36 20 L42 14 L38 26 L62 32 L38 38 L42 50 L36 44 L32 62 L28 44 L22 50 L26 38 L2 32 L26 26 L22 14 L28 20 Z" fill="#CCFF00" stroke="url(#dv-ornament-acid-chrome)" stroke-width="2"/><path d="M32 10 L35 27 L54 32 L35 37 L32 54 L29 37 L10 32 L29 27 Z" fill="none" stroke="#0B0B0D" stroke-width="1.2"/><circle cx="32" cy="32" r="4" fill="#0B0B0D"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="acid-chrome-shard"] { top: 12px; right: 14px; width: 64px; height: 64px; }\n.dv-ornament[data-ornament="acid-chrome-shard"] svg { width: 64px; height: 64px; }',
  },
  {
    id: 'geocities-counter',
    name: 'GeoCities Pixel Marquee',
    placement: 'hero-badge',
    description:
      'A 1998 under-construction marquee: beveled silver frame, midnight starfield, a tiny blue globe and a magenta pixel burst. Pure home-page optimism, no text required.',
    svgMarkup:
      '<svg viewBox="0 0 112 30" xmlns="http://www.w3.org/2000/svg"><rect x="1" y="1" width="110" height="28" fill="#C0C0C0" stroke="#808080"/><path d="M2 2 H110 M2 2 V28" stroke="#FFFFFF" opacity="0.9"/><path d="M110 2 V28 M2 28 H110" stroke="#404040" opacity="0.7"/><rect x="7" y="6" width="98" height="18" fill="#000033"/><g fill="#FFFF00"><rect x="12" y="9" width="2" height="2"/><rect x="40" y="7" width="2" height="2"/><rect x="68" y="10" width="2" height="2"/><rect x="96" y="8" width="2" height="2"/><rect x="26" y="20" width="2" height="2"/><rect x="82" y="20" width="2" height="2"/></g><circle cx="26" cy="15" r="7" fill="#0000EE"/><ellipse cx="26" cy="15" rx="3" ry="7" fill="none" stroke="#00FF00" stroke-width="1"/><path d="M19 15 H33" stroke="#00FF00" stroke-width="1"/><path d="M41 15 H86" stroke="#FF00FF" stroke-width="2" stroke-dasharray="3 3"/><path d="M96 8 L99 14 L105 15 L99 16 L96 22 L93 16 L87 15 L93 14 Z" fill="#FF00FF"/><rect x="97" y="12" width="6" height="6" fill="#FFFF00"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="geocities-counter"] { top: 12px; right: 14px; width: 112px; height: 30px; }\n.dv-ornament[data-ornament="geocities-counter"] svg { width: 112px; height: 30px; }',
  },
  {
    id: 'y2k-chrome-pill',
    name: 'Y2K Gel Chrome Capsule',
    placement: 'hero-badge',
    description:
      'Y2K liquid-chrome capsule with black-to-silver metal gradient, cyan edge flare and sharp cybercore orbit ring.',
    svgMarkup:
      '<svg viewBox="0 0 104 36" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="dv-ornament-y2k-chrome" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F8FAFC"/><stop offset="0.35" stop-color="#9CA3AF"/><stop offset="0.5" stop-color="#111827"/><stop offset="0.7" stop-color="#D1D5DB"/><stop offset="1" stop-color="#4B5563"/></linearGradient></defs><ellipse cx="52" cy="18" rx="48" ry="12" fill="none" stroke="#67E8F9" stroke-width="1" opacity="0.8"/><rect x="4" y="6" width="96" height="24" rx="12" fill="url(#dv-ornament-y2k-chrome)" stroke="#E5E7EB" stroke-width="1.5"/><rect x="12" y="9" width="80" height="5" rx="2.5" fill="#FFFFFF" opacity="0.55"/><path d="M18 18 H42 M62 18 H86" stroke="#67E8F9" stroke-width="1.2" stroke-linecap="round"/><circle cx="52" cy="18" r="3" fill="#111827" stroke="#E5E7EB" stroke-width="1"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="y2k-chrome-pill"] { top: 12px; right: 14px; width: 104px; height: 36px; }\n.dv-ornament[data-ornament="y2k-chrome-pill"] svg { width: 104px; height: 36px; }',
  },
  {
    id: 'eink-folio-mark',
    name: 'Carta Folio Crop Mark',
    placement: 'stage-margin',
    description: 'Hairline page folio corner bracket inspired by E Ink Carta book-reader margins.',
    svgMarkup:
      '<svg viewBox="0 0 44 44" xmlns="http://www.w3.org/2000/svg"><g stroke="var(--ds-text-primary, #292824)" fill="none"><path d="M6 38 H38 V6" stroke-width="1.5"/><path d="M31 6 H38 V13" stroke-width="1"/></g><text x="22" y="31" font-family="ui-serif, Georgia, serif" font-size="10" font-weight="600" fill="var(--ds-text-primary, #292824)" text-anchor="middle">p. 42</text></svg>',
    cssRules:
      '.dv-ornament[data-ornament="eink-folio-mark"] { right: 16px; bottom: 16px; width: 44px; height: 44px; opacity: 0.7; color: var(--ds-text-primary, #292824); }\n.dv-ornament[data-ornament="eink-folio-mark"] svg { width: 44px; height: 44px; }',
  },
  {
    id: 'glass-caustic',
    name: 'Glass Caustic Refraction',
    placement: 'card-corners',
    description:
      'A frosted glass corner pane with caustic refraction arcs and cyan/pink chromatic dispersion.',
    svgMarkup:
      '<svg viewBox="0 0 96 96" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="dv-ornament-glass-pane" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFFFFF" stop-opacity="0.55"/><stop offset="1" stop-color="#D7ECFF" stop-opacity="0.15"/></linearGradient></defs><path d="M6 6 H90 V34 Q60 40 40 60 Q34 78 6 90 Z" fill="url(#dv-ornament-glass-pane)" stroke="#FFFFFF" stroke-opacity="0.6"/><g fill="none" stroke-width="1.5"><path d="M14 24 C36 18 52 28 68 18" stroke="#FFFFFF" opacity="0.7"/><path d="M18 40 C40 34 54 48 74 36" stroke="#A7F3FF" opacity="0.8"/><path d="M22 58 C44 50 58 66 80 54" stroke="#F9A8D4" opacity="0.7"/><path d="M10 72 C30 64 46 76 64 68" stroke="#FFFFFF" opacity="0.45"/></g></svg>',
    cssRules:
      '.dv-ornament[data-ornament="glass-caustic"] { top: 8px; left: 8px; width: 96px; height: 96px; }\n.dv-ornament[data-ornament="glass-caustic"] svg { width: 96px; height: 96px; }',
  },
  {
    id: 'washi-fiber',
    name: 'Washi Fiber Deckle',
    placement: 'hero-edges',
    description:
      'A deckle edge of layered translucent warm-beige kozo paper fibers and smooth organic contours, with gold and earth thread strokes and no black voids.',
    svgMarkup:
      '<svg viewBox="0 0 240 30" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg"><defs><filter id="washi-deckle-g" x="-5%" y="-25%" width="110%" height="150%"><feTurbulence type="fractalNoise" baseFrequency="0.018 0.08" numOctaves="2" seed="7" result="noise"/><feDisplacementMap in="SourceGraphic" in2="noise" scale="4" xChannelSelector="R" yChannelSelector="G"/></filter></defs><g filter="url(#washi-deckle-g)"><path d="M0 0 H240 V21 C210 27 180 20 150 24 C120 28 90 20 60 25 C30 30 0 22 0 24 Z" fill="#EAE2D3" opacity="0.85"/><path d="M0 4 H240 V24 C205 30 175 23 145 27 C115 31 85 23 55 27 C25 31 0 25 0 26 Z" fill="#D8CCB8" opacity="0.45"/></g><g stroke="#B49A6A" stroke-width="0.7" opacity="0.5" fill="none"><path d="M0 9 Q30 5 60 11 T120 9 T180 12 T240 8"/><path d="M0 15 Q40 19 80 13 T160 17 T240 13"/><path d="M0 22 Q24 18 54 24 T110 21 T240 25"/><path d="M22 2 Q18 14 28 28"/><path d="M96 3 Q106 15 100 28"/><path d="M168 4 Q158 15 172 28"/></g><path d="M0 0 H240" stroke="#C9B98F" stroke-width="1"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="washi-fiber"] { top: 0; left: 0; right: 0; width: 100%; height: 30px; opacity: 0.6; }\n.dv-ornament[data-ornament="washi-fiber"] svg { width: 100%; height: 30px; }',
  },
];
