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
      'An 8px diagonal caution band flush with the top inner edge of the hero. It borrows the industrial black-on-yellow hazard language of machine shops and cargo bays.',
    svgMarkup:
      '<svg viewBox="0 0 20 8" xmlns="http://www.w3.org/2000/svg"><rect width="20" height="8" fill="#111111"/><path d="M0 8 L8 0 H12 L4 8Z M10 8 L18 0 H20 L12 8Z" fill="#FACC15"/></svg>',
    cssRules: hazard,
  },
  {
    id: 'rack-screws',
    name: 'Rack Screw Corners',
    placement: 'card-corners',
    description:
      'Four 10px machined panel screws sit 8px inside each card and hero corner, signalling a bolted metal faceplate rather than a floating surface.',
    svgMarkup:
      '<svg viewBox="0 0 10 10" xmlns="http://www.w3.org/2000/svg"><circle cx="5" cy="5" r="4.2" fill="#8C877C" stroke="#3B3A36"/><path d="M2.4 5 H7.6 M5 2.4 V7.6" stroke="#3B3A36" stroke-width="1"/></svg>',
    cssRules:
      '.ds-surface { background-image: radial-gradient(circle at 5px 5px, #8C877C 0 3.4px, #3B3A36 3.6px 4.2px, transparent 4.3px), radial-gradient(circle at 5px 5px, #8C877C 0 3.4px, #3B3A36 3.6px 4.2px, transparent 4.3px), radial-gradient(circle at 5px 5px, #8C877C 0 3.4px, #3B3A36 3.6px 4.2px, transparent 4.3px), radial-gradient(circle at 5px 5px, #8C877C 0 3.4px, #3B3A36 3.6px 4.2px, transparent 4.3px); background-repeat: no-repeat; background-size: 10px 10px; background-position: 8px 8px, calc(100% - 8px) 8px, 8px calc(100% - 8px), calc(100% - 8px) calc(100% - 8px); }\n.dv-ornament[data-ornament="rack-screws"] { display: none; }',
  },
  {
    id: 'speaker-grille',
    name: 'Speaker Grille Perforation',
    placement: 'hero-top-bar',
    description:
      'A single row of punched apertures reads as the speaker grille of a Braun radio. It replaces decorative borders with a functional acoustic surface.',
    svgMarkup:
      '<svg viewBox="0 0 160 12" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg"><g fill="#2B2A26"><circle cx="8" cy="6" r="3"/><circle cx="24" cy="6" r="3"/><circle cx="40" cy="6" r="3"/><circle cx="56" cy="6" r="3"/><circle cx="72" cy="6" r="3"/><circle cx="88" cy="6" r="3"/><circle cx="104" cy="6" r="3"/><circle cx="120" cy="6" r="3"/><circle cx="136" cy="6" r="3"/><circle cx="152" cy="6" r="3"/></g></svg>',
    cssRules:
      '.dv-ornament[data-ornament="speaker-grille"] { top: 0; left: 18px; width: 160px; height: 12px; }\n.dv-ornament[data-ornament="speaker-grille"] svg { width: 160px; height: 12px; }',
  },
  {
    id: 'rotary-encoders',
    name: 'Rotary Encoder Cluster',
    placement: 'hero-badge',
    description:
      'Three machined encoder caps sit in the upper corner. Their tick marks and double-ring bezels are the OP-1 hardware signature, not a generic icon set.',
    svgMarkup:
      '<svg viewBox="0 0 96 32" xmlns="http://www.w3.org/2000/svg"><g fill="#EDEDE6" stroke="#2A2A26" stroke-width="2"><circle cx="18" cy="16" r="12"/><circle cx="48" cy="16" r="12"/><circle cx="78" cy="16" r="12"/></g><g stroke="#2A2A26" stroke-width="2"><path d="M18 6 V10 M18 22 V26 M8 16 H12 M24 16 H28"/><path d="M48 6 V10 M48 22 V26 M38 16 H42 M54 16 H58"/><path d="M78 6 V10 M78 22 V26 M68 16 H72 M84 16 H88"/></g></svg>',
    cssRules:
      '.dv-ornament[data-ornament="rotary-encoders"] { top: 14px; right: 16px; width: 96px; height: 32px; }\n.dv-ornament[data-ornament="rotary-encoders"] svg { width: 96px; height: 32px; }',
  },
  {
    id: 'dsky-annunciator',
    name: 'DSKY Annunciator Row',
    placement: 'hero-top-bar',
    description:
      'A row of segmented status lamps mirrors the Apollo Guidance Computer display. The lit cells are rectangular phosphor windows, arranged like a verb-noun annunciator strip.',
    svgMarkup:
      '<svg viewBox="0 0 168 20" xmlns="http://www.w3.org/2000/svg"><rect x="1" y="4" width="160" height="12" rx="1" fill="#1B2418" stroke="#5C7A52"/><g fill="#B7FF8A"><rect x="5" y="7" width="10" height="6"/><rect x="21" y="7" width="10" height="6"/><rect x="37" y="7" width="10" height="6"/><rect x="53" y="7" width="10" height="6"/></g><g fill="#35502C"><rect x="69" y="7" width="10" height="6"/><rect x="85" y="7" width="10" height="6"/><rect x="101" y="7" width="10" height="6"/><rect x="117" y="7" width="10" height="6"/><rect x="133" y="7" width="10" height="6"/></g><circle cx="158" cy="10" r="4" fill="#F2A900"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="dsky-annunciator"] { top: 12px; left: 50%; width: 168px; margin-left: -84px; height: 20px; }\n.dv-ornament[data-ornament="dsky-annunciator"] svg { width: 168px; height: 20px; }',
  },
  {
    id: 'sport-stripe',
    name: 'MEGA BASS Diagonal Stripe',
    placement: 'hero-top-bar',
    description:
      'The Sony Sports diagonal decal: a full-width yellow, charcoal and orange racing band slicing across the top edge of the shell.',
    svgMarkup:
      '<svg viewBox="0 0 240 16" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg"><rect width="240" height="16" fill="#FFD200"/><path d="M0 16 L24 0 H72 L48 16Z M96 16 L120 0 H168 L144 16Z" fill="#26282A"/><path d="M24 16 L48 0 H60 L36 16Z" fill="#E8502A"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="sport-stripe"] { top: 0; left: 0; right: 0; width: 100%; height: 16px; background: repeating-linear-gradient(-45deg, #26282A 0 28px, #E8502A 28px 36px, #FFD200 36px 76px); border-bottom: 2px solid #26282A; }\n.dv-ornament[data-ornament="sport-stripe"] svg { display: none; }',
  },
  {
    id: 'nixie-mesh',
    name: 'Nixie Anode Mesh',
    placement: 'hero-edges',
    description:
      'A fine wire mesh hugs the stage edges, echoing the nickel anode grid inside a Nixie tube. The faint amber glow at the centre is the residual gas discharge.',
    svgMarkup:
      '<svg viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><defs><pattern id="nixie-mesh-p" width="8" height="8" patternUnits="userSpaceOnUse"><path d="M0 0 H8 M0 8 H8 M0 0 V8 M8 0 V8" stroke="#B45309" stroke-width="0.6"/></pattern></defs><rect width="40" height="40" fill="url(#nixie-mesh-p)"/><circle cx="20" cy="20" r="10" fill="#F59E0B" opacity="0.18"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="nixie-mesh"] { right: 14px; bottom: 14px; width: 120px; height: 120px; border: 1px solid rgba(180,83,9,0.28); }\n.dv-ornament[data-ornament="nixie-mesh"] svg { width: 120px; height: 120px; opacity: 0.35; }',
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
      'A pressed-metal arcade badge with two coin slots and a red credit lamp. The geometry is a cabinet bezel reduced to a single plastic token.',
    svgMarkup:
      '<svg viewBox="0 0 84 30" xmlns="http://www.w3.org/2000/svg"><rect x="1" y="1" width="82" height="28" rx="6" fill="#15121C" stroke="#E8C547" stroke-width="2"/><rect x="10" y="8" width="30" height="14" rx="2" fill="#2B2438"/><path d="M17 10 V20 M33 10 V20" stroke="#E8C547" stroke-width="2"/><circle cx="64" cy="15" r="6" fill="#FF3B4E"/><circle cx="64" cy="15" r="2.5" fill="#FFF3C4"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="coin-op-badge"] { top: 12px; right: 14px; width: 84px; height: 30px; }\n.dv-ornament[data-ornament="coin-op-badge"] svg { width: 84px; height: 30px; }',
  },
  {
    id: 'trackpoint-tri',
    name: 'TrackPoint Tri-Point',
    placement: 'card-corners',
    description:
      'Three red rubber nubs form the ThinkPad TrackPoint cap. The triangle is a functional pointing device, rendered as corner furniture.',
    svgMarkup:
      '<svg viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><circle cx="20" cy="20" r="11" fill="#8C1C13"/><circle cx="20" cy="20" r="8" fill="#C22A1E"/><circle cx="20" cy="20" r="3" fill="#E8503F"/><g stroke="#F5D6D0" stroke-width="1.4"><path d="M20 11 V15"/><path d="M20 25 V29"/><path d="M11 20 H15"/><path d="M25 20 H29"/></g></svg>',
    cssRules:
      '.dv-ornament[data-ornament="trackpoint-tri"] { left: 18px; bottom: 18px; width: 40px; height: 40px; }\n.dv-ornament[data-ornament="trackpoint-tri"] svg { width: 40px; height: 40px; }',
  },
  {
    id: 'vu-meter',
    name: 'Stereo VU Meter',
    placement: 'card-header',
    description:
      'Two segmented VU ladders with a needle arc, borrowed from a Pioneer DJ mixer. Green cells give way to amber and red at the top of the scale.',
    svgMarkup:
      '<svg viewBox="0 0 180 22" xmlns="http://www.w3.org/2000/svg"><rect x="1" y="1" width="178" height="20" rx="2" fill="#0B0C0D" stroke="#3A3D40"/><g fill="#3DDC84"><rect x="8" y="6" width="6" height="10"/><rect x="17" y="6" width="6" height="10"/><rect x="26" y="6" width="6" height="10"/><rect x="35" y="6" width="6" height="10"/><rect x="44" y="6" width="6" height="10"/></g><g fill="#F2C14E"><rect x="53" y="6" width="6" height="10"/><rect x="62" y="6" width="6" height="10"/></g><g fill="#FF4D4D"><rect x="71" y="6" width="6" height="10"/></g><g fill="#2A2D30"><rect x="80" y="6" width="6" height="10"/><rect x="89" y="6" width="6" height="10"/><rect x="98" y="6" width="6" height="10"/></g><g fill="#3DDC84"><rect x="110" y="6" width="6" height="10"/><rect x="119" y="6" width="6" height="10"/><rect x="128" y="6" width="6" height="10"/></g><g fill="#F2C14E"><rect x="137" y="6" width="6" height="10"/><rect x="146" y="6" width="6" height="10"/></g><g fill="#FF4D4D"><rect x="155" y="6" width="6" height="10"/></g></svg>',
    cssRules:
      '.dv-ornament[data-ornament="vu-meter"] { top: 10px; right: 12px; width: 180px; height: 22px; }\n.dv-ornament[data-ornament="vu-meter"] svg { width: 180px; height: 22px; }',
  },
  {
    id: 'ppi-sweep',
    name: 'Sonar PPI Scope',
    placement: 'hero-badge',
    description:
      'A circular Plan Position Indicator scope with concentric range rings, bearing crosshairs, and a phosphor sweep sector.',
    svgMarkup:
      '<svg viewBox="0 0 72 72" xmlns="http://www.w3.org/2000/svg"><circle cx="36" cy="36" r="33" fill="#061412" stroke="#1E5F54" stroke-width="2"/><g fill="none" stroke="#194B42" stroke-width="1"><circle cx="36" cy="36" r="24"/><circle cx="36" cy="36" r="14"/><path d="M36 4 V68 M4 36 H68"/></g><path d="M36 36 L60 16 A32 32 0 0 1 67 36 Z" fill="#2EE6A6" opacity="0.22"/><path d="M36 36 L60 16" stroke="#4DFFBF" stroke-width="2"/><circle cx="52" cy="24" r="2.2" fill="#4DFFBF"/><circle cx="36" cy="36" r="2" fill="#4DFFBF"/></svg>',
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
      'Hinged departure-board character tiles bisected by a crisp horizontal mechanical split bar.',
    svgMarkup:
      '<svg viewBox="0 0 120 26" xmlns="http://www.w3.org/2000/svg"><g fill="#18181A" stroke="#38383D"><rect x="2" y="2" width="24" height="22" rx="2"/><rect x="30" y="2" width="24" height="22" rx="2"/><rect x="58" y="2" width="24" height="22" rx="2"/><rect x="86" y="2" width="24" height="22" rx="2"/></g><path d="M2 13 H110" stroke="#09090B" stroke-width="2"/><g fill="#F4EFE4"><rect x="8" y="6" width="12" height="5"/><rect x="36" y="6" width="12" height="5"/><rect x="64" y="6" width="12" height="5"/><rect x="92" y="6" width="12" height="5"/></g></svg>',
    cssRules:
      '.dv-ornament[data-ornament="splitflap-header"] { top: 12px; right: 14px; width: 120px; height: 26px; }\n.dv-ornament[data-ornament="splitflap-header"] svg { width: 120px; height: 26px; }',
  },
  {
    id: 'oscilloscope-graticule',
    name: 'Tektronix CRT Graticule',
    placement: 'hero-badge',
    description:
      'Calibrated division grid with center subdivision ticks and a glowing P31 phosphor sine trace.',
    svgMarkup:
      '<svg viewBox="0 0 100 60" xmlns="http://www.w3.org/2000/svg"><rect x="1" y="1" width="98" height="58" rx="4" fill="#071912" stroke="#1E4D3B" stroke-width="2"/><path d="M50 2 V58 M2 30 H98 M25 2 V58 M75 2 V58" stroke="#12392B" stroke-width="1"/><path d="M4 30 Q18 6 32 30 T60 30 T88 30 L96 20" fill="none" stroke="#39FF88" stroke-width="2.2"/></svg>',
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
      'Anodized aluminum millimeter scale etched along the top bezel with major and minor caliper graduations.',
    svgMarkup:
      '<svg viewBox="0 0 240 14" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg"><rect width="240" height="14" fill="#23272D"/><path d="M0 13 H240 M20 2 V13 M40 6 V13 M60 2 V13 M80 6 V13 M100 2 V13 M120 6 V13 M140 2 V13 M160 6 V13 M180 2 V13 M200 6 V13 M220 2 V13" stroke="#9AA4B2" stroke-width="1.2"/><rect x="100" y="0" width="4" height="14" fill="#F97316"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="cnc-caliper-rule"] { top: 0; left: 0; right: 0; width: 100%; height: 14px; }\n.dv-ornament[data-ornament="cnc-caliper-rule"] svg { width: 100%; height: 14px; }',
  },
];
