import type { PresetOrnament } from '@/types/theme';

export const CIVIC_ORNAMENTS: readonly PresetOrnament[] = [
  {
    id: 'govuk-crown-bar',
    name: 'GOV.UK Crown Identity Rule',
    placement: 'hero-top-bar',
    description:
      'Crisp GOV.UK header bar: black crown block with a readable Tudor crown, GDS blue identity strip and white service rule.',
    svgMarkup:
      '<svg viewBox="0 0 240 10" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg"><rect width="240" height="10" fill="#1D70B8"/><rect width="72" height="10" fill="#0B0C0C"/><g fill="#FFFFFF"><rect x="10" y="6.5" width="20" height="1.2"/><path d="M12 6.5 L11 3.2 L14.5 4.6 L17 2.2 L20 1 L23 2.2 L25.5 4.6 L29 3.2 L28 6.5 Z"/><circle cx="11" cy="2.8" r="0.9"/><circle cx="17" cy="1.8" r="0.9"/><circle cx="20" cy="0.8" r="0.9"/><circle cx="23" cy="1.8" r="0.9"/><circle cx="29" cy="2.8" r="0.9"/><rect x="40" y="3.8" width="18" height="2.4" rx="0.4"/></g></svg>',
    cssRules:
      '.dv-ornament[data-ornament="govuk-crown-bar"] { top: 0; left: 0; right: 0; width: 100%; height: 10px; }\n.dv-ornament[data-ornament="govuk-crown-bar"] svg { width: 100%; height: 10px; }',
  },
  {
    id: 'nasa-worm-rule',
    name: 'NASA Graphics Standards Rule',
    placement: 'hero-top-bar',
    description:
      '1975 Danne & Blackburn vermilion unity stripe with a blue mission block and smooth modular index curves.',
    svgMarkup:
      '<svg viewBox="0 0 240 10" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg"><rect width="240" height="10" fill="#E4002B"/><rect x="176" width="64" height="10" fill="#0B3D91"/><g fill="none" stroke="#FFFFFF" stroke-width="1.4" stroke-linecap="round"><path d="M186 7 C188 3 190 3 192 5 C194 7 196 7 198 3"/><path d="M204 7 C206 3 208 3 210 5 C212 7 214 7 216 3"/><path d="M224 3 V7 M228 3 V7"/></g></svg>',
    cssRules:
      '.dv-ornament[data-ornament="nasa-worm-rule"] { top: 0; left: 0; right: 0; width: 100%; height: 10px; }\n.dv-ornament[data-ornament="nasa-worm-rule"] svg { width: 100%; height: 10px; }',
  },
  {
    id: 'nyc-bullet-cluster',
    name: 'NYC Subway Route Bullets',
    placement: 'hero-badge',
    description:
      'Three circular MTA transit route bullets in Vignelli trunk-line colors with outlined glyphs for stable rendering.',
    svgMarkup:
      '<svg viewBox="0 0 88 28" xmlns="http://www.w3.org/2000/svg"><circle cx="14" cy="14" r="11" fill="#EE352E"/><circle cx="44" cy="14" r="11" fill="#0039A6"/><circle cx="74" cy="14" r="11" fill="#FCCC0A"/><path d="M14.8 8.2 H17 V19.8 H15 V10.6 L12.8 11.2 L12.2 9.4 Z" fill="#FFFFFF"/><path d="M40.2 19.8 L43.1 8.2 H45.2 L48.1 19.8 H46 L45.4 17.1 H42.9 L42.3 19.8 Z M43.3 15.5 H45 L44.2 11.6 Z" fill="#FFFFFF"/><path d="M70 8.2 H72.1 L75 14.2 L77.9 8.2 H80 V19.8 H78 V12.1 L75.7 16.8 H74.3 L72 12.1 V19.8 H70 Z" fill="#111111"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="nyc-bullet-cluster"] { top: 12px; right: 14px; width: 88px; height: 28px; }\n.dv-ornament[data-ornament="nyc-bullet-cluster"] svg { width: 88px; height: 28px; }',
  },
  {
    id: 'bbc-blocks-bar',
    name: 'BBC Three-Block Emblem',
    placement: 'hero-badge',
    description: 'BBC GEL modular grid and Reith rule bars: a 16-column media header reduced to crisp blocks and rules.',
    svgMarkup:
      '<svg viewBox="0 0 96 28" xmlns="http://www.w3.org/2000/svg"><rect width="96" height="28" fill="#111111"/><g fill="#FFFFFF"><rect x="4" y="6" width="16" height="16"/><rect x="24" y="6" width="16" height="16"/><rect x="44" y="6" width="16" height="16"/></g><g fill="#FFFFFF" opacity="0.9"><rect x="66" y="7" width="24" height="2"/><rect x="66" y="12" width="18" height="2"/><rect x="66" y="17" width="12" height="2"/></g></svg>',
    cssRules:
      '.dv-ornament[data-ornament="bbc-blocks-bar"] { top: 12px; right: 14px; width: 96px; height: 28px; }\n.dv-ornament[data-ornament="bbc-blocks-bar"] svg { width: 96px; height: 28px; }',
  },
  {
    id: 'ibm-eight-bar',
    name: 'IBM 8-Bar Geometric Stripe',
    placement: 'hero-badge',
    description: 'Paul Rand eight-bar stripe with subtle right-side stepped notches in IBM Ultramarine.',
    svgMarkup:
      '<svg viewBox="0 0 80 34" xmlns="http://www.w3.org/2000/svg"><g fill="#0F62FE"><rect x="4" y="2" width="72" height="2.5"/><rect x="4" y="6" width="72" height="2.5"/><rect x="4" y="10" width="72" height="2.5"/><rect x="4" y="14" width="72" height="2.5"/><rect x="4" y="18" width="72" height="2.5"/><rect x="4" y="22" width="72" height="2.5"/><rect x="4" y="26" width="72" height="2.5"/><rect x="4" y="30" width="72" height="2.5"/></g><g fill="var(--ds-bg-page, #FFFFFF)"><rect x="56" y="2" width="4" height="2.5"/><rect x="60" y="6" width="4" height="2.5"/><rect x="64" y="10" width="4" height="2.5"/><rect x="68" y="14" width="4" height="2.5"/><rect x="64" y="18" width="4" height="2.5"/><rect x="60" y="22" width="4" height="2.5"/><rect x="56" y="26" width="4" height="2.5"/><rect x="52" y="30" width="4" height="2.5"/></g></svg>',
    cssRules:
      '.dv-ornament[data-ornament="ibm-eight-bar"] { top: 12px; right: 14px; width: 80px; height: 34px; opacity: 0.9; }\n.dv-ornament[data-ornament="ibm-eight-bar"] svg { width: 80px; height: 34px; }',
  },
  {
    id: 'swiss-cross-rule',
    name: 'Swiss Confederation Escutcheon',
    placement: 'hero-badge',
    description: 'Swiss federal admin.ch web language: red identity bar, escutcheon cross and crisp grey modular grid rules.',
    svgMarkup:
      '<svg viewBox="0 0 72 44" xmlns="http://www.w3.org/2000/svg"><rect width="72" height="44" fill="#FFFFFF" stroke="#D1D5DB" stroke-width="1"/><rect width="72" height="8" fill="#D52B1E"/><rect x="6" y="14" width="20" height="20" fill="#D52B1E"/><rect x="14" y="18" width="4" height="12" fill="#FFFFFF"/><rect x="10" y="22" width="12" height="4" fill="#FFFFFF"/><g stroke="#D1D5DB" stroke-width="1"><path d="M34 14 V38 M48 14 V38 M62 14 V38 M34 22 H66 M34 30 H66"/></g></svg>',
    cssRules:
      '.dv-ornament[data-ornament="swiss-cross-rule"] { top: 12px; right: 14px; width: 72px; height: 44px; }\n.dv-ornament[data-ornament="swiss-cross-rule"] svg { width: 72px; height: 44px; }',
  },
  {
    id: 'spectrum-swatch',
    name: 'Spectrum Gradient Ramp',
    placement: 'hero-badge',
    description:
      'A Spectrum color-ramp control: four role hues on a track with a white knob and corner endpoint chips placed clear of the slider.',
    svgMarkup:
      '<svg viewBox="0 0 128 36" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="dv-ornament-spectrum-ramp" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#1473E6"/><stop offset="0.34" stop-color="#D7373F"/><stop offset="0.67" stop-color="#E68619"/><stop offset="1" stop-color="#2D9D78"/></linearGradient></defs><rect x="2" y="2" width="8" height="8" rx="1" fill="#1473E6"/><rect x="12" y="2" width="8" height="8" rx="1" fill="#D7373F"/><rect x="108" y="2" width="8" height="8" rx="1" fill="#E68619"/><rect x="118" y="2" width="8" height="8" rx="1" fill="#2D9D78"/><rect x="8" y="18" width="112" height="10" rx="5" fill="url(#dv-ornament-spectrum-ramp)"/><rect x="8" y="18" width="112" height="10" rx="5" fill="none" stroke="#B3B3B3"/><circle cx="90" cy="23" r="7" fill="#FFFFFF" stroke="#1473E6" stroke-width="2"/><circle cx="90" cy="23" r="2.5" fill="#1473E6"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="spectrum-swatch"] { top: 12px; right: 14px; width: 128px; height: 36px; }\n.dv-ornament[data-ornament="spectrum-swatch"] svg { width: 128px; height: 36px; }',
  },
  {
    id: 'dls-editorial-rule',
    name: 'Airbnb DLS Editorial Rule',
    placement: 'hero-badge',
    description:
      'A structured Airbnb DLS hospitality badge: Rausch star rating, clean editorial divider and teal/orange stay accents.',
    svgMarkup:
      '<svg viewBox="0 0 132 32" xmlns="http://www.w3.org/2000/svg"><rect x="1" y="1" width="130" height="30" rx="8" fill="#FFFFFF" stroke="#DDDDDD"/><path d="M18 8 L20.4 13 L26 13.5 L21.7 17.2 L23 23 L18 19.6 L13 23 L14.3 17.2 L10 13.5 L15.6 13 Z" fill="#FF5A5F"/><path d="M36 10 H74" stroke="#484848" stroke-width="1.5" stroke-linecap="round"/><circle cx="90" cy="16" r="5" fill="#00A699"/><circle cx="104" cy="16" r="5" fill="#FC642D"/><rect x="114" y="12" width="10" height="8" rx="2" fill="#FF5A5F"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="dls-editorial-rule"] { top: 12px; right: 14px; width: 132px; height: 32px; }\n.dv-ornament[data-ornament="dls-editorial-rule"] svg { width: 132px; height: 32px; }',
  },
  {
    id: 'ant-rhombus',
    name: 'Ant Design Monogram',
    placement: 'hero-badge',
    description:
      'Ant Design daybreak token: a rounded rhombus shell with a faceted A monogram in system blue.',
    svgMarkup:
      '<svg viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><path d="M20 2 L38 20 L20 38 L2 20 Z" fill="none" stroke="#1677FF" stroke-width="2.5"/><path d="M20 8 L29 30 H24.5 L20 18.5 L15.5 30 H11 Z" fill="#1677FF"/><path d="M20 18.5 L23 26 H17 Z" fill="#FFFFFF" opacity="0.85"/><circle cx="20" cy="20" r="15" fill="none" stroke="#91CAFF" stroke-width="1" opacity="0.8"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="ant-rhombus"] { top: 12px; right: 14px; width: 40px; height: 40px; }\n.dv-ornament[data-ornament="ant-rhombus"] svg { width: 40px; height: 40px; }',
  },
  {
    id: 'atlassian-lozenge',
    name: 'Atlassian Twin Lozenge',
    placement: 'hero-badge',
    description:
      'Atlassian status lozenge pair: a blue in-progress pill and a green done pill with crisp label bars.',
    svgMarkup:
      '<svg viewBox="0 0 112 34" xmlns="http://www.w3.org/2000/svg"><rect x="2" y="6" width="58" height="22" rx="11" fill="#DEEBFF" stroke="#0052CC" stroke-width="1.5"/><rect x="14" y="14" width="34" height="6" rx="3" fill="#0052CC"/><rect x="64" y="6" width="44" height="22" rx="11" fill="#E3FCEF" stroke="#00875A" stroke-width="1.5"/><path d="M76 17 L80 21 L88 13" fill="none" stroke="#00875A" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><rect x="92" y="14" width="10" height="6" rx="3" fill="#00875A"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="atlassian-lozenge"] { top: 12px; right: 14px; width: 112px; height: 34px; }\n.dv-ornament[data-ornament="atlassian-lozenge"] svg { width: 112px; height: 34px; }',
  },
  {
    id: 'github-diff-mark',
    name: 'Primer Diff Gutter',
    placement: 'card-header',
    description:
      'A Primer diff gutter with green addition and red deletion rows, using theme-friendly tones for light/dark.',
    svgMarkup:
      '<svg viewBox="0 0 140 44" xmlns="http://www.w3.org/2000/svg"><rect width="140" height="44" fill="var(--ds-bg-surface, #FFFFFF)"/><rect y="0" width="140" height="22" fill="color-mix(in srgb, #2DA44E 18%, var(--ds-bg-surface, #FFFFFF))"/><rect y="22" width="140" height="22" fill="color-mix(in srgb, #CF222E 14%, var(--ds-bg-surface, #FFFFFF))"/><rect x="0" y="0" width="28" height="44" fill="color-mix(in srgb, var(--ds-text-muted, #57606A) 10%, transparent)"/><g font-family="ui-monospace, SFMono-Regular, monospace" font-size="10"><text x="10" y="15" fill="#1A7F37">+</text><text x="10" y="37" fill="#CF222E">-</text><text x="36" y="15" fill="var(--ds-text-primary, #24292F)">const ready = true;</text><text x="36" y="37" fill="var(--ds-text-primary, #24292F)">const ready = false;</text></g></svg>',
    cssRules:
      '.dv-ornament[data-ornament="github-diff-mark"] { top: 0; left: 0; right: 0; width: 100%; height: 44px; }\n.dv-ornament[data-ornament="github-diff-mark"] svg { width: 100%; height: 44px; display: block; }',
  },
  {
    id: 'predix-gauge',
    name: 'Predix Industrial Gauge',
    placement: 'hero-badge',
    description:
      'A Predix industrial telemetry gauge with granular ticks, amber warning arc and cyan needle on dark slate.',
    svgMarkup:
      '<svg viewBox="0 0 88 88" xmlns="http://www.w3.org/2000/svg"><circle cx="44" cy="44" r="38" fill="#1F2933" stroke="#52606D" stroke-width="2"/><circle cx="44" cy="44" r="32" fill="none" stroke="#323F4B" stroke-width="1"/><g stroke="#9FB3C8" stroke-width="1"><path d="M44 12 V18 M62 16 L58 22 M74 30 L68 34 M76 48 H70 M68 64 L62 58 M26 16 L30 22 M14 30 L20 34 M12 48 H18 M20 64 L26 58"/></g><path d="M62 20 A28 28 0 0 1 74 44" fill="none" stroke="#F59E0B" stroke-width="3" stroke-linecap="round"/><path d="M44 44 L60 30" stroke="#22D3EE" stroke-width="2.5" stroke-linecap="round"/><circle cx="44" cy="44" r="4" fill="#22D3EE"/><circle cx="44" cy="44" r="2" fill="#0B1B24"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="predix-gauge"] { top: 10px; right: 10px; width: 88px; height: 88px; }\n.dv-ornament[data-ornament="predix-gauge"] svg { width: 88px; height: 88px; }',
  },
  {
    id: 'swiss-flight-grid',
    name: 'Swiss Flight Grid',
    placement: 'hero-badge',
    description:
      'Otl Aicher modular flight-info grid with yellow accent and geometric gate/index blocks, no literal text.',
    svgMarkup:
      '<svg viewBox="0 0 132 44" xmlns="http://www.w3.org/2000/svg"><rect width="132" height="44" fill="var(--ds-bg-surface, #F2F4F7)"/><g stroke="var(--ds-text-primary, #05164D)" stroke-width="1" fill="none"><path d="M0 22 H132 M44 0 V44 M88 0 V44"/><rect x="92" y="6" width="34" height="10" rx="1"/><rect x="92" y="28" width="24" height="10" rx="1"/></g><rect x="6" y="6" width="10" height="10" fill="#FFCC00"/><g fill="var(--ds-text-primary, #05164D)"><rect x="50" y="8" width="10" height="2"/><rect x="50" y="12" width="10" height="2"/><rect x="50" y="30" width="14" height="2"/><rect x="50" y="34" width="10" height="2"/><rect x="6" y="30" width="16" height="2"/><rect x="6" y="34" width="10" height="2"/></g></svg>',
    cssRules:
      '.dv-ornament[data-ornament="swiss-flight-grid"] { top: 12px; right: 12px; width: 132px; height: 44px; }\n.dv-ornament[data-ornament="swiss-flight-grid"] svg { width: 132px; height: 44px; }',
  },
  {
    id: 'olivetti-pintori',
    name: 'Olivetti Pintori Mark',
    placement: 'hero-badge',
    description:
      'An Olivetti-inspired mark with red geometric "O", rhythmic typewriter key beads and warm cream ground.',
    svgMarkup:
      '<svg viewBox="0 0 96 96" xmlns="http://www.w3.org/2000/svg"><circle cx="48" cy="48" r="40" fill="#F6F1E6" stroke="#D8D0C0" stroke-width="2"/><circle cx="48" cy="48" r="20" fill="none" stroke="#D9382A" stroke-width="8"/><g fill="#2E2A27"><circle cx="48" cy="18" r="2"/><circle cx="63" cy="22" r="2"/><circle cx="74" cy="33" r="2"/><circle cx="78" cy="48" r="2"/><circle cx="74" cy="63" r="2"/><circle cx="63" cy="74" r="2"/><circle cx="48" cy="78" r="2"/><circle cx="33" cy="74" r="2"/><circle cx="22" cy="63" r="2"/><circle cx="18" cy="48" r="2"/><circle cx="22" cy="33" r="2"/><circle cx="33" cy="22" r="2"/></g><path d="M24 84 H72" stroke="#2E2A27" stroke-width="2"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="olivetti-pintori"] { top: 10px; right: 10px; width: 72px; height: 72px; }\n.dv-ornament[data-ornament="olivetti-pintori"] svg { width: 72px; height: 72px; }',
  },
  {
    id: 'palantir-graph',
    name: 'Palantir Node Graph',
    placement: 'card-corners',
    description:
      'A Palantir Blueprint node-link ontology graph with cyan focus ring and readable node fills on dark/light.',
    svgMarkup:
      '<svg viewBox="0 0 120 88" xmlns="http://www.w3.org/2000/svg"><g stroke="#5F7D95" stroke-width="1.2"><path d="M24 24 L60 18 L96 30 L78 64 L34 70 Z"/><path d="M60 18 L60 44 L34 70 M60 44 L78 64 M60 44 L96 30"/></g><g fill="#2F3F4F" stroke="#8FA6B8" stroke-width="1"><circle cx="24" cy="24" r="6"/><circle cx="60" cy="18" r="6"/><circle cx="96" cy="30" r="6"/><circle cx="60" cy="44" r="8"/><circle cx="34" cy="70" r="6"/><circle cx="78" cy="64" r="6"/></g><circle cx="60" cy="44" r="12" fill="none" stroke="#22D3EE" stroke-width="1.5"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="palantir-graph"] { bottom: 10px; right: 10px; width: 120px; height: 88px; opacity: 0.9; }\n.dv-ornament[data-ornament="palantir-graph"] svg { width: 120px; height: 88px; }',
  },
  {
    id: 'slds-record-header',
    name: 'SLDS Record Highlight',
    placement: 'hero-badge',
    description:
      'A compact Salesforce Lightning record header emblem with object icon, title bar and action chevron.',
    svgMarkup:
      '<svg viewBox="0 0 120 44" xmlns="http://www.w3.org/2000/svg"><rect x="1" y="1" width="118" height="42" rx="6" fill="#FFFFFF" stroke="#D8DDE6"/><rect x="10" y="10" width="24" height="24" rx="4" fill="#00A1E0"/><path d="M18 18 L26 22 L18 26 Z M26 26 L18 30 L26 34 Z" fill="none" stroke="#FFFFFF" stroke-width="1.5"/><rect x="42" y="12" width="44" height="6" rx="2" fill="#E5E5E5"/><rect x="42" y="24" width="28" height="4" rx="2" fill="#EEF1F6"/><path d="M100 18 L106 22 L100 26" fill="none" stroke="#706E6B" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="slds-record-header"] { top: 10px; right: 10px; width: 120px; height: 44px; }\n.dv-ornament[data-ornament="slds-record-header"] svg { width: 120px; height: 44px; }',
  },
  {
    id: 'fiori-object-kpi',
    name: 'Fiori Launchpad Tile',
    placement: 'hero-badge',
    description:
      'A SAP Fiori launchpad KPI tile with bold number, trend arrow and Horizon accent.',
    svgMarkup:
      '<svg viewBox="0 0 112 64" xmlns="http://www.w3.org/2000/svg"><rect x="1" y="1" width="110" height="62" rx="8" fill="#FFFFFF" stroke="#D9D9D9"/><rect x="10" y="10" width="18" height="4" rx="2" fill="#0070F2" opacity="0.3"/><text x="10" y="44" font-family="ui-sans-serif, Arial, sans-serif" font-size="24" font-weight="700" fill="#1D2D3E">42</text><path d="M72 44 L82 32 L92 36 L100 22" fill="none" stroke="#107E3E" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M94 22 H100 V28" fill="none" stroke="#107E3E" stroke-width="2" stroke-linecap="round"/><circle cx="98" cy="12" r="4" fill="#D20A0A"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="fiori-object-kpi"] { top: 10px; right: 10px; width: 112px; height: 64px; }\n.dv-ornament[data-ornament="fiori-object-kpi"] svg { width: 112px; height: 64px; }',
  },
  {
    id: 'polaris-bag',
    name: 'Polaris Resource Card',
    placement: 'hero-badge',
    description:
      'A compact Shopify Polaris badge with shopping bag icon, status pill and tidy resource row.',
    svgMarkup:
      '<svg viewBox="0 0 120 44" xmlns="http://www.w3.org/2000/svg"><rect x="1" y="1" width="118" height="42" rx="10" fill="#FFFFFF" stroke="#DADADA"/><rect x="10" y="10" width="24" height="24" rx="8" fill="#E3F1DF"/><path d="M18 18 H26 L27 28 H17 Z" fill="none" stroke="#2F6F44" stroke-width="1.5" stroke-linejoin="round"/><path d="M20 18 C20 15 24 15 24 18" fill="none" stroke="#2F6F44" stroke-width="1.5"/><rect x="42" y="12" width="40" height="6" rx="2" fill="#EAEAEA"/><rect x="42" y="24" width="28" height="10" rx="5" fill="#CDFEE1"/><circle cx="48" cy="29" r="2" fill="#0A7A4B"/><rect x="52" y="27" width="14" height="4" rx="2" fill="#0A7A4B" opacity="0.5"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="polaris-bag"] { top: 10px; right: 10px; width: 120px; height: 44px; }\n.dv-ornament[data-ornament="polaris-bag"] svg { width: 120px; height: 44px; }',
  },
  {
    id: 'siemens-hmi-bezel',
    name: 'Siemens HMI Bezel',
    placement: 'hero-badge',
    description:
      'A compact Siemens Industrial Experience HMI status badge with trend line, LEDs and bezel.',
    svgMarkup:
      '<svg viewBox="0 0 120 52" xmlns="http://www.w3.org/2000/svg"><rect x="1" y="1" width="118" height="50" rx="4" fill="#2A333B" stroke="#6B7780" stroke-width="2"/><rect x="8" y="8" width="70" height="36" rx="2" fill="#111827"/><polyline points="12,36 24,30 36,34 48,22 60,26 72,16" fill="none" stroke="#00E6A7" stroke-width="2"/><circle cx="94" cy="18" r="4" fill="#00E6A7"/><circle cx="106" cy="18" r="4" fill="#F59E0B"/><rect x="90" y="30" width="20" height="10" rx="2" fill="#3B4650" stroke="#7B8790"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="siemens-hmi-bezel"] { top: 10px; right: 10px; width: 120px; height: 52px; }\n.dv-ornament[data-ornament="siemens-hmi-bezel"] svg { width: 120px; height: 52px; }',
  },
  {
    id: 'federal-star',
    name: 'USWDS Federal Star',
    placement: 'hero-badge',
    description:
      'USWDS civic banner emblem: navy star seal over red/white stripes with a gold focus ring.',
    svgMarkup:
      '<svg viewBox="0 0 56 40" xmlns="http://www.w3.org/2000/svg"><rect x="1" y="1" width="54" height="38" rx="4" fill="#FFFFFF" stroke="#D9E8F6" stroke-width="1"/><rect x="4" y="6" width="48" height="4" fill="#B50909"/><rect x="4" y="14" width="48" height="4" fill="#D9E8F6"/><circle cx="28" cy="24" r="11" fill="#112E51" stroke="#FFBE2E" stroke-width="2"/><path d="M28 15 L30.2 20.2 L35.8 20.6 L31.5 24.4 L32.8 30 L28 26.8 L23.2 30 L24.5 24.4 L20.2 20.6 L25.8 20.2 Z" fill="#FFFFFF"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="federal-star"] { top: 12px; right: 14px; width: 56px; height: 40px; }\n.dv-ornament[data-ornament="federal-star"] svg { width: 56px; height: 40px; }',
  },
  {
    id: 'wcag-focus-ring',
    name: 'WCAG Focus Ring',
    placement: 'hero-badge',
    description:
      'A WCAG high-contrast double focus ring badge with inner keyline and outer halo, placed as a compact emblem.',
    svgMarkup:
      '<svg viewBox="0 0 88 44" xmlns="http://www.w3.org/2000/svg"><rect x="6" y="8" width="76" height="28" rx="6" fill="var(--ds-bg-surface, #FFFFFF)" stroke="var(--ds-text-primary, #111111)" stroke-width="3"/><rect x="9" y="11" width="70" height="22" rx="4" fill="none" stroke="#FFFFFF" stroke-width="2"/><rect x="18" y="18" width="28" height="8" rx="2" fill="var(--ds-text-primary, #111111)" opacity="0.2"/><circle cx="66" cy="22" r="5" fill="none" stroke="var(--ds-accent-primary, #005FCC)" stroke-width="2"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="wcag-focus-ring"] { top: 12px; right: 12px; width: 88px; height: 44px; }\n.dv-ornament[data-ornament="wcag-focus-ring"] svg { width: 88px; height: 44px; }',
  },
  {
    id: 'cua-menubar',
    name: 'CUA Menu Bar',
    placement: 'hero-top-bar',
    description:
      'A classic Common User Access menu bar strip with mnemonic underlines and a right-side F10 status cell, rendered as outlines.',
    svgMarkup:
      '<svg viewBox="0 0 240 24" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg"><rect width="240" height="24" fill="#D4D0C8"/><path d="M0 0 H240 M0 1 H240" stroke="#FFFFFF"/><path d="M0 22 H240" stroke="#808080"/><path d="M0 23 H240" stroke="#404040"/><g fill="#1A1A1A"><path d="M12 8 H19 V9.5 H13.5 V11.2 H18 V12.6 H13.5 V16 H12 Z"/><path d="M22 10.2 H23.6 V16 H22 Z M22 8.2 H23.6 V9.4 H22 Z"/><path d="M25 8 H26.6 V16 H25 Z"/><path d="M28 12.6 H32.4 V13.2 Q32.4 14.6 31.2 15.3 Q30.2 16 28.8 16 Q27.2 16 26.2 15 Q25.2 14 25.2 12.4 Q25.2 10.8 26.2 9.8 Q27.2 8.8 28.8 8.8 Q30.6 8.8 31.6 9.8 L30.4 10.8 Q29.8 10.2 28.8 10.2 Q27.8 10.2 27.3 10.8 Q26.8 11.4 26.8 12.4 Q26.8 13.4 27.3 14 Q27.9 14.6 28.8 14.6 Q30.2 14.6 30.6 13.8 H28 Z"/><path d="M44 8 H51 V9.5 H45.6 V11.2 H50 V12.6 H45.6 V14.5 H51 V16 H44 Z"/><path d="M52.5 11.2 Q52.5 10.2 53.3 9.5 Q54.1 8.8 55.5 8.8 Q56.8 8.8 57.6 9.5 Q58.3 10.1 58.4 11.2 H56.8 Q56.7 10 55.4 10 Q54.2 10 54.2 11.1 Q54.2 12.2 55.8 12.6 L56.6 12.8 Q58.6 13.3 58.6 15 Q58.6 16 57.7 16.7 Q56.8 17.4 55.3 17.4 Q53.8 17.4 52.9 16.6 Q52 15.8 51.9 14.6 H53.5 Q53.6 16 55.3 16 Q56.9 16 56.9 14.9 Q56.9 13.8 55.2 13.4 L54.4 13.2 Q52.5 12.7 52.5 11.2 Z"/><path d="M76 8 H77.6 L80.2 14.2 L82.8 8 H84.4 L81 16 H79.4 Z"/><path d="M86 10.2 H87.6 V16 H86 Z M86 8.2 H87.6 V9.4 H86 Z"/><path d="M89 12.6 H93.4 V13.2 Q93.4 14.6 92.2 15.3 Q91.2 16 89.8 16 Q88.2 16 87.2 15 Q86.2 14 86.2 12.4 Q86.2 10.8 87.2 9.8 Q88.2 8.8 89.8 8.8 Q91.6 8.8 92.6 9.8 L91.4 10.8 Q90.8 10.2 89.8 10.2 Q88.8 10.2 88.3 10.8 Q87.8 11.4 87.8 12.4 Q87.8 13.4 88.3 14 Q88.9 14.6 89.8 14.6 Q91.2 14.6 91.6 13.8 H89 Z"/><path d="M112 8 H113.6 V11.2 H117.4 V8 H119 V16 H117.4 V12.6 H113.6 V16 H112 Z"/><path d="M121 12.6 H125.4 V13.2 Q125.4 14.6 124.2 15.3 Q123.2 16 121.8 16 Q120.2 16 119.2 15 Q118.2 14 118.2 12.4 Q118.2 10.8 119.2 9.8 Q120.2 8.8 121.8 8.8 Q123.6 8.8 124.6 9.8 L123.4 10.8 Q122.8 10.2 121.8 10.2 Q120.8 10.2 120.3 10.8 Q119.8 11.4 119.8 12.4 Q119.8 13.4 120.3 14 Q120.9 14.6 121.8 14.6 Q123.2 14.6 123.6 13.8 H121 Z"/><path d="M127 8 H128.6 V16 H127 Z"/><path d="M130 8 H131.6 V9.8 H132.8 Q134.8 9.8 135.8 10.7 Q136.8 11.6 136.8 12.9 Q136.8 14.3 135.8 15.1 Q134.8 16 132.8 16 H130 Z M131.6 11.2 V14.6 H132.8 Q135.2 14.6 135.2 12.9 Q135.2 11.2 132.8 11.2 Z"/></g><path d="M12 17.5 H19 M44 17.5 H51 M76 17.5 H84 M112 17.5 H119" stroke="#1A1A1A" stroke-width="1"/><rect x="190" y="4" width="42" height="16" fill="#D4D0C8" stroke="#808080"/><rect x="191" y="5" width="40" height="14" fill="none" stroke="#FFFFFF"/><g fill="#1A1A1A"><path d="M200 8 H206 V9.4 H201.6 V11.2 H205.2 V12.6 H201.6 V16 H200 Z"/><path d="M209 9.4 H207.2 V8 H212.4 V9.4 H210.6 V16 H209 Z"/><path d="M215.2 8 Q216.8 8 217.8 9.1 Q218.8 10.2 218.8 12 Q218.8 13.8 217.8 14.9 Q216.8 16 215.2 16 Q213.6 16 212.6 14.9 Q211.6 13.8 211.6 12 Q211.6 10.2 212.6 9.1 Q213.6 8 215.2 8 Z M215.2 9.4 Q214.2 9.4 213.7 10.1 Q213.2 10.8 213.2 12 Q213.2 13.2 213.7 13.9 Q214.2 14.6 215.2 14.6 Q216.2 14.6 216.7 13.9 Q217.2 13.2 217.2 12 Q217.2 10.8 216.7 10.1 Q216.2 9.4 215.2 9.4 Z"/></g></svg>',
    cssRules:
      '.dv-ornament[data-ornament="cua-menubar"] { top: 0; left: 0; right: 0; width: 100%; height: 24px; }\n.dv-ornament[data-ornament="cua-menubar"] svg { width: 100%; height: 24px; }',
  },
  {
    id: 'uber-grid',
    name: 'Uber Base Grid',
    placement: 'card-corners',
    description:
      'An Uber Base 8px modular grid with a route polyline and origin/destination nodes.',
    svgMarkup:
      '<svg viewBox="0 0 96 96" xmlns="http://www.w3.org/2000/svg"><defs><pattern id="dv-ornament-uber-grid" width="16" height="16" patternUnits="userSpaceOnUse"><path d="M16 0 H0 V16" fill="none" stroke="#D6D6D6" stroke-width="0.8"/></pattern></defs><rect width="96" height="96" fill="url(#dv-ornament-uber-grid)"/><rect x="16" y="16" width="16" height="16" fill="#111111"/><path d="M24 72 H56 V40 H72" fill="none" stroke="#111111" stroke-width="3" stroke-linecap="square"/><rect x="20" y="68" width="8" height="8" fill="#FFFFFF" stroke="#111111" stroke-width="2"/><rect x="68" y="36" width="8" height="8" fill="#111111"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="uber-grid"] { top: 10px; left: 10px; width: 96px; height: 96px; opacity: 0.85; }\n.dv-ornament[data-ornament="uber-grid"] svg { width: 96px; height: 96px; }',
  },
  {
    id: 'bootstrap-grid',
    name: 'Bootstrap Container Grid',
    placement: 'hero-badge',
    description:
      'A Bootstrap 12-column grid badge with col highlight and a small {B} corner mark.',
    svgMarkup:
      '<svg viewBox="0 0 132 52" xmlns="http://www.w3.org/2000/svg"><rect x="1" y="1" width="130" height="50" rx="6" fill="#F8F9FA" stroke="#CED4DA"/><g stroke="#DEE2E6" stroke-width="1"><path d="M12 10 V42 M22 10 V42 M32 10 V42 M42 10 V42 M52 10 V42 M62 10 V42 M72 10 V42 M82 10 V42 M92 10 V42 M102 10 V42 M112 10 V42 M122 10 V42"/></g><rect x="32" y="14" width="30" height="24" rx="2" fill="#0D6EFD" opacity="0.85"/><rect x="8" y="8" width="16" height="16" rx="4" fill="#7952B3"/><text x="16" y="20" font-family="ui-sans-serif, Arial, sans-serif" font-size="10" font-weight="700" fill="#FFFFFF" text-anchor="middle">B</text></svg>',
    cssRules:
      '.dv-ornament[data-ornament="bootstrap-grid"] { top: 10px; right: 10px; width: 132px; height: 52px; }\n.dv-ornament[data-ornament="bootstrap-grid"] svg { width: 132px; height: 52px; }',
  },
];
