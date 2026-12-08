import { buildGoogleFontsUrl, extractGoogleFonts } from '@/lib/fonts/google-fonts';
import { shaderDeclarations } from '@/lib/shaders';
import type { PresetOrnament, ThemeTokens } from '@/types/theme';
import { compactDesignSpec } from './compact-tokens';
import { isNoopGeometryValue } from './compactor/geometry';
import type { CompactedComponent, CompactedDesignSpec } from './compactor/types';
import { resolvePolarityPair } from './polarity';

interface ThemeAlias {
  [name: string]: string;
}

const THEME_ALIASES: ThemeAlias = {
  '--ds-bg-page': 'var(--color-ds-page)',
  '--ds-bg-surface': 'var(--color-ds-surface)',
  '--ds-bg-surface-alt': 'var(--color-ds-surface-alt)',
  '--ds-bg-inset': 'var(--color-ds-inset)',
  '--ds-text-primary': 'var(--color-ds-ink)',
  '--ds-text-secondary': 'var(--color-ds-ink-soft)',
  '--ds-text-inverse': 'var(--color-ds-inverse)',
  '--ds-accent-primary': 'var(--color-ds-accent)',
  '--ds-accent-secondary': 'var(--color-ds-accent-2)',
  '--ds-accent-highlight': 'var(--color-ds-highlight)',
  '--ds-border-color': 'var(--color-ds-border)',
  '--ds-success': 'var(--color-ds-success)',
  '--ds-warning': 'var(--color-ds-warning)',
  '--ds-danger': 'var(--color-ds-danger)',
  '--ds-inset-text': 'var(--color-ds-inset-text)',
  '--ds-on-accent': 'var(--color-ds-on-accent)',
  '--ds-on-highlight': 'var(--color-ds-on-highlight)',
  '--ds-on-secondary': 'var(--color-ds-on-secondary)',
  '--ds-font-display': 'var(--font-display)',
  '--ds-font-body': 'var(--font-body)',
  '--ds-font-mono': 'var(--font-mono)',
};

const GEOMETRY_ALIASES: ThemeAlias = {
  '--ds-comp-radius': 'var(--radius-comp)',
  '--ds-comp-border': 'var(--border-comp)',
  '--ds-comp-shadow': 'var(--shadow-comp)',
  '--ds-comp-corner-shape': 'var(--corner-comp)',
  '--ds-comp-clip-path': 'var(--clip-comp)',
};

/** Palette tokens that already have a matching `@theme` colour entry. */
const SOURCE_THEME_COLORS: ThemeAlias = {
  '--ds-bg-page': 'var(--color-ds-page)',
  '--ds-bg-surface': 'var(--color-ds-surface)',
  '--ds-bg-surface-alt': 'var(--color-ds-surface-alt)',
  '--ds-bg-inset': 'var(--color-ds-inset)',
  '--ds-text-primary': 'var(--color-ds-ink)',
  '--ds-text-secondary': 'var(--color-ds-ink-soft)',
  '--ds-text-inverse': 'var(--color-ds-inverse)',
  '--ds-accent-primary': 'var(--color-ds-accent)',
  '--ds-accent-secondary': 'var(--color-ds-accent-2)',
  '--ds-accent-highlight': 'var(--color-ds-highlight)',
  '--ds-border-color': 'var(--color-ds-border)',
  '--ds-success': 'var(--color-ds-success)',
  '--ds-warning': 'var(--color-ds-warning)',
  '--ds-danger': 'var(--color-ds-danger)',
  '--ds-inset-text': 'var(--color-ds-inset-text)',
  '--ds-on-accent': 'var(--color-ds-on-accent)',
  '--ds-on-highlight': 'var(--color-ds-on-highlight)',
  '--ds-on-secondary': 'var(--color-ds-on-secondary)',
};

/** Reuse an `@theme` colour when a component token points at the palette. */
function utilityColor(value: string): string {
  const match = value.match(/^var\((--[\w-]+)\)$/);
  return match ? (SOURCE_THEME_COLORS[match[1]] ?? value) : value;
}

