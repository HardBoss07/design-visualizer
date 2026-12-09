import { shaderDeclarations } from '@/lib/shaders';
import type { ImageTreatment, ThemeTokens } from '@/types/theme';
import { isNoopGeometryValue } from './compactor/geometry';
import type { CompactedDesignSpec, CompactedGeometryKey } from './compactor/types';
import { siteChromeMonoSelectors, siteChromeResponsiveCss } from './site-chrome-css';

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

const GEOMETRY_TARGETS: ReadonlyArray<{ selector: string; slug: string }> = [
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

function componentGeometryDeclarations(spec: CompactedDesignSpec, slug: string): string {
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

/**
 * Group component and surface selectors sharing identical compacted geometry declarations.
 * @param spec Compacted design specification.
 * @returns Grouped CSS geometry rules block.
 */
export function groupedGeometryRules(spec: CompactedDesignSpec): string {
  const groups = new Map<string, string[]>();
  for (const entry of GEOMETRY_TARGETS) {
    const declarations = componentGeometryDeclarations(spec, entry.slug);
    const selectors = groups.get(declarations);
    if (selectors) selectors.push(entry.selector);
    else groups.set(declarations, [entry.selector]);
  }
  return [...groups]
    .map(([declarations, selectors]) => `${selectors.join(', ')} {\n${declarations}\n}`)
    .join('\n');
}

/**
 * Emit the combined CSS selector list sharing `--ds-font-mono`.
 * @returns Monospace font rule block.
 */
export function groupedMonoRules(): string {
  const selectors = [...BASE_MONO_SELECTORS, ...siteChromeMonoSelectors()].join(', ');
  return `${selectors} {\n  font-family: var(--ds-font-mono);\n}`;
}

/**
 * Emit background texture and media image overlay shader rules, deduplicating identical shaders.
 * @param tokens Base theme tokens.
 * @param treatment Optional preset image treatment configuration.
 * @returns Pattern CSS rules string.
 */
export function buildPatternRules(tokens: ThemeTokens, treatment?: ImageTreatment): string {
  const texture = shaderDeclarations(
    tokens.texture.kind,
    'var(--ds-pattern-color)',
    tokens.texture.scale,
  );
  const overlayKind =
    treatment && treatment.overlays !== false && treatment.overlay !== 'none'
      ? treatment.overlay
      : null;
  const overlay = overlayKind ? shaderDeclarations(overlayKind, 'var(--ds-pattern-color)') : '';

  if (texture && overlay && texture === overlay) {
    return `.ds-texture-layer, .ds-media-overlay {\n${texture}\n}`;
  }
  const rules: string[] = [];
  if (texture) rules.push(`.ds-texture-layer {\n${texture}\n}`);
  if (overlay) rules.push(`.ds-media-overlay {\n${overlay}\n}`);
  return rules.join('\n');
}

/**
 * Resolve the border radius CSS variable reference for toggle switch thumbs.
 * @param spec Compacted design specification.
 * @returns CSS variable expression for `.ds-switch-thumb`.
 */
export function toggleThumbRadius(spec: CompactedDesignSpec): string {
  const toggle = spec.components.find((entry) => entry.slug === 'toggle');
  return toggle?.deltas.includes('radius') ? 'var(--ds-toggle-radius)' : 'var(--ds-comp-radius)';
}

/**
 * Build tablet and mobile `@media` query blocks for standalone `style.css` exports.
 * @param baseTokens Base light or single-polarity theme tokens.
 * @returns Formatted responsive CSS section.
 */
export function buildResponsiveCss(baseTokens: ThemeTokens): string {
  const { responsive } = baseTokens;
  const chrome = siteChromeResponsiveCss();
  return `/* 5. Responsive Breakpoints */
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
}`;
}
