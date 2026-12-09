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
      '<svg viewBox="0 0 240 8" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg"><defs><pattern id="dv-ornament-hazard" width="16" height="8" patternUnits="userSpaceOnUse"><rect width="16" height="8" fill="#111111"/><path d="M0 8 L8 0 H14 L6 8 Z M14 8 L16 6 V8 Z M0 0 H2 L0 2 Z" fill="#FACC15"/></pattern></defs><rect width="240" height="8" fill="url(#dv-ornament-hazard)"/></svg>',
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
      '<svg viewBox="0 0 240 16" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg"><rect width="240" height="16" fill="#FFD200"/><path d="M0 16 L24 0 H72 L48 16Z M96 16 L120 0 H168 L144 16Z" fill="#26282A"/><path d="M24 16 L48 0 H60 L36 16Z M120 16 L144 0 H156 L132 16Z" fill="#E8502A"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="sport-stripe"] { top: 0; left: 0; right: 0; width: 100%; height: 16px; background: repeating-linear-gradient(-45deg, #26282A 0 28px, #E8502A 28px 36px, #FFD200 36px 76px); border-bottom: 2px solid #26282A; }\n.dv-ornament[data-ornament="sport-stripe"] svg { width: 100%; height: 16px; }',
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
      '<svg viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><circle cx="20" cy="20" r="14" fill="#1F2937" stroke="#4B5563" stroke-width="1.5"/><circle cx="20" cy="20" r="9.5" fill="#B91C1C"/><g fill="#FCA5A5"><circle cx="17" cy="17" r="1"/><circle cx="20" cy="17" r="1"/><circle cx="23" cy="17" r="1"/><circle cx="17" cy="20" r="1"/><circle cx="20" cy="20" r="1"/><circle cx="23" cy="20" r="1"/><circle cx="17" cy="23" r="1"/><circle cx="20" cy="23" r="1"/><circle cx="23" cy="23" r="1"/></g></svg>',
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
      'Hinged departure-board character tiles bisected by a crisp horizontal mechanical split bar.',
    svgMarkup:
      '<svg viewBox="0 0 120 26" xmlns="http://www.w3.org/2000/svg"><g fill="#18181A" stroke="#38383D"><rect x="2" y="2" width="24" height="22" rx="2"/><rect x="30" y="2" width="24" height="22" rx="2"/><rect x="58" y="2" width="24" height="22" rx="2"/><rect x="86" y="2" width="24" height="22" rx="2"/></g><path d="M2 13 H110" stroke="#09090B" stroke-width="2"/><g fill="#F4EFE4"><rect x="8" y="6" width="12" height="5"/><rect x="36" y="6" width="12" height="5"/><rect x="64" y="6" width="12" height="5"/><rect x="92" y="6" width="12" height="5"/></g></svg>',
    cssRules:
      '.dv-ornament[data-ornament="splitflap-header"] { top: 12px; right: 14px; width: 120px; height: 26px; }\n.dv-ornament[data-ornament="splitflap-header"] svg { width: 120px; height: 26px; }',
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
      'Anodized aluminum millimeter scale etched along the top bezel with major and minor caliper graduations.',
    svgMarkup:
      '<svg viewBox="0 0 240 14" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg"><rect width="240" height="14" fill="#23272D"/><path d="M0 13 H240 M20 2 V13 M40 6 V13 M60 2 V13 M80 6 V13 M100 2 V13 M120 6 V13 M140 2 V13 M160 6 V13 M180 2 V13 M200 6 V13 M220 2 V13" stroke="#9AA4B2" stroke-width="1.2"/><rect x="100" y="0" width="4" height="14" fill="#F97316"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="cnc-caliper-rule"] { top: 0; left: 0; right: 0; width: 100%; height: 14px; }\n.dv-ornament[data-ornament="cnc-caliper-rule"] svg { width: 100%; height: 14px; }',
  },
  {
    id: 'dazzle-chevron',
    name: 'Dazzle Chevron Band',
    placement: 'hero-top-bar',
    description:
      'A high-contrast ship-dazzle chevron band borrowed from WWI anti-range-finding camouflage.',
    svgMarkup:
      '<svg viewBox="0 0 120 12" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg"><rect width="120" height="12" fill="#111111"/><path d="M0 12 L12 0 H24 L12 12Z M24 12 L36 0 H48 L36 12Z M48 0 L60 12 H72 L60 0Z M72 0 L84 12 H96 L84 0Z M96 12 L108 0 H120 L108 12Z" fill="#F5F1E6"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="dazzle-chevron"] { top: 0; left: 0; right: 0; width: 100%; height: 12px; }\n.dv-ornament[data-ornament="dazzle-chevron"] svg { width: 100%; height: 12px; }',
  },
  {
    id: 'morse-tape',
    name: 'Morse Paper Tape',
    placement: 'hero-top-bar',
    description:
      'A punched telegraph tape reading in dots and dashes, with a faint sprocket track along its lower edge.',
    svgMarkup:
      '<svg viewBox="0 0 200 16" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg"><rect width="200" height="16" fill="#E8DFC8"/><g fill="#2A241C"><circle cx="10" cy="7" r="2"/><circle cx="18" cy="7" r="2"/><circle cx="26" cy="7" r="2"/><rect x="34" y="5" width="10" height="4"/><rect x="50" y="5" width="10" height="4"/><circle cx="66" cy="7" r="2"/><rect x="74" y="5" width="10" height="4"/><circle cx="90" cy="7" r="2"/><circle cx="98" cy="7" r="2"/><rect x="106" y="5" width="10" height="4"/><circle cx="122" cy="7" r="2"/><rect x="130" y="5" width="10" height="4"/><rect x="146" y="5" width="10" height="4"/><circle cx="162" cy="7" r="2"/><circle cx="170" cy="7" r="2"/><rect x="178" y="5" width="10" height="4"/></g><g fill="#B9AC90"><circle cx="6" cy="13" r="1"/><circle cx="20" cy="13" r="1"/><circle cx="34" cy="13" r="1"/><circle cx="48" cy="13" r="1"/><circle cx="62" cy="13" r="1"/><circle cx="76" cy="13" r="1"/><circle cx="90" cy="13" r="1"/><circle cx="104" cy="13" r="1"/><circle cx="118" cy="13" r="1"/><circle cx="132" cy="13" r="1"/><circle cx="146" cy="13" r="1"/><circle cx="160" cy="13" r="1"/><circle cx="174" cy="13" r="1"/><circle cx="188" cy="13" r="1"/></g></svg>',
    cssRules:
      '.dv-ornament[data-ornament="morse-tape"] { top: 0; left: 0; right: 0; width: 100%; height: 16px; opacity: 0.85; }\n.dv-ornament[data-ornament="morse-tape"] svg { width: 100%; height: 16px; }',
  },
  {
    id: 'ecg-waveform',
    name: 'ECG Trace Waveform',
    placement: 'card-header',
    description:
      'A calibrated electrocardiogram trace with a sharp R-wave spike and 1mm grid, stamped in monitor green.',
    svgMarkup:
      '<svg viewBox="0 0 200 40" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg"><rect width="200" height="40" fill="#07130F"/><g stroke="#123A2E" stroke-width="0.5"><path d="M0 10 H200 M0 20 H200 M0 30 H200 M25 0 V40 M50 0 V40 M75 0 V40 M100 0 V40 M125 0 V40 M150 0 V40 M175 0 V40"/></g><path d="M0 24 H40 L46 20 L52 24 H72 L78 30 L84 6 L90 34 L96 24 H126 L132 20 L138 24 H200" fill="none" stroke="#3DFFA8" stroke-width="1.6"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="ecg-waveform"] { top: 10px; right: 14px; width: 200px; height: 40px; }\n.dv-ornament[data-ornament="ecg-waveform"] svg { width: 200px; height: 40px; }',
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
      'A stacked newspaper nameplate rule combining a heavy hairline, small-caps column marks and a double base rule.',
    svgMarkup:
      '<svg viewBox="0 0 240 22" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg"><rect width="240" height="22" fill="#F7F3E8"/><rect y="2" width="240" height="2" fill="#1A1916"/><g fill="#1A1916"><rect x="8" y="8" width="30" height="6"/><rect x="46" y="8" width="18" height="6"/><rect x="72" y="8" width="24" height="6"/><rect x="104" y="8" width="14" height="6"/><rect x="126" y="8" width="30" height="6"/><rect x="164" y="8" width="20" height="6"/><rect x="192" y="8" width="40" height="6"/></g><rect y="17" width="240" height="1" fill="#1A1916"/><rect y="20" width="240" height="1" fill="#1A1916"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="broadsheet-masthead"] { top: 0; left: 0; right: 0; width: 100%; height: 22px; }\n.dv-ornament[data-ornament="broadsheet-masthead"] svg { width: 100%; height: 22px; }',
  },
  {
    id: 'thermal-scale',
    name: 'Thermal Paper Scale',
    placement: 'hero-edges',
    description:
      'A vertical heat-sensitive paper gauge with graduated ticks and a fading thermal print head line.',
    svgMarkup:
      '<svg viewBox="0 0 18 160" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg"><rect width="18" height="160" fill="#F1ECE0" stroke="#B9B1A0" stroke-width="0.8"/><path d="M4 0 V160" stroke="#3B3A36" stroke-width="1"/><g stroke="#3B3A36" stroke-width="1"><path d="M4 12 H14 M4 32 H10 M4 52 H14 M4 72 H10 M4 92 H14 M4 112 H10 M4 132 H14 M4 152 H10"/></g><path d="M0 78 H18" stroke="#E11D48" stroke-width="1.5"/><rect x="13" y="0" width="5" height="160" fill="#C9C2B2" opacity="0.45"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="thermal-scale"] { top: 40px; right: 0; width: 18px; height: 160px; opacity: 0.8; }\n.dv-ornament[data-ornament="thermal-scale"] svg { width: 18px; height: 160px; }',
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
    name: 'Railroad Form Tie',
    placement: 'card-corners',
    description:
      'A chain-dot railroad form tie and hairline rule, the registration spine of a carbon-copy docket.',
    svgMarkup:
      '<svg viewBox="0 0 120 24" xmlns="http://www.w3.org/2000/svg"><path d="M2 12 H118" stroke="#3B3A36" stroke-width="0.8"/><g fill="#3B3A36"><circle cx="14" cy="12" r="1.5"/><circle cx="26" cy="12" r="1.5"/><circle cx="38" cy="12" r="1.5"/><circle cx="50" cy="12" r="1.5"/><circle cx="62" cy="12" r="1.5"/><circle cx="74" cy="12" r="1.5"/><circle cx="86" cy="12" r="1.5"/><circle cx="98" cy="12" r="1.5"/><circle cx="110" cy="12" r="1.5"/></g><g fill="none" stroke="#3B3A36" stroke-width="0.8"><rect x="2" y="3" width="24" height="6"/><rect x="94" y="15" width="24" height="6"/></g></svg>',
    cssRules:
      '.dv-ornament[data-ornament="form-tie"] { bottom: 10px; left: 12px; right: 12px; width: calc(100% - 24px); height: 24px; opacity: 0.7; }\n.dv-ornament[data-ornament="form-tie"] svg { width: 100%; height: 24px; }',
  },
];