function paletteColorEntries(
  tokens: ThemeTokens,
  spec: CompactedDesignSpec,
): Array<[string, string]> {
  const { colors } = tokens;
  return [
    ['--color-ds-page', colors.page],
    ['--color-ds-surface', colors.surface],
    ['--color-ds-surface-alt', colors.surfaceAlt],
    ['--color-ds-inset', colors.inset],
    ['--color-ds-ink', colors.textPrimary],
    ['--color-ds-ink-soft', colors.textSecondary],
    ['--color-ds-inverse', colors.textInverse],
    ['--color-ds-accent', colors.accentPrimary],
    ['--color-ds-accent-2', colors.accentSecondary],
    ['--color-ds-highlight', colors.accentHighlight],
    ['--color-ds-border', colors.border],
    ['--color-ds-success', colors.success],
    ['--color-ds-warning', colors.warning],
    ['--color-ds-danger', colors.danger],
    ['--color-ds-inset-text', spec.baseVars['--ds-inset-text'] ?? colors.textPrimary],
    ['--color-ds-on-accent', spec.baseVars['--ds-on-accent'] ?? colors.textPrimary],
    ['--color-ds-on-highlight', spec.baseVars['--ds-on-highlight'] ?? colors.textPrimary],
    ['--color-ds-on-secondary', spec.baseVars['--ds-on-secondary'] ?? colors.textPrimary],
  ];
}

function themeColors(tokens: ThemeTokens, spec: CompactedDesignSpec): string {
  return paletteColorEntries(tokens, spec)
    .map(([name, value]) => `  ${name}: ${value};`)
    .join('\n');
}

/** Replace palette hex literals with their `@theme` colour reference. */
function themeLiteral(spec: CompactedDesignSpec, value: string): string {
  let result = value;
  for (const [source, reference] of Object.entries(SOURCE_THEME_COLORS)) {
    const raw = spec.baseVars[source];
    if (!raw || !raw.startsWith('#')) continue;
    result = result.replace(new RegExp(raw, 'gi'), reference);
  }
  return result;
}

/** Resolve a palette variable to its literal so `@theme` stays self-contained. */
function themeColor(spec: CompactedDesignSpec, value: string): string {
  const match = value.match(/^var\((--[\w-]+)(?:,[^)]*)?\)$/);
  return match ? (spec.baseVars[match[1]] ?? value) : value;
}

/** State fills, with on/off colours emitted for stateful components only. */
function themeStateEntries(spec: CompactedDesignSpec): Array<[string, string]> {
  const entries: Array<[string, string]> = [];
  for (const component of spec.components) {
    const { slug, vars } = component;
    const hover = themeColor(spec, vars[`--ds-${slug}-hover-bg`]);
    const active = themeColor(spec, vars[`--ds-${slug}-active-bg`]);
    entries.push([`--color-ds-${slug}-hover`, hover]);
    entries.push([`--color-ds-${slug}-active`, active]);
    if (spec.statefulSlugs.includes(slug)) {
      entries.push([`--color-ds-${slug}-on`, themeColor(spec, vars[`--ds-${slug}-on-bg`])]);
      entries.push([`--color-ds-${slug}-off`, themeColor(spec, vars[`--ds-${slug}-off-bg`])]);
    }
  }
  return entries;
}

function themeStates(spec: CompactedDesignSpec): string {
  return themeStateEntries(spec)
    .map(([name, value]) => `  ${name}: ${value};`)
    .join('\n');
}

function themeTokenEntries(
  tokens: ThemeTokens,
  spec: CompactedDesignSpec,
): Array<[string, string]> {
  return [...paletteColorEntries(tokens, spec), ...themeStateEntries(spec)];
}

/** Shared geometry exports plus only the component deltas that differ. */
function themeGeometry(spec: CompactedDesignSpec): string {
  const base = spec.componentBaseVars;
  const entries = [
    `  --radius-comp: ${base['--ds-comp-radius']};`,
    `  --border-comp: ${themeLiteral(spec, base['--ds-comp-border'])};`,
  ];
  if (base['--ds-comp-shadow']) {
    entries.push(`  --shadow-comp: ${themeLiteral(spec, base['--ds-comp-shadow'])};`);
  }
  if (base['--ds-comp-corner-shape']) {
    entries.push(`  --corner-comp: ${base['--ds-comp-corner-shape']};`);
  }
  if (base['--ds-comp-clip-path']) entries.push(`  --clip-comp: ${base['--ds-comp-clip-path']};`);
  for (const component of spec.components) {
    const { slug, geometry, deltas } = component;
    if (deltas.includes('radius')) entries.push(`  --radius-${slug}: ${geometry.radius};`);
    if (deltas.includes('shadow'))
      entries.push(`  --shadow-${slug}: ${themeLiteral(spec, geometry.shadow)};`);
    if (deltas.includes('border'))
      entries.push(`  --border-${slug}: ${themeLiteral(spec, geometry.border)};`);
    if (deltas.includes('cornerShape'))
      entries.push(`  --corner-${slug}: ${geometry.cornerShape};`);
    if (deltas.includes('clipPath')) entries.push(`  --clip-${slug}: ${geometry.clipPath};`);
  }
  return entries.join('\n');
}

