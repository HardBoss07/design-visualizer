import type { PresetOrnament } from '@/types/theme';

export const CIVIC_ORNAMENTS: readonly PresetOrnament[] = [
  {
    id: 'govuk-crown-bar',
    name: 'GOV.UK Crown Identity Rule',
    placement: 'hero-top-bar',
    description:
      'Crisp 6px GDS royal-blue top identity bar marking official UK civic service pages.',
    svgMarkup:
      '<svg viewBox="0 0 240 6" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg"><rect width="240" height="6" fill="#1D70B8"/><rect width="54" height="6" fill="#0B0C0C"/><path d="M18 5 L16 2 L20 3.5 L23 1.2 L26 3.5 L30 2 L28 5 Z" fill="#FFFFFF"/><circle cx="38" cy="3" r="1.4" fill="#FFFFFF"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="govuk-crown-bar"] { top: 0; left: 0; right: 0; width: 100%; height: 6px; }\n.dv-ornament[data-ornament="govuk-crown-bar"] svg { width: 100%; height: 6px; }',
  },
  {
    id: 'nasa-worm-rule',
    name: 'NASA Graphics Standards Rule',
    placement: 'hero-top-bar',
    description:
      '1975 Danne & Blackburn vermilion unity stripe and crisp spaceflight mission index mark.',
    svgMarkup:
      '<svg viewBox="0 0 240 6" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg"><rect width="240" height="6" fill="#E4002B"/><rect x="184" width="56" height="6" fill="#0B3D91"/><path d="M192 5 L197 1 L202 5 M207 5 L212 1 L217 5" fill="none" stroke="#FFFFFF" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="nasa-worm-rule"] { top: 0; left: 0; right: 0; width: 100%; height: 6px; }\n.dv-ornament[data-ornament="nasa-worm-rule"] svg { width: 100%; height: 6px; }',
  },
  {
    id: 'nyc-bullet-cluster',
    name: 'NYC Subway Route Bullets',
    placement: 'hero-badge',
    description:
      'Three circular MTA transit route bullets in trunk-line crimson, cobalt, and amber.',
    svgMarkup:
      '<svg viewBox="0 0 88 28" xmlns="http://www.w3.org/2000/svg"><circle cx="14" cy="14" r="11" fill="#EE352E"/><circle cx="44" cy="14" r="11" fill="#0039A6"/><circle cx="74" cy="14" r="11" fill="#FCCC0A"/><g font-family="ui-sans-serif, Helvetica, Arial, sans-serif" font-size="13" font-weight="700" text-anchor="middle"><text x="14" y="18.5" fill="#FFFFFF">1</text><text x="44" y="18.5" fill="#FFFFFF">A</text><text x="74" y="18.5" fill="#111111">N</text></g></svg>',
    cssRules:
      '.dv-ornament[data-ornament="nyc-bullet-cluster"] { top: 12px; right: 14px; width: 88px; height: 28px; }\n.dv-ornament[data-ornament="nyc-bullet-cluster"] svg { width: 88px; height: 28px; }',
  },
  {
    id: 'bbc-blocks-bar',
    name: 'BBC Three-Block Emblem',
    placement: 'hero-badge',
    description: 'Classic architectural triad of crisp letterpress squares representing BBC GEL.',
    svgMarkup:
      '<svg viewBox="0 0 84 26" xmlns="http://www.w3.org/2000/svg"><g fill="#111111"><rect x="2" y="2" width="22" height="22"/><rect x="30" y="2" width="22" height="22"/><rect x="58" y="2" width="22" height="22"/></g><g fill="#FFFFFF"><rect x="8" y="8" width="10" height="10"/><rect x="36" y="8" width="10" height="10"/><rect x="64" y="8" width="10" height="10"/></g></svg>',
    cssRules:
      '.dv-ornament[data-ornament="bbc-blocks-bar"] { top: 12px; right: 14px; width: 84px; height: 26px; }\n.dv-ornament[data-ornament="bbc-blocks-bar"] svg { width: 84px; height: 26px; }',
  },
  {
    id: 'ibm-eight-bar',
    name: 'IBM 8-Bar Geometric Stripe',
    placement: 'hero-badge',
    description: 'Paul Rand eight-bar horizontal stripe motif in IBM Ultramarine.',
    svgMarkup:
      '<svg viewBox="0 0 80 34" xmlns="http://www.w3.org/2000/svg"><g fill="#0F62FE"><rect x="4" y="2" width="72" height="2.5"/><rect x="4" y="6" width="72" height="2.5"/><rect x="4" y="10" width="72" height="2.5"/><rect x="4" y="14" width="72" height="2.5"/><rect x="4" y="18" width="72" height="2.5"/><rect x="4" y="22" width="72" height="2.5"/><rect x="4" y="26" width="72" height="2.5"/><rect x="4" y="30" width="72" height="2.5"/></g></svg>',
    cssRules:
      '.dv-ornament[data-ornament="ibm-eight-bar"] { top: 12px; right: 14px; width: 80px; height: 34px; opacity: 0.9; }\n.dv-ornament[data-ornament="ibm-eight-bar"] svg { width: 80px; height: 34px; }',
  },
  {
    id: 'swiss-cross-rule',
    name: 'Swiss Confederation Escutcheon',
    placement: 'hero-badge',
    description: 'Orthogonal vermilion federal square bearing a crisp centered white Swiss cross.',
    svgMarkup:
      '<svg viewBox="0 0 36 36" xmlns="http://www.w3.org/2000/svg"><rect x="2" y="2" width="32" height="32" fill="#D52B1E"/><rect x="14" y="8" width="8" height="20" fill="#FFFFFF"/><rect x="8" y="14" width="20" height="8" fill="#FFFFFF"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="swiss-cross-rule"] { top: 12px; right: 14px; width: 36px; height: 36px; }\n.dv-ornament[data-ornament="swiss-cross-rule"] svg { width: 36px; height: 36px; }',
  },
  {
    id: 'spectrum-swatch',
    name: 'Spectrum Gradient Ramp',
    placement: 'hero-badge',
    description:
      'A Spectrum color-ramp control: four brand role hues blended across a track, with a draggable white knob and endpoint chips.',
    svgMarkup:
      '<svg viewBox="0 0 128 28" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="spectrum-ramp-v2" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#1473E6"/><stop offset="0.34" stop-color="#D7373F"/><stop offset="0.67" stop-color="#E68619"/><stop offset="1" stop-color="#2D9D78"/></linearGradient></defs><rect x="4" y="9" width="120" height="10" rx="5" fill="url(#spectrum-ramp-v2)"/><rect x="4" y="9" width="120" height="10" rx="5" fill="none" stroke="#B3B3B3"/><circle cx="90" cy="14" r="7" fill="#FFFFFF" stroke="#1473E6" stroke-width="2"/><circle cx="90" cy="14" r="2.5" fill="#1473E6"/><rect x="2" y="2" width="8" height="8" fill="#1473E6"/><rect x="12" y="2" width="8" height="8" fill="#D7373F"/><rect x="108" y="18" width="8" height="8" fill="#E68619"/><rect x="118" y="18" width="8" height="8" fill="#2D9D78"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="spectrum-swatch"] { top: 12px; right: 14px; width: 128px; height: 28px; }\n.dv-ornament[data-ornament="spectrum-swatch"] svg { width: 128px; height: 28px; }',
  },
  {
    id: 'dls-editorial-rule',
    name: 'Airbnb DLS Editorial Rule',
    placement: 'hero-badge',
    description:
      'A warm-coral editorial rating pill and hairline divider: the DLS hospitality voice expressed as type and rule instead of a logo mark.',
    svgMarkup:
      '<svg viewBox="0 0 64 8" xmlns="http://www.w3.org/2000/svg"><rect x="0" y="2" width="28" height="4" rx="2" fill="#FF5A5F"/><rect x="34" y="2" width="14" height="4" rx="2" fill="#00A699"/><rect x="54" y="2" width="8" height="4" rx="2" fill="#FC642D"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="dls-editorial-rule"] { top: 12px; right: 14px; width: 64px; height: 8px; }\n.dv-ornament[data-ornament="dls-editorial-rule"] svg { width: 64px; height: 8px; }',
  },
  {
    id: 'ant-rhombus',
    name: 'Ant Design Monogram',
    placement: 'hero-badge',
    description:
      'The Ant Design circular badge with a faceted A monogram, set in the system-daybreak blue.',
    svgMarkup:
      '<svg viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><circle cx="20" cy="20" r="17" fill="none" stroke="#1677FF" stroke-width="3"/><path d="M20 8 L29 30 H24.5 L20 18.5 L15.5 30 H11 Z" fill="#1677FF"/><path d="M20 18.5 L23 26 H17 Z" fill="#FFFFFF" opacity="0.85"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="ant-rhombus"] { top: 12px; right: 14px; width: 40px; height: 40px; }\n.dv-ornament[data-ornament="ant-rhombus"] svg { width: 40px; height: 40px; }',
  },
  {
    id: 'atlassian-lozenge',
    name: 'Atlassian Twin Lozenge',
    placement: 'hero-badge',
    description:
      'Two interlocking Atlassian lozenges in system blues, the shared lockup behind Jira and Confluence.',
    svgMarkup:
      '<svg viewBox="0 0 96 34" xmlns="http://www.w3.org/2000/svg"><path d="M4 30 L26 4 H44 L22 30Z" fill="#2684FF"/><path d="M30 30 L48 4 H66 L48 30Z" fill="#0052CC"/><path d="M58 30 L76 4 H90 L72 30Z" fill="#2684FF"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="atlassian-lozenge"] { top: 12px; right: 14px; width: 96px; height: 34px; }\n.dv-ornament[data-ornament="atlassian-lozenge"] svg { width: 96px; height: 34px; }',
  },
  {
    id: 'github-diff-mark',
    name: 'Primer Diff Gutter',
    placement: 'card-header',
    description:
      'A two-line Primer diff gutter: an addition in green and a deletion in red with matching line numbers.',
    svgMarkup:
      '<svg viewBox="0 0 120 34" xmlns="http://www.w3.org/2000/svg"><rect x="1" y="1" width="118" height="32" fill="#FFFFFF" stroke="#D0D7DE"/><rect x="1" y="1" width="26" height="32" fill="#DAFBE1"/><rect x="1" y="17" width="26" height="16" fill="#FFEBE9"/><path d="M8 9 H19 M13.5 4 V14" stroke="#1A7F37" stroke-width="2"/><path d="M8 25 H19" stroke="#CF222E" stroke-width="2"/><rect x="34" y="8" width="70" height="2" fill="#57606A"/><rect x="34" y="24" width="54" height="2" fill="#57606A"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="github-diff-mark"] { top: 12px; right: 14px; width: 120px; height: 34px; }\n.dv-ornament[data-ornament="github-diff-mark"] svg { width: 120px; height: 34px; }',
  },
  {
    id: 'predix-gauge',
    name: 'Predix Industrial Gauge',
    placement: 'hero-badge',
    description:
      'A GE Predix circular asset gauge with arc ticks, a warning zone and a needle at nominal load.',
    svgMarkup:
      '<svg viewBox="0 0 84 84" xmlns="http://www.w3.org/2000/svg"><circle cx="42" cy="42" r="37" fill="#1F2D3D" stroke="#5B6B7C" stroke-width="2"/><path d="M16 56 A30 30 0 1 1 68 56" fill="none" stroke="#A7B3C0" stroke-width="3"/><path d="M60 22 A30 30 0 0 1 68 56" fill="none" stroke="#F59E0B" stroke-width="3"/><path d="M42 42 L58 26" stroke="#38BDF8" stroke-width="3" stroke-linecap="round"/><circle cx="42" cy="42" r="4" fill="#E5E7EB"/><g stroke="#A7B3C0" stroke-width="1"><path d="M42 8 V14 M76 42 H70 M42 76 V70 M8 42 H14"/></g></svg>',
    cssRules:
      '.dv-ornament[data-ornament="predix-gauge"] { top: 12px; right: 14px; width: 84px; height: 84px; }\n.dv-ornament[data-ornament="predix-gauge"] svg { width: 84px; height: 84px; }',
  },
  {
    id: 'swiss-flight-grid',
    name: 'Swiss Flight Grid',
    placement: 'hero-badge',
    description:
      'An Otl Aicher-inspired modular departure-board rule: 1px navy grid ticks, a tabular gate index and one yellow marker square. Functionalism without the crane emblem.',
    svgMarkup:
      '<svg viewBox="0 0 128 48" xmlns="http://www.w3.org/2000/svg"><rect x="0.5" y="0.5" width="127" height="47" fill="none" stroke="#05164D" stroke-width="1"/><g stroke="#05164D" stroke-width="1" opacity="0.35"><path d="M0 8 H128 M0 24 H128 M0 40 H128"/><path d="M8 0 V48 M24 0 V48 M40 0 V48 M56 0 V48 M72 0 V48 M88 0 V48 M104 0 V48 M120 0 V48"/></g><rect x="8" y="8" width="12" height="12" fill="#FFAD00"/><text x="28" y="35" font-family="ui-monospace, monospace" font-size="22" font-weight="700" fill="#05164D">04</text><path d="M68 12 V36" stroke="#05164D" stroke-width="1"/><text x="78" y="20" font-family="ui-monospace, monospace" font-size="7.5" letter-spacing="1.4" fill="#05164D">GATE</text><text x="78" y="35" font-family="ui-monospace, monospace" font-size="15" font-weight="700" fill="#05164D">A12</text></svg>',
    cssRules:
      '.dv-ornament[data-ornament="swiss-flight-grid"] { top: 12px; right: 14px; width: 128px; height: 48px; }\n.dv-ornament[data-ornament="swiss-flight-grid"] svg { width: 128px; height: 48px; }',
  },
  {
    id: 'olivetti-pintori',
    name: 'Olivetti Pintori Mark',
    placement: 'hero-badge',
    description:
      'A Pintori-era Olivetti letterpress roundel: cream field, red geometric O and a fine typographic rule.',
    svgMarkup:
      '<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><circle cx="32" cy="32" r="28" fill="#F4EFE2" stroke="#C8102E" stroke-width="2"/><circle cx="32" cy="30" r="15" fill="none" stroke="#C8102E" stroke-width="6"/><path d="M18 50 H46" stroke="#C8102E" stroke-width="3"/><path d="M22 55 H42" stroke="#C8102E" stroke-width="1.5"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="olivetti-pintori"] { top: 12px; right: 14px; width: 64px; height: 64px; }\n.dv-ornament[data-ornament="olivetti-pintori"] svg { width: 64px; height: 64px; }',
  },
  {
    id: 'palantir-graph',
    name: 'Palantir Node Graph',
    placement: 'card-corners',
    description:
      'A monochrome ontology graph of linked nodes and a highlighted central entity, drawn as blueprint linework.',
    svgMarkup:
      '<svg viewBox="0 0 120 80" xmlns="http://www.w3.org/2000/svg"><g stroke="#4B5563" stroke-width="1"><path d="M20 20 L52 36 M52 36 L88 16 M52 36 L34 62 M52 36 L82 58 M82 58 L104 44 M34 62 L20 20"/></g><g fill="#111827"><circle cx="20" cy="20" r="5"/><circle cx="88" cy="16" r="4"/><circle cx="34" cy="62" r="4"/><circle cx="82" cy="58" r="4"/><circle cx="104" cy="44" r="3"/></g><circle cx="52" cy="36" r="8" fill="none" stroke="#38BDF8" stroke-width="2"/><circle cx="52" cy="36" r="3" fill="#38BDF8"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="palantir-graph"] { bottom: 10px; right: 12px; width: 120px; height: 80px; opacity: 0.8; }\n.dv-ornament[data-ornament="palantir-graph"] svg { width: 120px; height: 80px; }',
  },
  {
    id: 'slds-record-header',
    name: 'SLDS Record Highlight',
    placement: 'hero-badge',
    description:
      'A Lightning record highlights panel: blue object tile with a bolt, title and subtitle bars, a status dot and a drill-in chevron.',
    svgMarkup:
      '<svg viewBox="0 0 150 40" xmlns="http://www.w3.org/2000/svg"><rect x="1" y="1" width="148" height="38" rx="6" fill="#FFFFFF" stroke="#C9C9C9"/><rect x="8" y="8" width="24" height="24" rx="5" fill="#0176D3"/><path d="M20 11 L14 21 H19 L18 29 L26 18 H21 Z" fill="#FFFFFF"/><rect x="42" y="11" width="64" height="5" rx="2.5" fill="#181818"/><rect x="42" y="22" width="44" height="4" rx="2" fill="#6E6E6E"/><circle cx="118" cy="14" r="3" fill="#1B96FF"/><path d="M132 14 L140 20 L132 26" fill="none" stroke="#0176D3" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="slds-record-header"] { top: 12px; right: 14px; width: 150px; height: 40px; }\n.dv-ornament[data-ornament="slds-record-header"] svg { width: 150px; height: 40px; }',
  },
  {
    id: 'fiori-object-kpi',
    name: 'Fiori Launchpad Tile',
    placement: 'hero-badge',
    description:
      'A squared Fiori launchpad tile: four glyph cells in horizon blue, a secondary caption bar and a highlight notification dot.',
    svgMarkup:
      '<svg viewBox="0 0 56 56" xmlns="http://www.w3.org/2000/svg"><rect x="2" y="2" width="52" height="52" rx="10" fill="#FFFFFF" stroke="#D9D9D9"/><rect x="14" y="14" width="12" height="12" rx="2" fill="#0A6ED1"/><rect x="30" y="14" width="12" height="12" rx="2" fill="#0A6ED1"/><rect x="14" y="30" width="12" height="12" rx="2" fill="#0A6ED1"/><rect x="30" y="30" width="12" height="12" rx="2" fill="#0854A0"/><rect x="14" y="45" width="28" height="4" rx="2" fill="#354A5F"/><circle cx="47" cy="9" r="4.5" fill="#0854A0"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="fiori-object-kpi"] { top: 12px; right: 14px; width: 56px; height: 56px; }\n.dv-ornament[data-ornament="fiori-object-kpi"] svg { width: 56px; height: 56px; }',
  },
  {
    id: 'polaris-bag',
    name: 'Polaris Resource Card',
    placement: 'hero-badge',
    description:
      'A Polaris resource row: green bag icon well, two ink bars, a status dot and a drill-in chevron.',
    svgMarkup:
      '<svg viewBox="0 0 130 44" xmlns="http://www.w3.org/2000/svg"><rect x="1" y="1" width="128" height="42" rx="8" fill="#FFFFFF" stroke="#C9CCCF"/><rect x="9" y="9" width="26" height="26" rx="6" fill="#007A5C"/><path d="M15 19 H29 L27.5 31 H16.5 Z" fill="#FFFFFF"/><path d="M20 19 V16 C20 12 24 12 24 16 V19" fill="none" stroke="#FFFFFF" stroke-width="1.8"/><rect x="44" y="12" width="50" height="5" rx="2.5" fill="#202223"/><rect x="44" y="23" width="34" height="4" rx="2" fill="#5C5F62"/><circle cx="104" cy="16" r="4" fill="#008060"/><path d="M108 30 L114 35 L108 40" fill="none" stroke="#5C5F62" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="polaris-bag"] { top: 12px; right: 14px; width: 130px; height: 44px; }\n.dv-ornament[data-ornament="polaris-bag"] svg { width: 130px; height: 44px; }',
  },
  {
    id: 'siemens-hmi-bezel',
    name: 'Siemens HMI Bezel',
    placement: 'card-corners',
    description:
      'An industrial Siemens HMI bezel with graphite shell, teal status LEDs and a machined edge chamfer.',
    svgMarkup:
      '<svg viewBox="0 0 120 44" xmlns="http://www.w3.org/2000/svg"><rect x="1" y="1" width="118" height="42" rx="3" fill="#2B3138" stroke="#111821"/><rect x="8" y="8" width="80" height="20" rx="1" fill="#0E3B3E"/><path d="M12 20 H24 L28 12 L34 28 L40 16 H52 L56 24 H72 L76 18 H84" fill="none" stroke="#2EE6C8" stroke-width="1.4"/><circle cx="100" cy="14" r="3" fill="#2EE6C8"/><circle cx="110" cy="14" r="3" fill="#F59E0B"/><rect x="96" y="28" width="16" height="4" rx="1" fill="#5B6B7C"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="siemens-hmi-bezel"] { bottom: 10px; right: 12px; width: 120px; height: 44px; }\n.dv-ornament[data-ornament="siemens-hmi-bezel"] svg { width: 120px; height: 44px; }',
  },
  {
    id: 'federal-star',
    name: 'USWDS Federal Star',
    placement: 'hero-badge',
    description:
      'A USWDS federal five-point star in a circular seal, drawn in standard-issue navy.',
    svgMarkup:
      '<svg viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><circle cx="20" cy="20" r="18" fill="none" stroke="#005EA2" stroke-width="2"/><path d="M20 6 L24 15 L34 16 L26.5 23 L28.5 33 L20 27.5 L11.5 33 L13.5 23 L6 16 L16 15Z" fill="#005EA2"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="federal-star"] { top: 12px; right: 14px; width: 40px; height: 40px; }\n.dv-ornament[data-ornament="federal-star"] svg { width: 40px; height: 40px; }',
  },
  {
    id: 'wcag-focus-ring',
    name: 'WCAG Focus Ring',
    placement: 'card-corners',
    description:
      'A high-contrast two-tone focus indicator ring: dark outer halo and light inner keyline.',
    svgMarkup:
      '<svg viewBox="0 0 120 56" xmlns="http://www.w3.org/2000/svg"><rect x="6" y="6" width="108" height="44" rx="6" fill="none" stroke="#111111" stroke-width="4"/><rect x="6" y="6" width="108" height="44" rx="6" fill="none" stroke="#FFFFFF" stroke-width="1.5"/><rect x="18" y="20" width="84" height="16" rx="3" fill="#FFBF47" opacity="0.35"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="wcag-focus-ring"] { bottom: 10px; right: 12px; width: 120px; height: 56px; opacity: 0.75; }\n.dv-ornament[data-ornament="wcag-focus-ring"] svg { width: 120px; height: 56px; }',
  },
  {
    id: 'cua-menubar',
    name: 'CUA Menu Bar',
    placement: 'hero-top-bar',
    description:
      'A classic Common User Access menu bar strip with File, Edit, View labels and a right-side status cell.',
    svgMarkup:
      '<svg viewBox="0 0 240 24" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg"><rect width="240" height="24" fill="#D4D0C8"/><path d="M0 22 H240" stroke="#808080"/><path d="M0 23 H240" stroke="#FFFFFF"/><g fill="#1A1A1A" font-family="ui-sans-serif, system-ui, sans-serif" font-size="10" font-weight="600"><text x="12" y="15">File</text><text x="44" y="15">Edit</text><text x="76" y="15">View</text><text x="112" y="15">Help</text></g><path d="M12 17 H18 M44 17 H50 M76 17 H83 M112 17 H119" stroke="#1A1A1A" stroke-width="1.2"/><rect x="190" y="4" width="42" height="16" fill="none" stroke="#808080"/><rect x="191" y="5" width="40" height="14" fill="none" stroke="#FFFFFF"/><text x="211" y="15" font-family="ui-monospace, monospace" font-size="9" fill="#1A1A1A" text-anchor="middle">F10</text></svg>',
    cssRules:
      '.dv-ornament[data-ornament="cua-menubar"] { top: 0; left: 0; right: 0; width: 100%; height: 24px; }\n.dv-ornament[data-ornament="cua-menubar"] svg { width: 100%; height: 24px; }',
  },
  {
    id: 'uber-grid',
    name: 'Uber Base Grid',
    placement: 'card-corners',
    description:
      'A precise Uber Base modular grid of 8px cells anchored by a single solid index square.',
    svgMarkup:
      '<svg viewBox="0 0 104 64" xmlns="http://www.w3.org/2000/svg"><g stroke="#111111" stroke-width="0.7" opacity="0.55"><path d="M0 16 H104 M0 32 H104 M0 48 H104 M16 0 V64 M32 0 V64 M48 0 V64 M64 0 V64 M80 0 V64 M96 0 V64"/></g><rect x="32" y="16" width="16" height="16" fill="#111111"/><rect x="64" y="32" width="16" height="16" fill="none" stroke="#111111" stroke-width="1.4"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="uber-grid"] { bottom: 10px; right: 12px; width: 104px; height: 64px; opacity: 0.7; }\n.dv-ornament[data-ornament="uber-grid"] svg { width: 104px; height: 64px; }',
  },
  {
    id: 'bootstrap-grid',
    name: 'Bootstrap Container Grid',
    placement: 'hero-badge',
    description:
      'A twelve-column Bootstrap container with a three-column span selected in primary blue, showing the gutters and the remaining grid.',
    svgMarkup:
      '<svg viewBox="0 0 120 40" xmlns="http://www.w3.org/2000/svg"><rect x="1" y="1" width="118" height="38" rx="4" fill="#FFFFFF" stroke="#CED4DA"/><g fill="#E9ECEF"><rect x="7" y="6" width="7" height="28"/><rect x="16" y="6" width="7" height="28"/><rect x="25" y="6" width="7" height="28"/><rect x="34" y="6" width="7" height="28"/><rect x="70" y="6" width="7" height="28"/><rect x="79" y="6" width="7" height="28"/><rect x="88" y="6" width="7" height="28"/><rect x="97" y="6" width="7" height="28"/><rect x="106" y="6" width="7" height="28"/></g><rect x="43" y="6" width="25" height="28" rx="1" fill="#0D6EFD"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="bootstrap-grid"] { top: 12px; right: 14px; width: 120px; height: 40px; }\n.dv-ornament[data-ornament="bootstrap-grid"] svg { width: 120px; height: 40px; }',
  },
];
