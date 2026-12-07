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
];
