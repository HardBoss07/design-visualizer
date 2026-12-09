import type { CompactedDesignSpec } from './compactor/types';

type GeometryKey = 'border' | 'radius';

function geometryRef(
  spec: CompactedDesignSpec,
  slug: string,
  key: GeometryKey,
  property: string,
): string {
  const component = spec.components.find((entry) => entry.slug === slug);
  return component?.deltas.includes(key)
    ? `var(--ds-${slug}-${property})`
    : `var(--ds-comp-${property})`;
}

/** Chrome rules that share the exported monospace family. */
export function siteChromeMonoSelectors(): string[] {
  return [
    '.dv-navbar-mark',
    '.dv-navbar-link',
    '.dv-navbar-search',
    '.dv-navbar-cta',
    '.dv-footer-status',
    '.dv-footer-col-title',
    '.dv-footer-link',
    '.dv-footer-legal',
    '.dv-footer-chip',
  ];
}

/**
 * Standalone site-chrome CSS shared by the style.css and theme.css exports.
 * Shared navbar/footer geometry is declared once; every rule is single-line so
 * the exported artifacts stay compact.
 */
export function siteChromeBaseCss(spec: CompactedDesignSpec): string {
  const badgeRadius = geometryRef(spec, 'badge', 'radius', 'radius');
  const primaryBorder = geometryRef(spec, 'button-primary', 'border', 'border');
  const primaryRadius = geometryRef(spec, 'button-primary', 'radius', 'radius');

  return `/* Site chrome */
.dv-navbar, .dv-footer {
  gap: 16px; padding: 12px 16px;
  background-color: var(--ds-card-bg); color: var(--ds-text-primary);
}
.dv-navbar { display: flex; align-items: center; justify-content: space-between; }
.dv-footer { display: flex; flex-direction: column; padding: var(--card-pad, 24px); }
.dv-navbar-brand { display: flex; align-items: center; gap: 10px; font-family: var(--ds-font-display); font-weight: 700; letter-spacing: .04em; }
.dv-navbar-mark { display: inline-flex; align-items: center; justify-content: center; width: 28px; height: 28px; background-color: var(--ds-accent-primary); color: var(--ds-kicker-text); border-radius: ${badgeRadius}; font-size: 11px; font-weight: 800; }
.dv-navbar-title { font-size: .92rem; white-space: nowrap; }
.dv-navbar-links { display: flex; align-items: center; flex-wrap: wrap; gap: 4px; }
.dv-navbar-link { background-color: transparent; color: var(--ds-text-secondary); border: 1px solid transparent; border-radius: ${badgeRadius}; padding: .4rem .65rem; font-size: .68rem; font-weight: 700; letter-spacing: .05em; text-transform: uppercase; cursor: pointer; }
.dv-navbar-link[data-active="true"] { background-color: var(--ds-accent-primary); color: var(--ds-kicker-text); border-color: var(--ds-accent-primary); }
.dv-navbar-link[data-active="true"]::after { content: ""; display: block; height: 2px; margin-top: 3px; background-color: currentColor; opacity: .65; }
.dv-navbar-actions { display: flex; align-items: center; gap: 8px; }
.dv-navbar-search { display: inline-flex; align-items: center; gap: 8px; padding: .4rem .6rem; background-color: var(--ds-bg-surface-alt); color: var(--ds-text-secondary); border: 1px solid color-mix(in srgb, var(--ds-border-color) 55%, transparent); border-radius: ${badgeRadius}; font-size: .66rem; cursor: pointer; }
.dv-navbar-kbd { font-weight: 800; letter-spacing: .04em; }
.dv-navbar-cta { background-color: var(--ds-button-primary-bg); color: var(--ds-btn-primary-text); border: ${primaryBorder}; border-radius: ${primaryRadius}; padding: .5rem .85rem; font-size: .7rem; font-weight: 700; cursor: pointer; }
.dv-footer-top { display: grid; grid-template-columns: 1.5fr 1fr 1fr 1fr; gap: 20px; }
.dv-footer-brand { display: flex; flex-direction: column; gap: 8px; }
.dv-footer-title { font-family: var(--ds-font-display); font-size: 1.1rem; font-weight: 700; letter-spacing: .03em; }
.dv-footer-colophon { margin: 0; max-width: 26ch; font-size: .72rem; line-height: 1.55; color: var(--ds-text-secondary); }
.dv-footer-status { display: inline-flex; align-items: center; gap: 6px; align-self: flex-start; padding: .25rem .55rem; background-color: var(--ds-badge-bg); color: var(--ds-badge-text); border: ${geometryRef(spec, 'badge', 'border', 'border')}; border-radius: ${badgeRadius}; font-size: .58rem; font-weight: 700; letter-spacing: .06em; }
.dv-footer-status-dot { width: 6px; height: 6px; border-radius: 9999px; background-color: var(--ds-success); }
.dv-footer-col { display: flex; flex-direction: column; gap: 6px; }
.dv-footer-col-title { margin: 0 0 2px; font-size: .6rem; font-weight: 800; letter-spacing: .1em; text-transform: uppercase; opacity: .65; }
.dv-footer-link { align-self: flex-start; background: none; border: 0; padding: 0; color: var(--ds-text-secondary); font-size: .7rem; text-align: left; cursor: pointer; }
.dv-footer-link:hover { color: var(--ds-accent-primary); }
.dv-footer-legal { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding-top: 14px; border-top: 1px dashed color-mix(in srgb, var(--ds-border-color) 45%, transparent); font-size: .62rem; color: var(--ds-text-secondary); }
.dv-footer-social { display: flex; flex-wrap: wrap; gap: 6px; }
.dv-footer-chip { padding: .25rem .55rem; background-color: var(--ds-bg-surface-alt); color: var(--ds-text-primary); border: 1px solid color-mix(in srgb, var(--ds-border-color) 55%, transparent); border-radius: ${badgeRadius}; font-size: .6rem; cursor: pointer; }`;
}

/** Tablet and mobile CSS rule snippets for exported navbar and footer chrome. */
export interface SiteChromeResponsiveCss {
  tablet: string;
  mobile: string;
}

/** Responsive site-chrome rules, merged into the token breakpoints. */
export function siteChromeResponsiveCss(): SiteChromeResponsiveCss {
  return {
    tablet: `  .dv-navbar-links { display: none; }
  .dv-footer-top { grid-template-columns: repeat(2, minmax(0, 1fr)); }`,
    mobile: `  .dv-navbar { flex-wrap: wrap; }
  .dv-navbar-actions { width: 100%; justify-content: space-between; }
  .dv-footer-top { grid-template-columns: 1fr; }
  .dv-footer-legal { flex-direction: column; align-items: flex-start; }`,
  };
}

/** Standalone site-chrome block including its own breakpoints. */
export function siteChromeCss(
  spec: CompactedDesignSpec,
  tabletMax = '1024px',
  mobileMax = '640px',
): string {
  const responsive = siteChromeResponsiveCss();
  return `${siteChromeBaseCss(spec)}
@media (max-width: ${tabletMax}) {
${responsive.tablet}
}
@media (max-width: ${mobileMax}) {
${responsive.mobile}
}`;
}
