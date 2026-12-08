import { buildGoogleFontsUrl, extractGoogleFonts } from '@/lib/fonts/google-fonts';
import { shaderDeclarations } from '@/lib/shaders';
import type { ImageTreatment, PresetOrnament, ThemeTokens } from '@/types/theme';
import { compactDesignSpec } from './compact-tokens';
import { compactedVariableMap, serializeDeclarationBlock } from './to-css-vars';
import { resolvePolarityPair } from './polarity';
import { isNoopGeometryValue } from './compactor/geometry';
import type { CompactedDesignSpec, CompactedGeometryKey } from './compactor/types';
import { interactiveStateRules } from './state-rules';
import { ornamentCssBlock } from './ornament-export';
import {
  siteChromeBaseCss,
  siteChromeMonoSelectors,
  siteChromeResponsiveCss,
} from './site-chrome-css';

function geometry(spec: CompactedDesignSpec, slug: string): string {
  const component = spec.components.find((entry) => entry.slug === slug);
  const deltas = new Set<CompactedGeometryKey>(component?.deltas ?? []);
  const ref = (key: CompactedGeometryKey, property: string): string =>
    deltas.has(key) ? `var(--ds-${slug}-${property})` : `var(--ds-comp-${property})`;
  const declarations = [
    `  border: ${ref('border', 'border')};`,
    `  border-radius: ${ref('radius', 'radius')};`,
  ];
  if (
    component &&
    (deltas.has('shadow') || !isNoopGeometryValue('shadow', component.geometry.shadow))
  ) {
    declarations.push(`  box-shadow: ${ref('shadow', 'shadow')};`);
  }
  if (
    component &&
    (deltas.has('cornerShape') ||
      !isNoopGeometryValue('cornerShape', component.geometry.cornerShape))
  ) {
    declarations.push(`  corner-shape: ${ref('cornerShape', 'corner-shape')};`);
  }
  if (
    component &&
    (deltas.has('clipPath') || !isNoopGeometryValue('clipPath', component.geometry.clipPath))
  ) {
    declarations.push(`  clip-path: ${ref('clipPath', 'clip-path')};`);
  }
  return declarations.join('\n');
}

/** One shared geometry block per distinct resolved declaration set. */
function groupedGeometry(spec: CompactedDesignSpec): string {
  const entries: Array<{ selector: string; slug: string }> = [
    { selector: '.ds-surface', slug: 'card' },
    { selector: '.ds-surface-alt', slug: 'card' },
    { selector: '.dv-navbar', slug: 'card' },
    { selector: '.dv-footer', slug: 'card' },
    { selector: '.ds-inset', slug: 'input' },
    { selector: '.ds-kicker', slug: 'badge' },
    { selector: '.ds-badge', slug: 'badge' },
    { selector: '.ds-btn-primary', slug: 'button-primary' },
    { selector: '.ds-btn-secondary', slug: 'button-secondary' },
    { selector: '.ds-input', slug: 'input' },
    { selector: '.ds-tab', slug: 'tab' },
    { selector: '.ds-switch', slug: 'toggle' },
    { selector: '.ds-alert', slug: 'alert' },
  ];

  const groups = new Map<string, string[]>();
  for (const entry of entries) {
    const declarations = geometry(spec, entry.slug);
    const selectors = groups.get(declarations);
    if (selectors) selectors.push(entry.selector);
    else groups.set(declarations, [entry.selector]);
  }
  return [...groups]
    .map(([declarations, selectors]) => `${selectors.join(', ')} {\n${declarations}\n}`)
    .join('\n');
}

const BASE_MONO_SELECTORS = [
  '.ds-mono',
  '.ds-inset',
  '.ds-kicker',
  '.ds-badge',
  '.ds-btn-primary',
  '.ds-btn-secondary',
  '.ds-input',
  '.ds-tab',
];

/** All monospace consumers share a single grouped declaration. */
function groupedMono(): string {
  return `${[...BASE_MONO_SELECTORS, ...siteChromeMonoSelectors()].join(', ')} {\n  font-family: var(--ds-font-mono);\n}`;
}

