import { contrastRatio, hexToRgb } from '@/lib/color-math';
import { flattenTokens, getLeafPath } from '@/lib/merge-tokens';
import type { ColorAdjust, DeepPartial, Polarity, ThemePreset, ThemeTokens } from '@/types/theme';
import { CATEGORY_FULL_NAMES, COMPONENT_KEYS } from '@/types/theme';
import { COMPONENT_LABELS } from '@/lib/token-utils';
import { compactDesignSpec } from './compact-tokens';
import { paletteAliasMap } from './to-css-vars';
import type { CompactedComponent, CompactedDesignSpec } from './compactor/types';
import { GEOMETRY_CSS_PROP } from './compactor/types';
import { ornamentDesignSection } from './ornament-export';
import { siteChromeDesignSection } from './site-chrome-md';
import { resolvePolarityPair } from './polarity';

export interface DesignMdInput {
  preset: ThemePreset;
  tokens: ThemeTokens;
  overrides?: DeepPartial<ThemeTokens>;
  colorAdjust?: ColorAdjust;
  polarity?: Polarity;
  ornamentsEnabled?: boolean;
  includeBothPolarities?: boolean;
}

function overrideSection(input: DesignMdInput): string {
  const overrides = input.overrides ?? {};
  const entries = flattenTokens(overrides);
  const lines: string[] = [];
  for (const [path, value] of entries) {
    const base = getLeafPath(input.preset.tokens, path.split('.'));
    lines.push(`- \`${path}\`: \`${String(base ?? '-')}\` → \`${value}\``);
  }
  if (input.colorAdjust) {
    const { hue, chroma, contrast } = input.colorAdjust;
    if (hue !== 0 || chroma !== 1 || contrast !== 0) {
      lines.push(`- OKLCH tuning: hue ${hue}°, chroma ×${chroma}, contrast ${contrast}`);
    }
  }
  if (input.polarity && input.polarity !== input.preset.polarity) {
    lines.push(`- Polarity inverted: ${input.preset.polarity} → ${input.polarity}`);
  }
  if (lines.length === 0) return 'No runtime overrides. This is the authored preset verbatim.';
  return `The following tokens were changed at runtime and must be treated as authoritative:\n\n${lines.join('\n')}`;
}

function paletteTable(tokens: ThemeTokens): string {
  const rows = Object.entries(tokens.colors).map(([name, value]) => {
    const rgb = hexToRgb(value);
    return `| ${name} | \`${value}\` | \`rgb(${rgb.r}, ${rgb.g}, ${rgb.b})\` | ${rgb.a.toFixed(2)} |`;
  });
  return `| Token | HEX | RGB (0-255) | Alpha |\n| --- | --- | --- | --- |\n${rows.join('\n')}`;
}

function contrastCallout(tokens: ThemeTokens): string {
  const ratio = contrastRatio(tokens.colors.textPrimary, tokens.colors.surface);
  const muted = contrastRatio(tokens.colors.textSecondary, tokens.colors.surface);
  return `- Primary ink on surface: **${ratio.toFixed(2)}:1**
- Muted ink on surface: **${muted.toFixed(2)}:1**
- Target WCAG 2.1: AAA ≥ 7:1, AA ≥ 4.5:1 for body copy.`;
}

function dualPaletteTable(light: ThemeTokens, dark: ThemeTokens): string {
  const rows = Object.entries(light.colors).map(([name, lightValue]) => {
    const darkValue = dark.colors[name as keyof typeof dark.colors];
    const lightRgb = hexToRgb(lightValue);
    const darkRgb = hexToRgb(darkValue);
    return `| ${name} | \`${lightValue}\` | \`${darkValue}\` | \`rgb(${lightRgb.r}, ${lightRgb.g}, ${lightRgb.b})\` | \`rgb(${darkRgb.r}, ${darkRgb.g}, ${darkRgb.b})\` |`;
  });
  return `| Token | Light | Dark | Light RGB | Dark RGB |\n| --- | --- | --- | --- | --- |\n${rows.join('\n')}`;
}

