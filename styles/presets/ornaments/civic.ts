import type { PresetOrnament } from '@/types/theme';

export const CIVIC_ORNAMENTS: readonly PresetOrnament[] = [
  {
    id: 'govuk-crown-bar',
    name: 'GOV.UK Crown Identity Rule',
    placement: 'hero-top-bar',
    description:
      'Crisp 6px GDS royal-blue top identity bar marking official UK civic service pages.',
    svgMarkup:
      '<svg viewBox="0 0 240 6" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg"><rect width="240" height="6" fill="#1D70B8"/><rect width="48" height="6" fill="#0B0C0C"/></svg>',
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
      '<svg viewBox="0 0 240 8" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg"><rect width="240" height="8" fill="#E4002B"/><rect x="192" width="48" height="8" fill="#0B3D91"/></svg>',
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
      '<svg viewBox="0 0 88 28" xmlns="http://www.w3.org/2000/svg"><circle cx="14" cy="14" r="11" fill="#EE352E"/><circle cx="44" cy="14" r="11" fill="#0039A6"/><circle cx="74" cy="14" r="11" fill="#FCCC0A"/><rect x="10" y="10" width="8" height="8" fill="#FFFFFF"/><rect x="40" y="10" width="8" height="8" fill="#FFFFFF"/><rect x="70" y="10" width="8" height="8" fill="#111111"/></svg>',
    cssRules:
      '.dv-ornament[data-ornament="nyc-bullet-cluster"] { top: 12px; right: 14px; width: 88px; height: 28px; }\n.dv-ornament[data-ornament="nyc-bullet-cluster"] svg { width: 88px; height: 28px; }',
  },
  {
    id: 'bbc-blocks-bar',
    name: 'BBC Three-Block Emblem',
    placement: 'hero-badge',
    description: 'Classic architectural triad of crisp letterpress squares representing BBC GEL.',
    svgMarkup:
      '<svg viewBox="0 0 84 26" xmlns="http://www.w3.org/2000/svg"><g fill="#111111"><rect x="2" y="2" width="22" height="22"/><rect x="30" y="2" width="22" height="22"/><rect x="58" y="2" width="22" height="22"/></g><g fill="#FFFFFF"><rect x="9" y="8" width="8" height="10"/><rect x="37" y="8" width="8" height="10"/><rect x="65" y="8" width="8" height="10"/></g></svg>',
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
];
