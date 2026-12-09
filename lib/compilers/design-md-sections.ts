import { COMPONENT_LABELS } from '@/lib/token-utils';
import { COMPONENT_KEYS, type ThemePreset } from '@/types/theme';
import type { CompactedComponent, CompactedDesignSpec } from './compactor/types';
import { GEOMETRY_CSS_PROP } from './compactor/types';
import { paletteAliasMap } from './to-css-vars';

function groupComponentsByGeometry(spec: CompactedDesignSpec): CompactedComponent[][] {
  const groups: CompactedComponent[][] = [];
  const index = new Map<string, CompactedComponent[]>();
  for (const component of spec.components) {
    const { geometry } = component;
    const tuple = [
      geometry.cornerShape,
      geometry.radius,
      `${geometry.borderWidth} ${geometry.borderStyle}`,
      geometry.shadow,
    ].join('|');
    const existing = index.get(tuple);
    if (existing) {
      existing.push(component);
    } else {
      const group = [component];
      index.set(tuple, group);
      groups.push(group);
    }
  }
  return groups;
}

/**
 * Format the grouped component geometry Markdown table.
 *
 * @param spec Compacted design specification.
 * @returns Markdown geometry table.
 */
export function buildGeometryTable(spec: CompactedDesignSpec): string {
  const rows = groupComponentsByGeometry(spec).map((group) => {
    const names = group.map((component) => COMPONENT_LABELS[component.key]);
    const label =
      group.length === spec.components.length
        ? `All Components (${names.join(', ')})`
        : names.join(', ');
    const { geometry } = group[0];
    return `| ${label} | \`${geometry.cornerShape}\` | \`${geometry.radius}\` | \`${geometry.borderWidth} ${geometry.borderStyle}\` | \`${geometry.shadow}\` |`;
  });
  return `| Component | Corner Shape | Radius (tl tr br bl) | Border | Shadow |\n| --- | --- | --- | --- | --- |\n${rows.join('\n')}`;
}

/**
 * Emit geometry behavior notes applicable to the active component tokens.
 *
 * @param spec Compacted design specification.
 * @returns Paragraph block explaining asymmetric radii, squircles, or clip-paths.
 */
export function buildGeometryNotes(spec: CompactedDesignSpec): string {
  const notes: string[] = [];
  const asymmetric = spec.components.some((component) => component.geometry.radius.includes(' '));
  const squircle = spec.components.some(
    (component) => component.geometry.cornerShape === 'squircle',
  );
  const clipped = spec.components.some((component) => component.geometry.clipPath !== 'none');
  if (asymmetric) {
    notes.push(
      'Asymmetric corners are active; keep all four corners independent and never flatten them to a single shorthand.',
    );
  }
  if (squircle) {
    notes.push('`squircle` uses `corner-shape: squircle` with a high-order radius.');
  }
  if (clipped) {
    notes.push('`chamfer` and `notched` components emit an explicit `clip-path` polygon fallback.');
  }
  if (notes.length === 0) {
    notes.push(
      'All eight components share one uniform geometry tuple; apply the base radius, border and shadow everywhere.',
    );
  }
  return notes.join('\n\n');
}

/**
 * Describe base geometry tokens and per-component deltas present in exports.
 *
 * @param spec Compacted design specification.
 * @returns Token architecture Markdown section.
 */
export function buildTokenArchitectureSection(spec: CompactedDesignSpec): string {
  const base = spec.componentBaseVars;
  const radius = base['--ds-comp-radius'] ?? '0px';
  const border = base['--ds-comp-border'] ?? 'none';
  const shadow = base['--ds-comp-shadow'] ?? 'none';
  const deltas = spec.components.flatMap((component) =>
    component.deltas.map((delta) => {
      const suffix = delta === 'border' ? 'border' : GEOMETRY_CSS_PROP[delta];
      const name = `--ds-${component.slug}-${suffix}`;
      return `- \`${name}\` = \`${component.vars[name] ?? 'none'}\``;
    }),
  );
  const deltaLines =
    deltas.length > 0
      ? deltas.join('\n')
      : '- No component geometry deltas; every component inherits the base tokens above.';
  return `### Token Architecture

Base geometry is emitted once: \`--ds-comp-radius\` (\`${radius}\`),
\`--ds-comp-border\` (\`${border}\`), \`--ds-comp-shadow\`
(\`${shadow}\`), plus \`--ds-comp-corner-shape\`, \`--ds-comp-clip-path\`,
\`--ds-comp-focus-width\` and \`--ds-comp-focus-offset\`.

Component deltas present in this export:
${deltaLines}`;
}

function formatPaletteCell(value: string, palette: ReadonlyMap<string, string>): string {
  const name = palette.get(value.toLowerCase());
  return name ? `\`var(${name})\`` : `\`${value}\``;
}

/**
 * Format the Markdown table of default, hover, active, and focus-ring states.
 *
 * @param spec Compacted design specification.
 * @returns Markdown state table across all component families.
 */
export function buildStateTable(spec: CompactedDesignSpec): string {
  const { tokens } = spec;
  const palette = paletteAliasMap(spec.baseVars);
  const rows = COMPONENT_KEYS.map((key) => {
    const state = tokens.geometry[key].states;
    return `| ${COMPONENT_LABELS[key]} | ${formatPaletteCell(state.defaultState.bg, palette)} | ${formatPaletteCell(state.hover.bg, palette)} / ${formatPaletteCell(state.hover.text, palette)} | ${formatPaletteCell(state.active.bg, palette)} / ${formatPaletteCell(state.active.text, palette)} | ${formatPaletteCell(state.focusRing.color, palette)} ${state.focusRing.width} |`;
  });
  return `| Component | Default fill | Hover fill / ink | Active fill / ink | Focus ring |\n| --- | --- | --- | --- | --- |\n${rows.join('\n')}`;
}

/**
 * Format the Markdown table for binary On/Off stateful components.
 *
 * @param spec Compacted design specification.
 * @returns Markdown On/Off token table for toggle, tab, and alert.
 */
export function buildStatefulTable(spec: CompactedDesignSpec): string {
  const { tokens } = spec;
  const palette = paletteAliasMap(spec.baseVars);
  const rows = (['toggle', 'tab', 'alert'] as const).map((key) => {
    const state = tokens.geometry[key].states;
    return `| ${COMPONENT_LABELS[key]} | ${formatPaletteCell(state.offState.bg, palette)} / ${formatPaletteCell(state.offState.indicator, palette)} | ${formatPaletteCell(state.onState.bg, palette)} / ${formatPaletteCell(state.onState.indicator, palette)} |`;
  });
  return `| Component | Off fill / indicator | On fill / indicator |\n| --- | --- | --- |\n${rows.join('\n')}`;
}

/**
 * Deduplicate preset vibe and subline text for the Vibe section.
 *
 * @param preset Source preset metadata.
 * @returns Combined non-repetitive vibe prose.
 */
export function buildVibeSection(preset: ThemePreset): string {
  const vibe = preset.aiDirectives.vibe.trim();
  const subline = preset.subline.trim();
  if (!subline) return vibe;
  const normalize = (value: string) =>
    value
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, ' ')
      .trim();
  const normalizedVibe = normalize(vibe);
  const normalizedSubline = normalize(subline);
  if (normalizedVibe.includes(normalizedSubline)) return vibe;
  if (normalizedSubline.includes(normalizedVibe)) return subline;
  return `${vibe}\n\n${subline}`;
}