function dualContrastCallout(light: ThemeTokens, dark: ThemeTokens): string {
  const line = (label: string, tokens: ThemeTokens): string => {
    const page = contrastRatio(tokens.colors.textPrimary, tokens.colors.page);
    const surface = contrastRatio(tokens.colors.textPrimary, tokens.colors.surface);
    return `- ${label}: primary ink on page **${page.toFixed(2)}:1**, on surface **${surface.toFixed(2)}:1**`;
  };
  return `${line('Light', light)}
${line('Dark', dark)}
- Target WCAG 2.1: AAA ≥ 7:1, AA ≥ 4.5:1 for body copy.`;
}

const POLARITY_CONTRACT = `### Polarity Switching Contract

Emit the light palette in \`:root\` and keep the dark palette in overrides:

\`\`\`css
:root { color-scheme: light; /* light tokens */ }

@media (prefers-color-scheme: dark) {
  :root:not([data-theme="light"]):not(.light) { color-scheme: dark; /* changed tokens */ }
}

:root[data-theme="dark"], :root.dark { color-scheme: dark; /* changed tokens */ }
\`\`\`

- System preference selects dark automatically.
- \`data-theme="light"\` (or \`.light\`) pins light even when the OS is dark.
- \`data-theme="dark"\` (or \`.dark\`) pins dark regardless of the OS.
- Every surface, border, text and component state token switches together; never
  override only \`bg-page\` or \`text-primary\`.`;

