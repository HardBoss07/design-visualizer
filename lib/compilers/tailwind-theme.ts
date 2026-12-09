import type { ThemeTokens } from '@/types/theme';
import type { CompactedDesignSpec } from './compactor/types';

const THEME_ALIASES: Record<string, string> = {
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

const GEOMETRY_ALIASES: Record<string, string> = {
  '--ds-comp-radius': 'var(--radius-comp)',
  '--ds-comp-border': 'var(--border-comp)',
  '--ds-comp-shadow': 'var(--shadow-comp)',
  '--ds-comp-corner-shape': 'var(--corner-comp)',
  '--ds-comp-clip-path': 'var(--clip-comp)',
};

/** Palette custom properties that map to Tailwind `@theme` color keys. */
export const SOURCE_THEME_COLORS: Readonly<Record<string, string>> = {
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

function replaceThemeLiterals(spec: CompactedDesignSpec, value: string): string {
  let result = value;
  for (const [source, reference] of Object.entries(SOURCE_THEME_COLORS)) {
    const raw = spec.baseVars[source];
    if (!raw?.startsWith('#')) continue;
    result = result.replace(new RegExp(raw, 'gi'), reference);
  }
  return result;
}

function resolveThemeColor(spec: CompactedDesignSpec, value: string): string {
  const match = value.match(/^var\((--[\w-]+)(?:,[^)]*)?\)$/);
  return match ? (spec.baseVars[match[1]] ?? value) : value;
}

function themeStateEntries(spec: CompactedDesignSpec): Array<[string, string]> {
  const entries: Array<[string, string]> = [];
  for (const component of spec.components) {
    const { slug, vars } = component;
    entries.push([
      `--color-ds-${slug}-hover`,
      resolveThemeColor(spec, vars[`--ds-${slug}-hover-bg`]),
    ]);
    entries.push([
      `--color-ds-${slug}-active`,
      resolveThemeColor(spec, vars[`--ds-${slug}-active-bg`]),
    ]);
    if (spec.statefulSlugs.includes(slug)) {
      entries.push([`--color-ds-${slug}-on`, resolveThemeColor(spec, vars[`--ds-${slug}-on-bg`])]);
      entries.push([
        `--color-ds-${slug}-off`,
        resolveThemeColor(spec, vars[`--ds-${slug}-off-bg`]),
      ]);
    }
  }
  return entries;
}

/**
 * Collect all `@theme` color and interactive state entries for diffing light/dark palettes.
 *
 * @param tokens Resolved theme tokens.
 * @param spec Compacted design specification.
 * @returns Ordered `[tokenName, value]` entries.
 */
export function buildThemeTokenEntries(
  tokens: ThemeTokens,
  spec: CompactedDesignSpec,
): Array<[string, string]> {
  return [...paletteColorEntries(tokens, spec), ...themeStateEntries(spec)];
}

/**
 * Format the Tailwind CSS v4 `@theme { ... }` block.
 *
 * @param tokens Resolved theme tokens.
 * @param spec Compacted design specification.
 * @returns Formatted `@theme` block string.
 */
export function buildTailwindThemeBlock(tokens: ThemeTokens, spec: CompactedDesignSpec): string {
  const { typography, radiusScale, responsive } = tokens;
  const colorLines = paletteColorEntries(tokens, spec)
    .map(([name, value]) => `  ${name}: ${value};`)
    .join('\n');
  const stateLines = themeStateEntries(spec)
    .map(([name, value]) => `  ${name}: ${value};`)
    .join('\n');

  return `@theme {
${colorLines}
${stateLines}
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
}

/**
 * Emit shared component geometry base tokens and per-component deltas for `:root`.
 *
 * @param spec Compacted design specification.
 * @returns Formatted CSS custom-property declarations.
 */
export function buildTailwindGeometryVars(spec: CompactedDesignSpec): string {
  const base = spec.componentBaseVars;
  const entries = [
    `  --radius-comp: ${base['--ds-comp-radius']};`,
    `  --border-comp: ${replaceThemeLiterals(spec, base['--ds-comp-border'])};`,
  ];
  if (base['--ds-comp-shadow']) {
    entries.push(`  --shadow-comp: ${replaceThemeLiterals(spec, base['--ds-comp-shadow'])};`);
  }
  if (base['--ds-comp-corner-shape']) {
    entries.push(`  --corner-comp: ${base['--ds-comp-corner-shape']};`);
  }
  if (base['--ds-comp-clip-path']) entries.push(`  --clip-comp: ${base['--ds-comp-clip-path']};`);
  for (const component of spec.components) {
    const { slug, geometry, deltas } = component;
    if (deltas.includes('radius')) entries.push(`  --radius-${slug}: ${geometry.radius};`);
    if (deltas.includes('shadow')) {
      entries.push(`  --shadow-${slug}: ${replaceThemeLiterals(spec, geometry.shadow)};`);
    }
    if (deltas.includes('border')) {
      entries.push(`  --border-${slug}: ${replaceThemeLiterals(spec, geometry.border)};`);
    }
    if (deltas.includes('cornerShape')) {
      entries.push(`  --corner-${slug}: ${geometry.cornerShape};`);
    }
    if (deltas.includes('clipPath')) entries.push(`  --clip-${slug}: ${geometry.clipPath};`);
  }
  return entries.join('\n');
}

/**
 * Emit only the `--ds-*` custom properties referenced by `source`, aliasing
 * `@theme` keys so literals are never duplicated across `@theme` and `:root`.
 *
 * @param spec Compacted design specification.
 * @param source Concatenated `@theme` and utility rules text.
 * @returns Formatted custom-property declaration lines.
 */
export function buildTailwindRootVars(spec: CompactedDesignSpec, source: string): string {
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
