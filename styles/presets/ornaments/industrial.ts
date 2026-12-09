import type { PresetOrnament } from '@/types/theme';

const hazard = `.dv-hero { position: relative; overflow: hidden; }
.dv-hero::before { content: ""; position: absolute; top: 0; left: 0; right: 0; height: 8px; background: repeating-linear-gradient(45deg, #111111 0 10px, #FACC15 10px 20px); pointer-events: none; z-index: 0; }
.dv-hero .ds-hero-body { position: relative; z-index: 1; }
.dv-ornament[data-ornament="hazard-stripe"] { display: none; }`;

export const INDUSTRIAL_ORNAMENTS: readonly PresetOrnament[] = [
  {
    id: 'hazard-stripe',
    name: 'Hazard Warning Stripe',
    placement: 'hero-top-bar',
    description:
      'An 8px diagonal caution band with cassette-futurism safety glyph ticks, borrowing industrial cargo-bay warning language.',
    svgMarkup:
      '<svg viewBox="0 0 240 8" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg"><defs><pattern id="dv-ornament-hazard" width="16" height="8" patternUnits="userSpaceOnUse"><rect width="16" height="8" fill="#111111"/><path d="M0 8 L8 0 H14 L6 8 Z M14 8 L16 6 V8 Z M0 0 H2 L0 2 Z" fill="#FACC15"/></pattern></defs><rect width="240" height="8" fill="url(#dv-ornament-hazard)"/><g fill="#FACC15" opacity="0.9"><rect x="38" y="1.5" width="8" height="5" rx="0.5"/><rect x="118" y="1.5" width="8" height="5" rx="0.5"/><rect x="198" y="1.5" width="8" height="5" rx="0.5"/></g><g stroke="#111111" stroke-width="0.8"><path d="M40 4 H44 M42 2.5 V5.5 M120 4 H124 M122 2.5 V5.5 M200 4 H204 M202 2.5 V5.5"/></g></svg>',
    cssRules: hazard,
  },
  {
    id: 'rack-screws',
    name: 'Rack Screw Corners',
    placement: 'card-corners',
    description:
      'A Eurorack-style knurled M3 rack thumbscrew with nylon washer and slotted/hex head.',
    svgMarkup:
      '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><defs><radialGradient id="dv-ornament-rack-metal" cx="35%" cy="35%" r="70%"><stop offset="0" stop-color="#F3F4F6"/><stop offset="1" stop-color="#6B7280"/></radialGradient></defs><circle cx="12" cy="12" r="10" fill="#E5E7EB" stroke="#9CA3AF" stroke-width="1"/><circle cx="12" cy="12" r="8" fill="url(#dv-ornament-rack-metal)" stroke="#6B7280" stroke-width="1"/><circle cx="12" cy="12" r="5.5" fill="none" stroke="#D1D5DB" stroke-width="0.8"/><path d="M8 12 H16 M12 8 V16" stroke="#4B5563" stroke-width="1.2" stroke-linecap="round"/><path d="M9.5 9.5 L14.5 14.5 M14.5 9.5 L9.5 14.5" stroke="#4B5563" stroke-width="0.8" stroke-linecap="round"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="rack-screws"] { bottom: 10px; right: 10px; width: 24px; height: 24px; }\n.dv-ornament[data-ornament="rack-screws"] svg { width: 24px; height: 24px; }',
  },
  {
    id: 'speaker-grille',
    name: 'Speaker Grille Perforation',
    placement: 'hero-top-bar',
    description:
      'A three-row staggered acoustic perforation matrix with subtle inner bevels, like a Braun radio grille.',
    svgMarkup:
      '<svg viewBox="0 0 240 12" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg"><defs><pattern id="dv-ornament-grille" width="12" height="6" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.2" fill="#D7D2C8"/><circle cx="2" cy="2" r="0.8" fill="#B9B3A8"/><circle cx="8" cy="5" r="1.2" fill="#D7D2C8"/><circle cx="8" cy="5" r="0.8" fill="#B9B3A8"/></pattern></defs><rect width="240" height="12" fill="url(#dv-ornament-grille)"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="speaker-grille"] { top: 0; left: 0; right: 0; width: 100%; height: 12px; }\n.dv-ornament[data-ornament="speaker-grille"] svg { width: 100%; height: 12px; }',
  },
  {
    id: 'rotary-encoders',
    name: 'Rotary Encoder Cluster',
    placement: 'hero-badge',
    description:
      'A four-knob OP-1 style encoder row with blue/green/white/orange caps and single position indicators.',
    svgMarkup:
      '<svg viewBox="0 0 152 40" xmlns="http://www.w3.org/2000/svg"><g><circle cx="20" cy="20" r="14" fill="#E7E5E4" stroke="#A8A29E" stroke-width="1.5"/><circle cx="20" cy="20" r="10" fill="#D6D3D1"/><path d="M20 10 V14" stroke="#3B82F6" stroke-width="2" stroke-linecap="round"/></g><g><circle cx="56" cy="20" r="14" fill="#E7E5E4" stroke="#A8A29E" stroke-width="1.5"/><circle cx="56" cy="20" r="10" fill="#D6D3D1"/><path d="M56 10 V14" stroke="#22C55E" stroke-width="2" stroke-linecap="round"/></g><g><circle cx="92" cy="20" r="14" fill="#E7E5E4" stroke="#A8A29E" stroke-width="1.5"/><circle cx="92" cy="20" r="10" fill="#D6D3D1"/><path d="M92 10 V14" stroke="#F5F5F4" stroke-width="2" stroke-linecap="round"/></g><g><circle cx="128" cy="20" r="14" fill="#E7E5E4" stroke="#A8A29E" stroke-width="1.5"/><circle cx="128" cy="20" r="10" fill="#D6D3D1"/><path d="M128 10 V14" stroke="#F97316" stroke-width="2" stroke-linecap="round"/></g></svg>',
    cssRules:
      '.dv-ornament[data-ornament="rotary-encoders"] { top: 12px; right: 12px; width: 152px; height: 40px; }\n.dv-ornament[data-ornament="rotary-encoders"] svg { width: 152px; height: 40px; }',
  },
  {
    id: 'dsky-annunciator',
    name: 'DSKY Annunciator Row',
    placement: 'hero-top-bar',
    description:
      'Apollo DSKY annunciator warning matrix in electroluminescent green/amber lamp blocks.',
    svgMarkup:
      '<svg viewBox="0 0 240 20" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg"><rect width="240" height="20" fill="#1A1C18"/><g font-family="ui-monospace, monospace" font-size="5" font-weight="700" text-anchor="middle"><rect x="8" y="3" width="48" height="14" rx="1" fill="#1E3A22" stroke="#39D98A" stroke-width="0.8"/><text x="32" y="12" fill="#39D98A">UPLINK ACTY</text><rect x="62" y="3" width="36" height="14" rx="1" fill="#2A2412" stroke="#F6C453" stroke-width="0.8"/><text x="80" y="12" fill="#F6C453">TEMP</text><rect x="104" y="3" width="36" height="14" rx="1" fill="#1E3A22" stroke="#39D98A" stroke-width="0.8"/><text x="122" y="12" fill="#39D98A">NO ATT</text><rect x="146" y="3" width="36" height="14" rx="1" fill="#2A2412" stroke="#F6C453" stroke-width="0.8"/><text x="164" y="12" fill="#F6C453">STBY</text><rect x="188" y="3" width="44" height="14" rx="1" fill="#1E3A22" stroke="#39D98A" stroke-width="0.8"/><text x="210" y="12" fill="#39D98A">KEY REL</text></g></svg>',
    cssRules:
      '.dv-ornament[data-ornament="dsky-annunciator"] { top: 0; left: 0; right: 0; width: 100%; height: 20px; }\n.dv-ornament[data-ornament="dsky-annunciator"] svg { width: 100%; height: 20px; display: block; }',
  },
  {
    id: 'sport-stripe',
    name: 'MEGA BASS Diagonal Stripe',
    placement: 'hero-top-bar',
    description:
      'Sony Sports WM-F5 diagonal racing stripes in yellow, charcoal and orange with a crisp SPORTS badge cutout.',
    svgMarkup:
      '<svg viewBox="0 0 240 12" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg"><rect width="240" height="12" fill="#FFD200"/><g transform="skewX(-25)"><rect x="10" y="0" width="18" height="12" fill="#26282A"/><rect x="32" y="0" width="8" height="12" fill="#E8502A"/><rect x="170" y="0" width="18" height="12" fill="#26282A"/><rect x="192" y="0" width="8" height="12" fill="#E8502A"/></g><g><rect x="96" y="1" width="48" height="10" rx="1" fill="#26282A"/><path d="M101 8.5 V6.5 H105 V5.5 H101 V3.5 H106 V4.5 H102 V5.5 H106 V8.5 Z M108 3.5 H112 V4.5 H109 V5.5 H112 V8.5 H108 V7.5 H111 V6.5 H108 Z M114 3.5 H118 V8.5 H117 V4.5 H115 V8.5 H114 Z M120 3.5 H124 V4.5 H121 V5.5 H124 V8.5 H120 V7.5 H123 V6.5 H120 Z M126 3.5 H130 V4.5 H127 V8.5 H126 Z M132 3.5 H136 V4.5 H133 V5.5 H136 V6.5 H133 V8.5 H132 Z" fill="#FFD200"/></g></svg>',
    cssRules:
      '.dv-ornament[data-ornament="sport-stripe"] { top: 0; left: 0; right: 0; width: 100%; height: 12px; }\n.dv-ornament[data-ornament="sport-stripe"] svg { width: 100%; height: 12px; display: block; }',
  },
  {
    id: 'nixie-cathode-glow',
    name: 'Nixie Seven-Segment Tube',
    placement: 'hero-badge',
    description:
      'A single bakelite nixie tube with a seven-segment numeral, amber cathode bloom and a metal base collar. The digit is geometry, not type.',
    svgMarkup:
      '<svg viewBox="0 0 56 72" xmlns="http://www.w3.org/2000/svg"><defs><radialGradient id="nixie-v2-glow" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#FF8A1E" stop-opacity="0.55"/><stop offset="1" stop-color="#FF8A1E" stop-opacity="0"/></radialGradient></defs><circle cx="28" cy="32" r="26" fill="url(#nixie-v2-glow)"/><rect x="10" y="6" width="36" height="54" rx="18" fill="#211811" stroke="#5A4127" stroke-width="1.5"/><rect x="14" y="2" width="28" height="8" rx="4" fill="#2E2218" stroke="#5A4127"/><rect x="8" y="58" width="40" height="10" rx="3" fill="#2E2218" stroke="#5A4127"/><g fill="#FF8A1E"><rect x="20" y="16" width="16" height="4" rx="2"/><rect x="18" y="20" width="4" height="12" rx="2"/><rect x="34" y="20" width="4" height="12" rx="2"/><rect x="20" y="31" width="16" height="4" rx="2"/><rect x="18" y="35" width="4" height="12" rx="2"/><rect x="34" y="35" width="4" height="12" rx="2"/><rect x="20" y="46" width="16" height="4" rx="2"/></g><g fill="#FFD9A0" opacity="0.7"><rect x="21" y="17.5" width="14" height="1.2" rx="0.6"/><rect x="19.4" y="21" width="1.2" height="10" rx="0.6"/></g><rect x="20" y="62" width="16" height="2" fill="#C9A227"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="nixie-cathode-glow"] { top: 12px; right: 14px; width: 56px; height: 72px; }\n.dv-ornament[data-ornament="nixie-cathode-glow"] svg { width: 56px; height: 72px; }',
  },
  {
    id: 'shutter-dial',
    name: 'Shutter Speed Dial',
    placement: 'hero-badge',
    description:
      'A knurled Leica-style shutter dial with engraved speed ticks. It sits like a physical control bolted above the interface.',
    svgMarkup:
      '<svg viewBox="0 0 56 56" xmlns="http://www.w3.org/2000/svg"><circle cx="28" cy="28" r="26" fill="#1C1C1A" stroke="#B8B3A7" stroke-width="2"/><circle cx="28" cy="28" r="17" fill="#2B2B28" stroke="#6B675E"/><g stroke="#D8D2C4" stroke-width="1.6"><path d="M28 5 V12"/><path d="M28 44 V51"/><path d="M5 28 H12"/><path d="M44 28 H51"/></g><path d="M28 28 L38 18" stroke="#E8502A" stroke-width="2.4"/><circle cx="28" cy="28" r="3" fill="#E8502A"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="shutter-dial"] { top: 12px; right: 14px; width: 56px; height: 56px; }\n.dv-ornament[data-ornament="shutter-dial"] svg { width: 56px; height: 56px; }',
  },
  {
    id: 'coin-op-badge',
    name: 'Coin-Op Credit Badge',
    placement: 'hero-badge',
    description:
      'Arcade coin-op insert panel with twin slots, beveled coin-return and lit 25? credit window.',
    svgMarkup:
      '<svg viewBox="0 0 96 56" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="dv-ornament-coin-bevel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FDE68A"/><stop offset="1" stop-color="#B45309"/></linearGradient></defs><rect x="2" y="2" width="92" height="52" rx="6" fill="#1F1B18" stroke="#8B5A2B" stroke-width="2"/><rect x="10" y="10" width="10" height="30" rx="2" fill="#0B0B0B" stroke="#6B7280"/><rect x="24" y="10" width="10" height="30" rx="2" fill="#0B0B0B" stroke="#6B7280"/><rect x="44" y="10" width="40" height="18" rx="3" fill="#3A1212" stroke="#EF4444" stroke-width="1.5"/><text x="64" y="23" font-family="ui-monospace, monospace" font-size="10" font-weight="700" fill="#FCA5A5" text-anchor="middle">25?</text><rect x="50" y="34" width="28" height="10" rx="5" fill="url(#dv-ornament-coin-bevel)" stroke="#92400E"/><circle cx="64" cy="39" r="2" fill="#7C2D12"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="coin-op-badge"] { top: 10px; right: 10px; width: 96px; height: 56px; }\n.dv-ornament[data-ornament="coin-op-badge"] svg { width: 96px; height: 56px; }',
  },
  {
    id: 'trackpoint-tri',
    name: 'TrackPoint Tri-Point',
    placement: 'card-corners',
    description:
      'A single crimson ThinkPad TrackPoint cap with textured grip dots and dark keycap surround.',
    svgMarkup:
      '<svg viewBox="0 0 36 36" xmlns="http://www.w3.org/2000/svg"><defs><radialGradient id="dv-ornament-trackpoint-cap" cx="35%" cy="30%" r="70%"><stop offset="0" stop-color="#EF4444"/><stop offset="1" stop-color="#991B1B"/></radialGradient></defs><rect x="2" y="2" width="32" height="32" rx="4" fill="#1F2937" stroke="#4B5563" stroke-width="1"/><circle cx="18" cy="18" r="9" fill="url(#dv-ornament-trackpoint-cap)" stroke="#7F1D1D" stroke-width="1"/><g fill="#FCA5A5" opacity="0.8"><circle cx="15" cy="15" r="0.7"/><circle cx="18" cy="14" r="0.7"/><circle cx="21" cy="15" r="0.7"/><circle cx="14" cy="18" r="0.7"/><circle cx="18" cy="18" r="0.7"/><circle cx="22" cy="18" r="0.7"/><circle cx="15" cy="21" r="0.7"/><circle cx="18" cy="22" r="0.7"/><circle cx="21" cy="21" r="0.7"/></g><path d="M14 12 C16 10 20 10 22 12" fill="none" stroke="#FECACA" stroke-width="0.8" opacity="0.7"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="trackpoint-tri"] { bottom: 10px; right: 10px; width: 36px; height: 36px; }\n.dv-ornament[data-ornament="trackpoint-tri"] svg { width: 36px; height: 36px; }',
  },
  {
    id: 'vu-meter',
    name: 'Stereo VU Meter',
    placement: 'card-header',
    description:
      'A stereo vertical LED ladder meter with green/amber/red segments like a Pioneer DJM channel strip.',
    svgMarkup:
      '<svg viewBox="0 0 56 72" xmlns="http://www.w3.org/2000/svg"><rect width="56" height="72" rx="3" fill="#1A1A1A" stroke="#4B5563" stroke-width="1.5"/><g><rect x="14" y="10" width="8" height="4" fill="#22C55E"/><rect x="14" y="16" width="8" height="4" fill="#22C55E"/><rect x="14" y="22" width="8" height="4" fill="#22C55E"/><rect x="14" y="28" width="8" height="4" fill="#22C55E"/><rect x="14" y="34" width="8" height="4" fill="#A3E635"/><rect x="14" y="40" width="8" height="4" fill="#FACC15"/><rect x="14" y="46" width="8" height="4" fill="#FB923C"/><rect x="14" y="52" width="8" height="4" fill="#374151"/><rect x="14" y="58" width="8" height="4" fill="#374151"/></g><g><rect x="34" y="10" width="8" height="4" fill="#22C55E"/><rect x="34" y="16" width="8" height="4" fill="#22C55E"/><rect x="34" y="22" width="8" height="4" fill="#22C55E"/><rect x="34" y="28" width="8" height="4" fill="#22C55E"/><rect x="34" y="34" width="8" height="4" fill="#A3E635"/><rect x="34" y="40" width="8" height="4" fill="#FACC15"/><rect x="34" y="46" width="8" height="4" fill="#374151"/><rect x="34" y="52" width="8" height="4" fill="#374151"/><rect x="34" y="58" width="8" height="4" fill="#374151"/></g><g fill="#9CA3AF" font-family="ui-monospace, monospace" font-size="4"><text x="18" y="68" text-anchor="middle">L</text><text x="38" y="68" text-anchor="middle">R</text></g></svg>',
    cssRules:
      '.dv-ornament[data-ornament="vu-meter"] { top: 10px; right: 10px; width: 56px; height: 72px; }\n.dv-ornament[data-ornament="vu-meter"] svg { width: 56px; height: 72px; }',
  },
  {
    id: 'ppi-sweep',
    name: 'Sonar PPI Contact Scope',
    placement: 'hero-badge',
    description:
      'A plan-position sonar scope painted from the preset palette: inset screen, range rings, crosshairs, a sweep wedge and two contact echoes.',
    svgMarkup:
      '<svg viewBox="0 0 72 72" xmlns="http://www.w3.org/2000/svg"><circle cx="36" cy="36" r="33" fill="var(--ds-bg-inset)" stroke="var(--ds-border-color)" stroke-width="2"/><g fill="none" stroke="var(--ds-border-color)" stroke-width="1"><circle cx="36" cy="36" r="24" opacity="0.7"/><circle cx="36" cy="36" r="15" opacity="0.55"/><path d="M36 4 V68 M4 36 H68" opacity="0.5"/></g><path d="M36 36 L58 16 A30 30 0 0 1 66 40 Z" fill="var(--ds-accent-secondary)" opacity="0.22"/><path d="M36 36 L58 16" stroke="var(--ds-accent-primary)" stroke-width="2"/><circle cx="50" cy="26" r="2.2" fill="var(--ds-accent-primary)"/><circle cx="29" cy="50" r="1.8" fill="var(--ds-accent-secondary)"/><circle cx="36" cy="36" r="2" fill="var(--ds-accent-primary)"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="ppi-sweep"] { top: 12px; right: 14px; width: 72px; height: 72px; opacity: 0.9; }\n.dv-ornament[data-ornament="ppi-sweep"] svg { width: 72px; height: 72px; }',
  },
  {
    id: 'attitude-horizon',
    name: 'Cockpit Attitude Horizon',
    placement: 'hero-badge',
    description:
      'An electronic flight instrument attitude indicator with cyan sky, amber ground pitch ladder, and fixed gull-wing aircraft reticle.',
    svgMarkup:
      '<svg viewBox="0 0 68 68" xmlns="http://www.w3.org/2000/svg"><circle cx="34" cy="34" r="31" fill="#0A1016" stroke="#4B5866" stroke-width="2"/><path d="M8 34 A26 26 0 0 1 60 34 Z" fill="#0B3B5E"/><path d="M8 34 A26 26 0 0 0 60 34 Z" fill="#4E2A12"/><path d="M10 34 H58" stroke="#E8F1F8" stroke-width="1.5"/><path d="M24 22 H44 M27 28 H41 M27 40 H41 M24 46 H44" stroke="#E8F1F8" stroke-width="1.2"/><path d="M16 34 H28 L34 39 L40 34 H52" fill="none" stroke="#FACC15" stroke-width="2.2"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="attitude-horizon"] { top: 12px; right: 14px; width: 68px; height: 68px; }\n.dv-ornament[data-ornament="attitude-horizon"] svg { width: 68px; height: 68px; }',
  },
  {
    id: 'analog-vu-needle',
    name: 'Warm Analog VU Meter',
    placement: 'card-header',
    description:
      'A classic champagne-backlit analog dB needle meter from 1970s Japanese hi-fi amplifiers, marked with a black scale arc and crimson overload zone.',
    svgMarkup:
      '<svg viewBox="0 0 112 58" xmlns="http://www.w3.org/2000/svg"><rect x="1" y="1" width="110" height="56" rx="4" fill="#F2E2BA" stroke="#3F3728" stroke-width="2"/><path d="M16 40 Q56 14 78 24" fill="none" stroke="#231F1A" stroke-width="2"/><path d="M78 24 Q88 29 96 40" fill="none" stroke="#B91C1C" stroke-width="2.5"/><path d="M56 52 L74 20" stroke="#181512" stroke-width="2.2"/><circle cx="56" cy="52" r="5" fill="#2B2620"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="analog-vu-needle"] { top: 10px; right: 12px; width: 112px; height: 58px; }\n.dv-ornament[data-ornament="analog-vu-needle"] svg { width: 112px; height: 58px; }',
  },
  {
    id: 'splitflap-header',
    name: 'Solari Split-Flap Module',
    placement: 'hero-top-bar',
    description:
      'A Solari split-flap board strip with hinged modules and glyph halves split across the center gap.',
    svgMarkup:
      '<svg viewBox="0 0 240 24" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg"><rect width="240" height="24" fill="#1C1C1C"/><g fill="#2A2A2A" stroke="#111111" stroke-width="1"><rect x="8" y="3" width="28" height="18" rx="1"/><rect x="40" y="3" width="28" height="18" rx="1"/><rect x="72" y="3" width="28" height="18" rx="1"/><rect x="104" y="3" width="28" height="18" rx="1"/><rect x="136" y="3" width="28" height="18" rx="1"/><rect x="168" y="3" width="28" height="18" rx="1"/><rect x="200" y="3" width="28" height="18" rx="1"/></g><g stroke="#0A0A0A" stroke-width="1"><path d="M8 12 H36 M40 12 H68 M72 12 H100 M104 12 H132 M136 12 H164 M168 12 H196 M200 12 H228"/></g><g fill="#F3F4F6"><rect x="18" y="6" width="8" height="5"/><rect x="18" y="13" width="8" height="5"/><rect x="50" y="6" width="8" height="5"/><rect x="50" y="13" width="8" height="5"/><rect x="82" y="6" width="8" height="5"/><rect x="82" y="13" width="8" height="5"/><rect x="114" y="6" width="8" height="5"/><rect x="114" y="13" width="8" height="5"/><rect x="146" y="6" width="8" height="5"/><rect x="146" y="13" width="8" height="5"/><rect x="178" y="6" width="8" height="5"/><rect x="178" y="13" width="8" height="5"/><rect x="210" y="6" width="8" height="5"/><rect x="210" y="13" width="8" height="5"/></g></svg>',
    cssRules:
      '.dv-ornament[data-ornament="splitflap-header"] { top: 0; left: 0; right: 0; width: 100%; height: 24px; }\n.dv-ornament[data-ornament="splitflap-header"] svg { width: 100%; height: 24px; display: block; }',
  },
  {
    id: 'oscilloscope-graticule',
    name: 'CRT Dual-Trace Graticule',
    placement: 'hero-badge',
    description:
      'A phosphor CRT graticule with calibrated divisions and two offset sine traces, inked with the preset display green.',
    svgMarkup:
      '<svg viewBox="0 0 100 60" xmlns="http://www.w3.org/2000/svg"><rect x="1" y="1" width="98" height="58" rx="4" fill="var(--ds-bg-inset)" stroke="var(--ds-border-color)" stroke-width="1.5"/><g stroke="var(--ds-border-color)" stroke-width="0.8" opacity="0.35"><path d="M13 2 V58 M25 2 V58 M37 2 V58 M49 2 V58 M61 2 V58 M73 2 V58 M85 2 V58"/><path d="M2 12 H98 M2 24 H98 M2 36 H98 M2 48 H98"/></g><path d="M50 2 V58 M2 30 H98" stroke="var(--ds-border-color)" stroke-width="1" opacity="0.6"/><path d="M4 30 C10 12 18 12 24 30 S38 48 44 30 S58 12 64 30 S78 48 84 30 S94 20 96 24" fill="none" stroke="var(--ds-accent-primary)" stroke-width="2" stroke-linecap="round"/><path d="M4 38 C10 26 18 26 24 38 S38 50 44 38 S58 26 64 38 S78 50 84 38 S94 32 96 34" fill="none" stroke="var(--ds-accent-secondary)" stroke-width="1.4" opacity="0.8"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="oscilloscope-graticule"] { top: 12px; right: 14px; width: 100px; height: 60px; }\n.dv-ornament[data-ornament="oscilloscope-graticule"] svg { width: 100px; height: 60px; }',
  },
  {
    id: 'vfd-filament',
    name: 'VFD Phosphor Bar',
    placement: 'hero-badge',
    description:
      'A blue-green vacuum fluorescent display strip crossed by fine tensioned filament wires.',
    svgMarkup:
      '<svg viewBox="0 0 116 28" xmlns="http://www.w3.org/2000/svg"><rect x="1" y="1" width="114" height="26" rx="3" fill="#081316" stroke="#1B3C42" stroke-width="1.5"/><g fill="#38F2D6"><rect x="8" y="8" width="10" height="12" rx="1"/><rect x="22" y="8" width="10" height="12" rx="1"/><rect x="36" y="8" width="10" height="12" rx="1"/><rect x="50" y="8" width="10" height="12" rx="1"/></g><g fill="#124249"><rect x="64" y="8" width="10" height="12" rx="1"/><rect x="78" y="8" width="10" height="12" rx="1"/><rect x="92" y="8" width="10" height="12" rx="1"/></g><path d="M4 10 H112 M4 18 H112" stroke="#081316" stroke-width="0.9" opacity="0.6"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="vfd-filament"] { top: 12px; right: 14px; width: 116px; height: 28px; }\n.dv-ornament[data-ornament="vfd-filament"] svg { width: 116px; height: 28px; }',
  },
  {
    id: 'cnc-caliper-rule',
    name: 'Machined Vernier Scale',
    placement: 'hero-top-bar',
    description:
      'A machined millimeter scale with vernier sub-scale and orange datum cursor, readable without horizontal stretch.',
    svgMarkup:
      '<svg viewBox="0 0 240 12" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg"><rect width="240" height="12" fill="#2A2D31"/><g stroke="#9AA3AD" stroke-width="1"><path d="M10 12 V4 M30 12 V4 M50 12 V4 M70 12 V4 M90 12 V4 M110 12 V4 M130 12 V4 M150 12 V4 M170 12 V4 M190 12 V4 M210 12 V4 M230 12 V4"/></g><g stroke="#6B737C" stroke-width="0.8"><path d="M20 12 V7 M40 12 V7 M60 12 V7 M80 12 V7 M100 12 V7 M120 12 V7 M140 12 V7 M160 12 V7 M180 12 V7 M200 12 V7 M220 12 V7"/></g><g stroke="#8B949E" stroke-width="0.6"><path d="M62 2 V6 M66 2 V6 M70 2 V6 M74 2 V6 M78 2 V6 M82 2 V6 M86 2 V6 M90 2 V6 M94 2 V6"/></g><path d="M80 0 V12" stroke="#FF6A00" stroke-width="1.5"/><path d="M76 0 H84" stroke="#FF6A00" stroke-width="1.5"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="cnc-caliper-rule"] { top: 0; left: 0; right: 0; width: 100%; height: 12px; background: #2A2D31; }\n.dv-ornament[data-ornament="cnc-caliper-rule"] svg { width: 100%; height: 12px; display: block; }',
  },
  {
    id: 'dazzle-chevron',
    name: 'Razzle-Dazzle Chevron',
    placement: 'hero-top-bar',
    description:
      'A razzle-dazzle band of intersecting black-and-ivory chevrons with broken symmetry to disrupt range-finding.',
    svgMarkup:
      '<svg viewBox="0 0 240 10" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg"><rect width="240" height="10" fill="#F4EFE2"/><g fill="#111111"><path d="M0 10 L18 0 L34 0 L16 10 Z"/><path d="M24 10 L44 0 L58 0 L38 10 Z"/><path d="M52 0 L70 10 L92 10 L74 0 Z"/><path d="M86 10 L108 0 L120 0 L98 10 Z"/><path d="M114 0 L136 10 L156 10 L134 0 Z"/><path d="M150 10 L176 0 L190 0 L164 10 Z"/><path d="M184 0 L206 10 L228 10 L206 0 Z"/><path d="M220 10 L240 0 V10 Z"/></g><path d="M0 5 H240" stroke="#111111" stroke-width="0.6" opacity="0.35"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="dazzle-chevron"] { top: 0; left: 0; right: 0; width: 100%; height: 10px; }\n.dv-ornament[data-ornament="dazzle-chevron"] svg { width: 100%; height: 10px; }',
  },
  {
    id: 'morse-tape',
    name: 'Morse Paper Tape',
    placement: 'hero-top-bar',
    description:
      'A punched telegraph tape reading in dots and dashes, with sprocket track. Uses slice to avoid stretching dots.',
    svgMarkup:
      '<svg viewBox="0 0 200 16" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg"><rect width="200" height="16" fill="#E8DFC8"/><g fill="#2A241C"><circle cx="10" cy="7" r="2"/><circle cx="18" cy="7" r="2"/><circle cx="26" cy="7" r="2"/><rect x="34" y="5" width="10" height="4" rx="0.5"/><rect x="50" y="5" width="10" height="4" rx="0.5"/><circle cx="66" cy="7" r="2"/><rect x="74" y="5" width="10" height="4" rx="0.5"/><circle cx="90" cy="7" r="2"/><circle cx="98" cy="7" r="2"/><rect x="106" y="5" width="10" height="4" rx="0.5"/><circle cx="122" cy="7" r="2"/><rect x="130" y="5" width="10" height="4" rx="0.5"/><rect x="146" y="5" width="10" height="4" rx="0.5"/><circle cx="162" cy="7" r="2"/><circle cx="170" cy="7" r="2"/><rect x="178" y="5" width="10" height="4" rx="0.5"/></g><g fill="#B9AC90"><circle cx="6" cy="13" r="1"/><circle cx="20" cy="13" r="1"/><circle cx="34" cy="13" r="1"/><circle cx="48" cy="13" r="1"/><circle cx="62" cy="13" r="1"/><circle cx="76" cy="13" r="1"/><circle cx="90" cy="13" r="1"/><circle cx="104" cy="13" r="1"/><circle cx="118" cy="13" r="1"/><circle cx="132" cy="13" r="1"/><circle cx="146" cy="13" r="1"/><circle cx="160" cy="13" r="1"/><circle cx="174" cy="13" r="1"/><circle cx="188" cy="13" r="1"/></g></svg>',
    cssRules:
      '.dv-ornament[data-ornament="morse-tape"] { top: 0; left: 0; right: 0; width: 100%; height: 16px; }\n.dv-ornament[data-ornament="morse-tape"] svg { width: 100%; height: 16px; display: block; }',
  },
  {
    id: 'ecg-waveform',
    name: 'ECG Trace Waveform',
    placement: 'card-header',
    description:
      'A calibrated ECG waveform across a monitor grid, reading as a vital sign rather than decoration.',
    svgMarkup:
      '<svg viewBox="0 0 240 40" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg"><rect width="240" height="40" fill="#07130D"/><defs><pattern id="dv-ornament-ecg-grid" width="10" height="10" patternUnits="userSpaceOnUse"><path d="M10 0 H0 V10" fill="none" stroke="#143022" stroke-width="0.8"/></pattern></defs><rect width="240" height="40" fill="url(#dv-ornament-ecg-grid)"/><path d="M0 28 H28 L36 28 L42 24 L48 28 L56 28 L60 30 L66 10 L72 34 L78 26 L90 28 H120 L128 28 L134 24 L140 28 L148 28 L152 30 L158 10 L164 34 L170 26 L182 28 H240" fill="none" stroke="#39D98A" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="ecg-waveform"] { top: 0; left: 0; right: 0; width: 100%; height: 40px; }\n.dv-ornament[data-ornament="ecg-waveform"] svg { width: 100%; height: 40px; display: block; }',
  },
  {
    id: 'braille-cell',
    name: 'Braille Cell Cluster',
    placement: 'hero-badge',
    description:
      'Three embossed six-dot braille cells with authentic tactile proportions: 9px column spacing, 10px row pitch and soft emboss shadows.',
    svgMarkup:
      '<svg viewBox="0 0 80 40" xmlns="http://www.w3.org/2000/svg"><g fill="#9C9484"><circle cx="10.8" cy="11" r="2.3"/><circle cx="19.8" cy="11" r="2.3"/><circle cx="10.8" cy="21" r="2.3"/><circle cx="19.8" cy="21" r="2.3"/><circle cx="10.8" cy="31" r="2.3"/><circle cx="34.8" cy="11" r="2.3"/><circle cx="43.8" cy="11" r="2.3"/><circle cx="43.8" cy="21" r="2.3"/><circle cx="34.8" cy="31" r="2.3"/><circle cx="43.8" cy="31" r="2.3"/><circle cx="58.8" cy="11" r="2.3"/><circle cx="67.8" cy="11" r="2.3"/><circle cx="58.8" cy="21" r="2.3"/><circle cx="67.8" cy="21" r="2.3"/><circle cx="58.8" cy="31" r="2.3"/><circle cx="67.8" cy="31" r="2.3"/></g><g fill="#F4EFE2" stroke="#7A7364" stroke-width="0.7"><circle cx="10" cy="10" r="2.2"/><circle cx="19" cy="10" r="2.2"/><circle cx="10" cy="20" r="2.2"/><circle cx="19" cy="20" r="2.2"/><circle cx="10" cy="30" r="2.2"/><circle cx="34" cy="10" r="2.2"/><circle cx="43" cy="10" r="2.2"/><circle cx="43" cy="20" r="2.2"/><circle cx="34" cy="30" r="2.2"/><circle cx="43" cy="30" r="2.2"/><circle cx="58" cy="10" r="2.2"/><circle cx="67" cy="10" r="2.2"/><circle cx="58" cy="20" r="2.2"/><circle cx="67" cy="20" r="2.2"/><circle cx="58" cy="30" r="2.2"/><circle cx="67" cy="30" r="2.2"/></g></svg>',
    cssRules:
      '.dv-ornament[data-ornament="braille-cell"] { top: 12px; right: 14px; width: 80px; height: 40px; }\n.dv-ornament[data-ornament="braille-cell"] svg { width: 80px; height: 40px; }',
  },
  {
    id: 'boarding-stub',
    name: 'Perforated Boarding Stub',
    placement: 'hero-badge',
    description:
      'A torn airline boarding pass stub with a punched sprocket seam, gate code and seat block.',
    svgMarkup:
      '<svg viewBox="0 0 150 56" xmlns="http://www.w3.org/2000/svg"><rect x="1" y="1" width="148" height="54" rx="3" fill="#F4EFE4" stroke="#A39A86"/><path d="M108 1 V55" stroke="#A39A86" stroke-dasharray="3 3"/><g fill="#2B2924"><rect x="10" y="10" width="34" height="4"/><rect x="10" y="18" width="60" height="2"/><rect x="10" y="24" width="50" height="2"/><rect x="10" y="38" width="26" height="8"/><rect x="118" y="12" width="20" height="4"/><rect x="118" y="22" width="14" height="2"/><rect x="118" y="34" width="20" height="10"/></g><g fill="#A39A86"><circle cx="116" cy="7" r="2"/><circle cx="116" cy="17" r="2"/><circle cx="116" cy="27" r="2"/><circle cx="116" cy="37" r="2"/><circle cx="116" cy="47" r="2"/></g></svg>',
    cssRules:
      '.dv-ornament[data-ornament="boarding-stub"] { top: 12px; right: 14px; width: 150px; height: 56px; transform: rotate(-2deg); }\n.dv-ornament[data-ornament="boarding-stub"] svg { width: 150px; height: 56px; }',
  },
  {
    id: 'broadsheet-masthead',
    name: 'Broadsheet Masthead Rule',
    placement: 'hero-top-bar',
    description:
      'A newspaper masthead rule with heavy top line, fine column ticks and double hairline base rule.',
    svgMarkup:
      '<svg viewBox="0 0 240 20" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg"><rect width="240" height="20" fill="#FAFAF7"/><path d="M8 3 H232" stroke="#111111" stroke-width="2"/><path d="M8 16 H232 M8 18 H232" stroke="#111111" stroke-width="0.8"/><g stroke="#111111" stroke-width="0.8"><path d="M60 6 V14 M90 6 V14 M120 6 V14 M150 6 V14 M180 6 V14"/></g><g fill="#111111" font-family="ui-serif, Georgia, serif" font-size="6" font-weight="700"><text x="14" y="12">THE DAILY SYSTEM</text><text x="196" y="12">VOL. 1</text></g></svg>',
    cssRules:
      '.dv-ornament[data-ornament="broadsheet-masthead"] { top: 0; left: 0; right: 0; width: 100%; height: 20px; }\n.dv-ornament[data-ornament="broadsheet-masthead"] svg { width: 100%; height: 20px; display: block; }',
  },
  {
    id: 'thermal-scale',
    name: 'Thermal Paper Scale',
    placement: 'hero-edges',
    description:
      'A FLIR-style thermal gradient scale bar with reticle ticks, reading as an infrared measurement edge.',
    svgMarkup:
      '<svg viewBox="0 0 18 120" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="dv-ornament-thermal-ironbow" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#000000"/><stop offset="0.2" stop-color="#3B0764"/><stop offset="0.4" stop-color="#BE185D"/><stop offset="0.6" stop-color="#F97316"/><stop offset="0.8" stop-color="#FACC15"/><stop offset="1" stop-color="#FFFFFF"/></linearGradient></defs><rect x="1" y="1" width="16" height="118" rx="2" fill="#1A1A1A" stroke="#525252"/><rect x="5" y="8" width="5" height="98" rx="1" fill="url(#dv-ornament-thermal-ironbow)"/><g stroke="#E5E5E5" stroke-width="0.8"><path d="M11 12 H14 M11 28 H14 M11 44 H14 M11 60 H14 M11 76 H14 M11 92 H14 M11 104 H14"/></g><path d="M3 60 H15" stroke="#EF4444" stroke-width="1"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="thermal-scale"] { top: 10px; right: 10px; width: 18px; height: 120px; }\n.dv-ornament[data-ornament="thermal-scale"] svg { width: 18px; height: 120px; }',
  },
  {
    id: 'patent-callout',
    name: 'Patent Cam Figure',
    placement: 'hero-badge',
    description:
      'A patent-plate mechanical cam: fine navy linework, a hatched detail inset, dimension arrows and numbered leader circles, all without lettering.',
    svgMarkup:
      '<svg viewBox="0 0 130 76" xmlns="http://www.w3.org/2000/svg"><g fill="none" stroke="#2B4F7A" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"><circle cx="42" cy="40" r="24"/><circle cx="42" cy="40" r="9"/><path d="M42 16 Q60 16 63 32 Q65 48 50 57"/><path d="M42 16 V4 M42 40 H66 M18 40 H6"/><path d="M58 23 L88 15"/><path d="M54 54 L84 54"/></g><g fill="none" stroke="#2B4F7A" stroke-width="1" opacity="0.8"><path d="M92 40 L114 52 M96 36 L118 48 M100 32 L122 44"/><circle cx="104" cy="52" r="16" stroke-dasharray="3 3"/></g><g fill="#2B4F7A"><circle cx="90" cy="14" r="2.4"/><circle cx="84" cy="54" r="2.4"/></g><g stroke="#2B4F7A" stroke-width="1.4"><path d="M18 70 H66"/><path d="M18 67 V73 M66 67 V73"/></g><path d="M18 70 L24 68 M18 70 L24 72 M66 70 L60 68 M66 70 L60 72" fill="none" stroke="#2B4F7A" stroke-width="1"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="patent-callout"] { top: 12px; right: 14px; width: 130px; height: 76px; }\n.dv-ornament[data-ornament="patent-callout"] svg { width: 130px; height: 76px; }',
  },
  {
    id: 'contour-legend',
    name: 'Topographic Contour Legend',
    placement: 'card-corners',
    description: 'Nested survey contour rings with elevation ticks, drawn like a map legend inset.',
    svgMarkup:
      '<svg viewBox="0 0 110 90" xmlns="http://www.w3.org/2000/svg"><g fill="none" stroke="#8B6F47" stroke-width="1.1"><path d="M6 74 Q18 30 52 22 Q86 16 104 40 Q98 76 56 82 Q20 84 6 74Z"/><path d="M19 70 Q28 40 55 33 Q82 28 91 46 Q86 70 56 74 Q28 76 19 70Z"/><path d="M33 66 Q38 48 57 42 Q76 39 80 52 Q76 66 56 68 Q38 68 33 66Z"/><path d="M45 61 Q48 50 58 47 Q70 46 71 54 Q68 61 58 62 Q48 62 45 61Z"/></g><g stroke="#8B6F47" stroke-width="0.9"><path d="M58 47 V12"/><path d="M55 12 H61"/><path d="M58 62 V86"/><path d="M55 86 H61"/></g><text x="74" y="16" fill="#8B6F47" font-family="monospace" font-size="7">1200</text></svg>',
    cssRules:
      '.dv-ornament[data-ornament="contour-legend"] { bottom: 12px; right: 12px; width: 110px; height: 90px; opacity: 0.75; }\n.dv-ornament[data-ornament="contour-legend"] svg { width: 110px; height: 90px; }',
  },
  {
    id: 'form-tie',
    name: 'Brutalist Form-Tie Corner',
    placement: 'card-corners',
    description:
      'A raw board-formed concrete corner block with twin form-tie voids and a heavy cast seam, echoing monolithic brutalist shuttering.',
    svgMarkup:
      '<svg viewBox="0 0 72 72" xmlns="http://www.w3.org/2000/svg"><defs><pattern id="dv-ornament-formtie-board" width="72" height="9" patternUnits="userSpaceOnUse"><rect width="72" height="9" fill="#B8B1A6"/><path d="M0 8 H72" stroke="#8E877D" stroke-width="1"/></pattern></defs><path d="M2 2 H70 V18 H18 V70 H2 Z" fill="url(#dv-ornament-formtie-board)" stroke="#6F6961" stroke-width="2"/><path d="M18 18 H56 M18 18 V56" stroke="#7A756D" stroke-width="2"/><g fill="#5F5A54"><circle cx="36" cy="10" r="3.2"/><circle cx="10" cy="36" r="3.2"/><rect x="33.5" y="7.5" width="5" height="5"/><rect x="7.5" y="33.5" width="5" height="5"/></g><path d="M44 28 L60 12 M52 36 L68 20" stroke="#8A847B" stroke-width="1.2"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="form-tie"] { bottom: 10px; left: 10px; width: 72px; height: 72px; opacity: 0.88; }\n.dv-ornament[data-ornament="form-tie"] svg { width: 72px; height: 72px; }',
  },
];