/**
 * Every compacted custom property referenced by the exported theme, emitted
 * once outside `@theme`. Base tokens alias their `@theme` counterparts so no
 * raw colour or font literal is repeated in both blocks.
 */
function rootVariables(spec: CompactedDesignSpec, source: string): string {
  const all: Record<string, string> = {};
  Object.assign(all, spec.baseVars, spec.componentBaseVars);
  for (const component of spec.components) Object.assign(all, component.vars);
  Object.assign(all, spec.aliases, spec.imageVars);

  const referenced = new Set<string>();
  const collect = (text: string): void => {
    for (const match of text.matchAll(/var\((--[\w-]+)/g)) {
      if (referenced.has(match[1]) || !(match[1] in all)) continue;
      referenced.add(match[1]);
      collect(all[match[1]]);
    }
  };
  collect(source);

  return Object.entries(all)
    .filter(([name]) => referenced.has(name))
    .map(([name, value]) => {
      const alias = THEME_ALIASES[name] ?? GEOMETRY_ALIASES[name];
      return `  ${name}: ${alias ?? value};`;
    })
    .join('\n');
}

function utilitify(spec: CompactedDesignSpec, slug: string, key: string, prefix: string): string {
  const component = spec.components.find((entry) => entry.slug === slug);
  if (!component || !component.deltas.includes(key as never)) return `var(--${prefix}-comp)`;
  return `var(--${prefix}-${slug})`;
}

function geometryUtility(spec: CompactedDesignSpec, slug: string): string {
  const component = spec.components.find((entry) => entry.slug === slug);
  const declarations = [
    `  border: ${utilitify(spec, slug, 'border', 'border')};`,
    `  border-radius: ${utilitify(spec, slug, 'radius', 'radius')};`,
  ];
  if (
    component &&
    (component.deltas.includes('shadow') ||
      !isNoopGeometryValue('shadow', component.geometry.shadow))
  ) {
    declarations.push(`  box-shadow: ${utilitify(spec, slug, 'shadow', 'shadow')};`);
  }
  if (
    component &&
    (component.deltas.includes('cornerShape') ||
      !isNoopGeometryValue('cornerShape', component.geometry.cornerShape))
  ) {
    declarations.push(`  corner-shape: ${utilitify(spec, slug, 'cornerShape', 'corner')};`);
  }
  if (
    component &&
    (component.deltas.includes('clipPath') ||
      !isNoopGeometryValue('clipPath', component.geometry.clipPath))
  ) {
    declarations.push(`  clip-path: ${utilitify(spec, slug, 'clipPath', 'clip')};`);
  }
  return declarations.join('\n');
}

function componentOf(spec: CompactedDesignSpec, slug: string): CompactedComponent | undefined {
  return spec.components.find((entry) => entry.slug === slug);
}

function colorValue(spec: CompactedDesignSpec, slug: string, property: string): string {
  const value = componentOf(spec, slug)?.vars[`--ds-${slug}-${property}`];
  return value ? utilityColor(value) : 'transparent';
}

/** Nested interactive states backed by `@theme` fills and component tokens. */
function stateUtility(spec: CompactedDesignSpec, slug: string): string {
  const component = componentOf(spec, slug);
  if (!component) return '';
  const hoverTransform = component.vars[`--ds-${slug}-hover-transform`];
  const lines = [
    `  &:hover {`,
    `    background-color: var(--color-ds-${slug}-hover);`,
    `    color: ${colorValue(spec, slug, 'hover-text')};`,
    `    border-color: ${colorValue(spec, slug, 'hover-border')};`,
  ];
  if (hoverTransform && hoverTransform !== 'none') {
    lines.push(`    transform: ${hoverTransform};`);
  }
  lines.push(`  }`);
  lines.push(`  &:active {`);
  lines.push(`    background-color: var(--color-ds-${slug}-active);`);
  lines.push(`    color: ${colorValue(spec, slug, 'active-text')};`);
  lines.push(`    border-color: ${colorValue(spec, slug, 'active-border')};`);
  if (hoverTransform && hoverTransform !== 'none') lines.push(`    transform: none;`);
  lines.push(`  }`);
  lines.push(`  &:focus-visible {`);
  lines.push(
    `    outline: var(--ds-${slug}-focus-width, var(--ds-comp-focus-width)) solid ${colorValue(spec, slug, 'focus-color')};`,
  );
  lines.push(`    outline-offset: var(--ds-${slug}-focus-offset, var(--ds-comp-focus-offset));`);
  lines.push(`  }`);
  if (spec.statefulSlugs.includes(slug)) {
    lines.push(`  &[data-state='on'] {`);
    lines.push(`    background-color: var(--color-ds-${slug}-on);`);
    lines.push(`    color: ${colorValue(spec, slug, 'on-text')};`);
    lines.push(`    border-color: ${colorValue(spec, slug, 'on-border')};`);
    lines.push(`  }`);
    lines.push(`  &[data-state='off'] {`);
    lines.push(`    background-color: var(--color-ds-${slug}-off);`);
    lines.push(`    color: ${colorValue(spec, slug, 'off-text')};`);
    lines.push(`    border-color: ${colorValue(spec, slug, 'off-border')};`);
    lines.push(`  }`);
  }
  return lines.join('\n');
}

function componentUtilities(spec: CompactedDesignSpec): string {
  const blocks: string[] = [];
  const thumbRadius = utilitify(spec, 'toggle', 'radius', 'radius');

  blocks.push(`@utility ds-surface {
  background-color: ${colorValue(spec, 'card', 'bg')};
${geometryUtility(spec, 'card')}
${stateUtility(spec, 'card')}
}`);
  blocks.push(`@utility ds-surface-alt {
  background-color: var(--color-ds-surface-alt);
${geometryUtility(spec, 'card')}
}`);
  blocks.push(`@utility ds-inset {
  background-color: var(--color-ds-inset);
  color: var(--ds-inset-text);
  font-family: var(--font-mono);
${geometryUtility(spec, 'input')}
}`);
  blocks.push(`@utility ds-badge {
  background-color: ${colorValue(spec, 'badge', 'bg')};
  color: ${colorValue(spec, 'badge', 'text')};
  padding: 0.25rem 0.6rem;
  font-family: var(--font-mono);
  font-size: 0.68rem;
${geometryUtility(spec, 'badge')}
${stateUtility(spec, 'badge')}
}`);
  blocks.push(`@utility ds-btn-primary {
  background-color: ${colorValue(spec, 'button-primary', 'bg')};
  color: ${colorValue(spec, 'button-primary', 'text')};
  padding: 0.625rem 1rem;
  font-family: var(--font-mono);
  font-weight: 700;
${geometryUtility(spec, 'button-primary')}
${stateUtility(spec, 'button-primary')}
}`);
  blocks.push(`@utility ds-btn-secondary {
  background-color: ${colorValue(spec, 'button-secondary', 'bg')};
  color: ${colorValue(spec, 'button-secondary', 'text')};
  padding: 0.625rem 1rem;
  font-family: var(--font-mono);
  font-weight: 600;
${geometryUtility(spec, 'button-secondary')}
${stateUtility(spec, 'button-secondary')}
}`);
  blocks.push(`@utility ds-input {
  background-color: ${colorValue(spec, 'input', 'bg')};
  color: ${colorValue(spec, 'input', 'text')};
  font-family: var(--font-mono);
${geometryUtility(spec, 'input')}
${stateUtility(spec, 'input')}
}`);
  blocks.push(`@utility ds-tab {
  background-color: ${colorValue(spec, 'tab', 'bg')};
  color: ${colorValue(spec, 'tab', 'text')};
  padding: 0.4rem 0.7rem;
  font-family: var(--font-mono);
  font-size: 0.68rem;
${geometryUtility(spec, 'tab')}
${stateUtility(spec, 'tab')}
}`);
  blocks.push(`@utility ds-switch {
  background-color: ${colorValue(spec, 'toggle', 'off-bg')};
  width: 46px;
  height: 25px;
  padding: 2px;
  display: inline-flex;
  align-items: center;
  justify-content: flex-start;
${geometryUtility(spec, 'toggle')}
${stateUtility(spec, 'toggle')}
  &[data-state='on'] {
    justify-content: flex-end;
  }
  &[data-state='off'] {
    justify-content: flex-start;
  }
  & .ds-switch-thumb {
    width: 15px;
    height: 15px;
    flex: none;
    border-radius: ${thumbRadius};
    background-color: ${colorValue(spec, 'toggle', 'off-indicator')};
    transition: background-color 160ms ease;
  }
  &[data-state='on'] .ds-switch-thumb {
    background-color: ${colorValue(spec, 'toggle', 'on-indicator')};
  }
}`);
  blocks.push(`@utility ds-alert {
  background-color: ${colorValue(spec, 'alert', 'bg')};
  color: ${colorValue(spec, 'alert', 'text')};
  padding: 0.7rem 0.85rem;
  font-size: 0.74rem;
${geometryUtility(spec, 'alert')}
${stateUtility(spec, 'alert')}
}`);
  return blocks.join('\n');
}

const AUTHOR_BANNER = `/*!
 * Design Visualizer - Tailwind v4 Theme
 * Author: Matteo Bosshard (m4tt3o) - [https://m4tt3o.dev](https://m4tt3o.dev)
 * GitHub: [https://github.com/HardBoss07](https://github.com/HardBoss07)
 * Repository: [https://github.com/HardBoss07/design-visualizer](https://github.com/HardBoss07/design-visualizer)
 * License: MIT License
 */`;

/** Tailwind CSS v4 theme.css with compacted @theme tokens and utilities. */
export function compileTailwind(
  tokens: ThemeTokens,
  ornament?: PresetOrnament,
  ornamentsEnabled = true,
  includeBothPolarities = false,
): string {
  const googleFontsUrl = buildGoogleFontsUrl(extractGoogleFonts(tokens.typography));
  const pair = includeBothPolarities ? resolvePolarityPair(tokens) : null;
  const baseTokens = pair?.light ?? tokens;
  const { typography, radiusScale, responsive, texture } = baseTokens;
  const spec = compactDesignSpec(baseTokens, { ornament, ornamentsEnabled });
  const shader = shaderDeclarations(
    texture.kind,
    texture.color ?? baseTokens.colors.border,
    texture.scale,
  );

  const head = `@theme {
${themeColors(baseTokens, spec)}
${themeStates(spec)}
  --font-display: ${typography.display};
  --font-body: ${typography.body};
  --font-mono: ${typography.mono};
  --radius-sm: ${radiusScale.sm};
  --radius-md: ${radiusScale.md};
  --radius-lg: ${radiusScale.lg};
  --breakpoint-sm: 640px;
  --breakpoint-md: 768px;
  --breakpoint-lg: 1024px;
  --breakpoint-mobile: ${responsive.mobile.maxWidth};
  --breakpoint-tablet: ${responsive.tablet.maxWidth};
  --spacing-gutter: 1.5rem;
  --spacing-touch: ${responsive.mobile.touchTarget};
}`;

  const shapes = `@utility ds-touch-target {
  min-height: var(--spacing-touch);
  min-width: var(--spacing-touch);
}
@utility ds-shape-squircle {
  border-radius: 24px;
  corner-shape: squircle;
}
@utility ds-shape-chamfer {
  clip-path: var(--clip-chamfer, polygon(12px 0, calc(100% - 12px) 0, 100% 12px, 100% calc(100% - 12px), calc(100% - 12px) 100%, 12px 100%, 0 calc(100% - 12px), 0 12px));
}
@utility ds-shape-notched {
  clip-path: var(--clip-notched, polygon(0 0, calc(100% - 14px) 0, 100% 14px, 100% 100%, 14px 100%, 0 calc(100% - 14px)));
}
@utility ds-border-hairline { border-width: 1px; }
@utility ds-border-medium { border-width: 2px; }
@utility ds-border-thick { border-width: 3px; }
@utility ds-border-heavy { border-width: 4px; }
@utility ds-border-dashed { border-style: dashed; }
@utility ds-border-dotted { border-style: dotted; }
@utility ds-border-double { border-style: double; }
@utility ds-border-groove { border-style: groove; }
@utility ds-border-ridge { border-style: ridge; }
@utility ds-btn-primary-hover { background-color: var(--color-ds-button-primary-hover); }
@utility ds-btn-secondary-hover { background-color: var(--color-ds-button-secondary-hover); }
@utility ds-state-on { background-color: var(--color-ds-tab-on); }
@utility ds-state-off { background-color: var(--color-ds-tab-off); }
@utility ds-responsive-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: var(--spacing-gutter);
  @media (max-width: ${responsive.tablet.maxWidth}) {
    grid-template-columns: repeat(${responsive.tablet.gridColumns}, minmax(0, 1fr));
  }
  @media (max-width: ${responsive.mobile.maxWidth}) {
    grid-template-columns: repeat(${responsive.mobile.gridColumns}, minmax(0, 1fr));
  }
}
@utility ds-container {
  width: 100%;
  max-width: ${responsive.tablet.containerMaxWidth};
  margin-inline: auto;
  padding-inline: ${responsive.tablet.containerPadding};
  @media (max-width: ${responsive.mobile.maxWidth}) {
    max-width: ${responsive.mobile.containerMaxWidth};
    padding-inline: ${responsive.mobile.containerPadding};
  }
}
@utility ds-texture-layer {
  position: absolute;
  inset: 0;
  pointer-events: none;
  opacity: var(--ds-texture-opacity);
${shader}
}
@utility ds-headline {
  font-family: var(--font-display);
  text-transform: ${typography.headlineTransform};
  letter-spacing: ${typography.headlineTracking};
  font-weight: ${typography.headlineWeight};
  line-height: 1.15;
  overflow-wrap: break-word;
}
@utility ds-display {
  font-size: clamp(1.9rem, 4.6vw, 3.5rem);
  line-height: 1.08;
  @media (max-width: ${responsive.tablet.maxWidth}) {
    font-size: clamp(1.5rem, ${responsive.tablet.displaySize}, 2.75rem);
  }
  @media (max-width: ${responsive.mobile.maxWidth}) {
    font-size: clamp(1.35rem, ${responsive.mobile.displaySize}, 2.2rem);
  }
}
@utility ds-heading {
  font-size: clamp(1.15rem, 2.2vw, 1.55rem);
  line-height: 1.2;
  @media (max-width: ${responsive.tablet.maxWidth}) {
    font-size: clamp(1rem, ${responsive.tablet.headingSize}, 1.6rem);
  }
  @media (max-width: ${responsive.mobile.maxWidth}) {
    font-size: clamp(0.95rem, ${responsive.mobile.headingSize}, 1.35rem);
  }
}
@utility ds-card-title {
  line-height: 1.2;
  min-width: 0;
  overflow-wrap: break-word;
}`;

  const body = `${componentUtilities(spec)}

${shapes}`;

  let variant = '';
  let darkBlocks = '';
  if (pair) {
    const darkSpec = compactDesignSpec(pair.dark, { ornament, ornamentsEnabled });
    const lightEntries = new Map(themeTokenEntries(baseTokens, spec));
    const darkEntries = new Map(themeTokenEntries(pair.dark, darkSpec));
    const changed = [...darkEntries].filter(([name, value]) => lightEntries.get(name) !== value);
    const declarations = changed.map(([name, value]) => `  ${name}: ${value};`).join('\n');
    variant = `@custom-variant dark (&:where(.dark, .dark *, [data-theme="dark"], [data-theme="dark"] *));\n`;
    darkBlocks = `
/* Dark palette: system preference unless a theme class is pinned. */
@media (prefers-color-scheme: dark) {
  :root:not([data-theme="light"]):not(.light) {
    color-scheme: dark;
${declarations
  .split('\n')
  .map((line) => `  ${line}`)
  .join('\n')}
  }
}
:root[data-theme="dark"], :root.dark {
  color-scheme: dark;
${declarations}
}
`;
  }

  const fontImport = googleFontsUrl ? `@import url('${googleFontsUrl}');\n` : '';

  return `${AUTHOR_BANNER}
${fontImport}@import 'tailwindcss';
${variant}
${head}

:root {
${themeGeometry(spec)}
${rootVariables(spec, head + body)}
}
::selection {
  background-color: var(--ds-selection-bg);
  color: var(--ds-selection-text);
}
${darkBlocks}
${body}
`;
}