/** Shared checker/pattern layer for the page texture and the media overlay. */
function patternRules(tokens: ThemeTokens, treatment?: ImageTreatment): string {
  const texture = shaderDeclarations(
    tokens.texture.kind,
    'var(--ds-pattern-color)',
    tokens.texture.scale,
  );
  const overlayEnabled = Boolean(
    treatment && treatment.overlays !== false && treatment.overlay !== 'none',
  );
  const overlay = overlayEnabled
    ? shaderDeclarations(treatment!.overlay, 'var(--ds-pattern-color)')
    : '';

  if (texture && overlay && texture === overlay) {
    return `.ds-texture-layer, .ds-media-overlay {\n${texture}\n}`;
  }
  const rules: string[] = [];
  if (texture) rules.push(`.ds-texture-layer {\n${texture}\n}`);
  if (overlay) rules.push(`.ds-media-overlay {\n${overlay}\n}`);
  return rules.join('\n');
}

function toggleThumbRadius(spec: CompactedDesignSpec): string {
  const toggle = spec.components.find((entry) => entry.slug === 'toggle');
  return toggle?.deltas.includes('radius') ? 'var(--ds-toggle-radius)' : 'var(--ds-comp-radius)';
}

const AUTHOR_BANNER = `/*!
 * Design Visualizer - Token Stylesheet
 * Author: Matteo Bosshard (m4tt3o) - [https://m4tt3o.dev](https://m4tt3o.dev)
 * GitHub: [https://github.com/HardBoss07](https://github.com/HardBoss07)
 * Repository: [https://github.com/HardBoss07/design-visualizer](https://github.com/HardBoss07/design-visualizer)
 * License: MIT License
 */`;

/**
 * Standalone style.css: one :root token block, components wired entirely to
 * fallback chains, deduplicated state rules and merged breakpoints.
 */