function geometryGroups(spec: CompactedDesignSpec): CompactedComponent[][] {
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

function geometryTable(spec: CompactedDesignSpec): string {
  const rows = geometryGroups(spec).map((group) => {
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

function geometryNotes(spec: CompactedDesignSpec): string {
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

function tokenArchitecture(spec: CompactedDesignSpec): string {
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

function vibeSection(preset: ThemePreset): string {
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

function colorCell(value: string, palette: ReadonlyMap<string, string>): string {
  const name = palette.get(value.toLowerCase());
  return name ? `\`var(${name})\`` : `\`${value}\``;
}

function stateTable(spec: CompactedDesignSpec): string {
  const { tokens } = spec;
  const palette = paletteAliasMap(spec.baseVars);
  const rows = COMPONENT_KEYS.map((key) => {
    const s = tokens.geometry[key].states;
    return `| ${COMPONENT_LABELS[key]} | ${colorCell(s.defaultState.bg, palette)} | ${colorCell(s.hover.bg, palette)} / ${colorCell(s.hover.text, palette)} | ${colorCell(s.active.bg, palette)} / ${colorCell(s.active.text, palette)} | ${colorCell(s.focusRing.color, palette)} ${s.focusRing.width} |`;
  });
  return `| Component | Default fill | Hover fill / ink | Active fill / ink | Focus ring |\n| --- | --- | --- | --- | --- |\n${rows.join('\n')}`;
}

function statefulTable(spec: CompactedDesignSpec): string {
  const { tokens } = spec;
  const palette = paletteAliasMap(spec.baseVars);
  const rows = (['toggle', 'tab', 'alert'] as const).map((key) => {
    const s = tokens.geometry[key].states;
    return `| ${COMPONENT_LABELS[key]} | ${colorCell(s.offState.bg, palette)} / ${colorCell(s.offState.indicator, palette)} | ${colorCell(s.onState.bg, palette)} / ${colorCell(s.onState.indicator, palette)} |`;
  });
  return `| Component | Off fill / indicator | On fill / indicator |\n| --- | --- | --- |\n${rows.join('\n')}`;
}

function responsiveSection(tokens: ThemeTokens): string {
  const { tablet, mobile } = tokens.responsive;
  return `## Responsive Breakpoints (Mobile & Tablet)

### Tablet - \`@media (max-width: ${tablet.maxWidth})\`
- Container max-width: \`${tablet.containerMaxWidth}\`, padding: \`${tablet.containerPadding}\`.
- Multi-column grids collapse to **${tablet.gridColumns} columns**.
- Display headings scale to \`${tablet.displaySize}\`; section headings to \`${tablet.headingSize}\`.
- Body copy: \`${tablet.bodySize}\`. Surface padding: \`${tablet.surfacePadding}\`.

### Mobile - \`@media (max-width: ${mobile.maxWidth})\`
- Single-column stacking: grid columns = **${mobile.gridColumns}**.
- Container max-width: \`${mobile.containerMaxWidth}\`, padding: \`${mobile.containerPadding}\`.
- Compact surface padding: \`${mobile.surfacePadding}\`.
- Every button and input must have a minimum touch target of **${mobile.touchTarget}**.
- Mobile type scale: display \`${mobile.displaySize}\`, heading \`${mobile.headingSize}\`, body \`${mobile.bodySize}\`.

Never rely on fixed pixel widths above these thresholds. Collapse navigation, card grids
and specimen swatches in that order. Keep the 44px minimum tappable area even when the
visual density of the aesthetic is high.`;
}

/** LLM-ready DESIGN.md combining authored intent, resolved tokens and overrides. */
export function compileDesignMd(input: DesignMdInput): string {
  const { preset, tokens } = input;
  const { aiDirectives } = preset;
  const spec = compactDesignSpec(tokens, {
    imageTreatment: preset.imageTreatment,
    ornament: preset.ornament,
    ornamentsEnabled: input.ornamentsEnabled ?? true,
  });
  const pair = input.includeBothPolarities ? resolvePolarityPair(tokens) : null;
  const colorTable = pair ? dualPaletteTable(pair.light, pair.dark) : paletteTable(tokens);
  const contrast = pair ? dualContrastCallout(pair.light, pair.dark) : contrastCallout(tokens);
  const polarityLine = pair
    ? '**Text polarity:** Both (Light + Dark), authored as ' + preset.polarity + '.'
    : `**Text polarity:** ${input.polarity ?? preset.polarity} (authored as ${preset.polarity}).`;
  const polarityContract = pair ? `\n\n${POLARITY_CONTRACT}` : '';
  const bullets = (items: string[]): string => items.map((item) => `- ${item}`).join('\n');

  return `# ${preset.headline} - Design Specification

> ${preset.name} · ${preset.category} (${CATEGORY_FULL_NAMES[preset.category]}) · ${preset.era} · preset \`${preset.id}\`

## Vibe
${vibeSection(preset)}

## Color Tokens
${colorTable}

### Contrast
${contrast}

${polarityLine}${polarityContract}

## Typography
- Display: \`${tokens.typography.display}\`
- Body: \`${tokens.typography.body}\`
- Mono / numerics: \`${tokens.typography.mono}\`
- Headline treatment: \`${tokens.typography.headlineTransform}\`, tracking \`${tokens.typography.headlineTracking}\`, weight \`${tokens.typography.headlineWeight}\`.
- Motion: \`${tokens.typography.transitionSpeed}\` for color, border, shadow and radius transitions.

## Geometry & Components
${geometryTable(spec)}

${geometryNotes(spec)}

${tokenArchitecture(spec)}

## Interactive States
${stateTable(spec)}

### Toggle, Tab & Alert On/Off
${statefulTable(spec)}

Hover, active and focus-visible rules must read from the generated state tokens. Force a
state with \`[data-state="on"]\` / \`[data-state="off"]\` on toggle, tab and alert elements.

## Surface Texture
- Shader: \`${tokens.texture.kind}\`
- Layer opacity: \`${tokens.texture.opacity}\`
- Pattern ink: \`${tokens.texture.color ?? tokens.colors.border}\`
- Pattern scale: \`${tokens.texture.scale ?? '12px'}\`

## Image Treatment
- CSS filter: \`${preset.imageTreatment.cssFilter}\`
- Blend mode: \`${preset.imageTreatment.mixBlendMode}\`
- Pattern overlay: \`${preset.imageTreatment.overlay}\` at \`${preset.imageTreatment.overlayOpacity}\` opacity.

## Layout Rules
${bullets(aiDirectives.layoutRules)}

## Do
${bullets(aiDirectives.doRules)}

## Don't
${bullets(aiDirectives.dontRules)}

## Iconography
${aiDirectives.iconography}

${ornamentDesignSection(preset.ornament, input.ornamentsEnabled ?? true)}

${siteChromeDesignSection()}

${responsiveSection(tokens)}

## Runtime Overrides
${overrideSection(input)}
`;
}