export function compileStylesheet(
  tokens: ThemeTokens,
  treatment?: ImageTreatment,
  ornament?: PresetOrnament,
  ornamentsEnabled = true,
  includeBothPolarities = false,
  includeGoogleFonts = true,
): string {
  const googleFontsUrl = includeGoogleFonts
    ? buildGoogleFontsUrl(extractGoogleFonts(tokens.typography))
    : null;
  const pair = includeBothPolarities ? resolvePolarityPair(tokens) : null;
  const baseTokens = pair?.light ?? tokens;
  const spec = compactDesignSpec(baseTokens, {
    imageTreatment: treatment,
    ornament,
    ornamentsEnabled,
  });
  const { responsive } = baseTokens;
  const chrome = siteChromeResponsiveCss();
  const thumbRadius = toggleThumbRadius(spec);

  const body = `*, *::before, *::after { box-sizing: border-box; }

::selection {
  background-color: var(--ds-selection-bg);
  color: var(--ds-selection-text);
}
body {
  margin: 0;
  min-height: 100vh;
  background-color: var(--ds-bg-page);
  color: var(--ds-text-primary);
  font-family: var(--ds-font-body);
  -webkit-font-smoothing: antialiased;
}

.ds-texture-layer {
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 0;
  opacity: var(--ds-texture-opacity);
  --ds-pattern-color: var(--ds-texture-color);
}

.ds-canvas {
  position: relative;
  z-index: 1;
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 2.5rem;
}

.ds-headline {
  margin: 0;
  font-family: var(--ds-font-display);
  text-transform: var(--ds-headline-transform);
  letter-spacing: var(--ds-headline-tracking);
  font-weight: var(--ds-headline-weight);
  line-height: 1.15;
  overflow-wrap: break-word;
}
.ds-display { font-size: clamp(1.9rem, 4.6vw, 3.5rem); line-height: ${tokens.typography.displayLineHeight ?? '1.18'}; padding-bottom: ${tokens.typography.displayPaddingBottom ?? '0.15em'}; }
.ds-heading { font-size: clamp(1.15rem, 2.2vw, 1.55rem); line-height: 1.2; }
.ds-card-title, .ds-card-desc { margin: 0; min-width: 0; overflow-wrap: break-word; }
.ds-card-title { line-height: 1.2; }
.ds-panel, .ds-card-head, .ds-card-head-row, .ds-card-foot, .panel-head, .hero-copy, .ds-hero-top, .ds-hero-motifs, .switch-row { min-width: 0; }
.ds-card-head-row, .panel-head, .ds-card-foot { flex-wrap: wrap; row-gap: 0.5rem; }
.ds-hero-top > *, .ds-card-head-row > *, .panel-head > *, .ds-card-foot > *, .ds-hero-motifs > * { min-width: 0; }
.ds-badge, .ds-kicker, .ds-eyebrow { max-width: 100%; overflow-wrap: anywhere; }
.ds-mono { font-variant-numeric: tabular-nums; }
.ds-muted { color: var(--ds-text-secondary); }

/* 2. Layout & Surfaces */
.ds-grid { display: grid; gap: 1.5rem; grid-template-columns: repeat(3, minmax(0, 1fr)); }
.ds-grid-lg { display: grid; gap: 1.5rem; grid-template-columns: repeat(2, minmax(0, 1fr)); }
.ds-tab-row { display: flex; flex-wrap: wrap; gap: 0.35rem; }

/* Shared component geometry, grouped by resolved declaration set. */
${groupedGeometry(spec)}

${groupedMono()}

.ds-surface { background-color: var(--ds-bg-surface); }
.ds-surface-alt { background-color: var(--ds-bg-surface-alt); }

.ds-inset {
  background-color: var(--ds-bg-inset);
  color: var(--ds-inset-text);
}

/* 3. Interactive Components & States */
.ds-kicker {
  display: inline-flex;
  align-items: center;
  background-color: var(--ds-accent-primary);
  color: var(--ds-kicker-text);
  font-weight: 700;
  text-transform: uppercase;
}
.ds-badge {
  padding: 0.25rem 0.6rem;
  background-color: var(--ds-badge-bg);
  color: var(--ds-badge-text);
  font-size: 0.68rem;
}

.ds-btn-primary {
  background-color: var(--ds-button-primary-bg);
  color: var(--ds-btn-primary-text);
  font-weight: 700;
  cursor: pointer;
}
.ds-btn-secondary {
  background-color: var(--ds-button-secondary-bg);
  color: var(--ds-btn-secondary-text);
  font-weight: 600;
  cursor: pointer;
}
.ds-input {
  background-color: var(--ds-bg-surface-alt);
  color: var(--ds-text-primary);
  outline: none;
}
.ds-tab {
  padding: 0.4rem 0.7rem;
  background-color: var(--ds-tab-bg);
  color: var(--ds-tab-text);
  font-size: 0.68rem;
  cursor: pointer;
}
.ds-switch {
  width: 46px;
  height: 25px;
  padding: 2px;
  display: inline-flex;
  align-items: center;
  justify-content: flex-start;
  background-color: var(--ds-toggle-off-bg);
  cursor: pointer;
}
.ds-switch-thumb {
  width: 15px;
  height: 15px;
  flex: none;
  border-radius: ${thumbRadius};
  background-color: var(--ds-toggle-off-indicator);
  transition: background-color 160ms ease;
}
.ds-switch[data-state="on"] { justify-content: flex-end; }
.ds-switch[data-state="on"] .ds-switch-thumb { background-color: var(--ds-toggle-on-indicator); }
.ds-alert {
  padding: 0.7rem 0.85rem;
  background-color: var(--ds-alert-bg);
  color: var(--ds-alert-text);
  font-size: 0.74rem;
}
.ds-alert[data-tone="danger"] { background-color: var(--ds-danger); color: #fff; border-color: var(--ds-danger); }
.ds-alert[data-tone="success"] { background-color: var(--ds-success); color: #fff; border-color: var(--ds-success); }
.ds-alert[data-tone="warning"] { background-color: var(--ds-warning); color: #111; border-color: var(--ds-warning); }

.ds-input:focus { border-color: var(--ds-accent-primary); }
.ds-btn-primary, .ds-btn-secondary, .ds-input { transition: all var(--ds-transition-speed) ease; }

.ds-media-frame { position: relative; overflow: hidden; background-color: var(--ds-bg-inset); }
.ds-media-img { display: block; width: 100%; height: 100%; object-fit: cover; filter: var(--ds-image-filter); mix-blend-mode: var(--ds-image-blend); }
.ds-media-overlay { position: absolute; inset: 0; pointer-events: none; opacity: var(--ds-image-overlay-opacity); --ds-pattern-color: var(--ds-text-primary); }

${patternRules(baseTokens, treatment)}

${interactiveStateRules(spec)}

/* 4. Site Chrome & Ornaments */
.dv-ornament {
  position: absolute;
  z-index: 1;
  pointer-events: none;
  overflow: hidden;
}

.dv-ornament[data-placement="window-bar"] {
  position: sticky;
  top: var(--dv-sticky-top, 0px);
  left: 0;
  right: 0;
  z-index: 20;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

${siteChromeBaseCss(spec)}

${ornamentCssBlock(ornament, ornamentsEnabled)}

/* 5. Responsive Breakpoints */
@media (max-width: ${responsive.tablet.maxWidth}) {
  .ds-canvas { max-width: ${responsive.tablet.containerMaxWidth}; padding: ${responsive.tablet.containerPadding}; }
  .ds-grid, .ds-grid-lg { grid-template-columns: repeat(${responsive.tablet.gridColumns}, minmax(0, 1fr)); }
  .ds-display { font-size: clamp(1.5rem, ${responsive.tablet.displaySize}, 2.75rem); }
  .ds-heading { font-size: clamp(1rem, ${responsive.tablet.headingSize}, 1.6rem); }
  ::selection {
  background-color: var(--ds-selection-bg);
  color: var(--ds-selection-text);
}
body { font-size: ${responsive.tablet.bodySize}; }
  .ds-surface, .ds-surface-alt { padding: ${responsive.tablet.surfacePadding}; }
${chrome.tablet}
}

@media (max-width: ${responsive.mobile.maxWidth}) {
  .ds-canvas { max-width: ${responsive.mobile.containerMaxWidth}; padding: ${responsive.mobile.containerPadding}; }
  .ds-grid, .ds-grid-lg { grid-template-columns: repeat(${responsive.mobile.gridColumns}, minmax(0, 1fr)); }
  .ds-display { font-size: clamp(1.35rem, ${responsive.mobile.displaySize}, 2.2rem); }
  .ds-heading { font-size: clamp(0.95rem, ${responsive.mobile.headingSize}, 1.35rem); }
  ::selection {
  background-color: var(--ds-selection-bg);
  color: var(--ds-selection-text);
}
body { font-size: ${responsive.mobile.bodySize}; }
  .ds-surface, .ds-surface-alt { padding: ${responsive.mobile.surfacePadding}; }
  .ds-btn-primary, .ds-btn-secondary, .ds-input, .ds-switch { min-height: ${responsive.mobile.touchTarget}; }
  .ds-switch { min-width: ${responsive.mobile.touchTarget}; }
${chrome.mobile}
}
`;

  const lightVars = compactedVariableMap(spec, body);
  const lightBlock = pair
    ? serializeDeclarationBlock(lightVars, ':root', ['color-scheme: light;'])
    : serializeDeclarationBlock(lightVars, ':root');

  let darkBlock = '';
  if (pair) {
    const darkSpec = compactDesignSpec(pair.dark, {
      imageTreatment: treatment,
      ornament,
      ornamentsEnabled,
    });
    const darkVars = compactedVariableMap(darkSpec, body);
    const changed: Record<string, string> = {};
    for (const [name, value] of Object.entries(darkVars)) {
      if (lightVars[name] !== value) changed[name] = value;
    }
    const mediaBlock = serializeDeclarationBlock(
      changed,
      '  :root:not([data-theme="light"]):not(.light)',
      ['color-scheme: dark;'],
    );
    const indentedMedia = mediaBlock
      .split('\n')
      .map((line, index) => (index === 0 ? line : `  ${line}`))
      .join('\n');
    const explicitBlock = serializeDeclarationBlock(
      changed,
      ':root[data-theme="dark"], :root.dark',
      ['color-scheme: dark;'],
    );
    darkBlock = `
/* Dark palette: follows the OS unless the page pins a theme. */
@media (prefers-color-scheme: dark) {
${indentedMedia}
}
${explicitBlock}
`;
  }

  const fontImport = googleFontsUrl ? `\n@import url('${googleFontsUrl}');\n` : '';

  return `${AUTHOR_BANNER}
${fontImport}
/* 1. Tokens & Base Variables */
${lightBlock}
${darkBlock}
${body}`;
}
