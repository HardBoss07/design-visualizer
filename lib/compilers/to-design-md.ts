import { contrastRatio, hexToRgb } from '@/lib/color-math';
import { flattenTokens, getLeafPath } from '@/lib/merge-tokens';
import { borderSummary } from '@/lib/shape-utils';
import { radiusShorthand } from '@/lib/token-utils';
import type { ColorAdjust, DeepPartial, Polarity, ThemePreset, ThemeTokens } from '@/types/theme';
import { COMPONENT_KEYS } from '@/types/theme';
import { COMPONENT_LABELS } from '@/lib/token-utils';
import { ornamentDesignSection } from './ornament-export';
import { siteChromeDesignSection } from './site-chrome-md';

export interface DesignMdInput {
  preset: ThemePreset;
  tokens: ThemeTokens;
  overrides?: DeepPartial<ThemeTokens>;
  colorAdjust?: ColorAdjust;
  polarity?: Polarity;
  trinketsEnabled?: boolean;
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
  return `| Token | HEX | RGB (0–255) | Alpha |\n| --- | --- | --- | --- |\n${rows.join('\n')}`;
}

function contrastCallout(tokens: ThemeTokens): string {
  const ratio = contrastRatio(tokens.colors.textPrimary, tokens.colors.surface);
  const muted = contrastRatio(tokens.colors.textSecondary, tokens.colors.surface);
  return `- Primary ink on surface: **${ratio.toFixed(2)}:1**
- Muted ink on surface: **${muted.toFixed(2)}:1**
- Target WCAG 2.1: AAA ≥ 7:1, AA ≥ 4.5:1 for body copy.`;
}

function geometryTable(tokens: ThemeTokens): string {
  const rows = COMPONENT_KEYS.map((key) => {
    const geometry = tokens.geometry[key];
    return `| ${COMPONENT_LABELS[key]} | \`${geometry.cornerShape}\` | \`${radiusShorthand(geometry.radius)}\` | \`${borderSummary(geometry.borderWidth, geometry.borderStyle)}\` | \`${geometry.shadow}\` |`;
  });
  return `| Component | Corner Shape | Radius (tl tr br bl) | Border | Shadow |\n| --- | --- | --- | --- | --- |\n${rows.join('\n')}`;
}

function stateTable(tokens: ThemeTokens): string {
  const rows = COMPONENT_KEYS.map((key) => {
    const s = tokens.geometry[key].states;
    return `| ${COMPONENT_LABELS[key]} | \`${s.defaultState.bg}\` | \`${s.hover.bg}\` / \`${s.hover.text}\` | \`${s.active.bg}\` / \`${s.active.text}\` | \`${s.focusRing.color}\` ${s.focusRing.width} |`;
  });
  return `| Component | Default fill | Hover fill / ink | Active fill / ink | Focus ring |\n| --- | --- | --- | --- | --- |\n${rows.join('\n')}`;
}

function statefulTable(tokens: ThemeTokens): string {
  const rows = (['toggle', 'tab', 'alert'] as const).map((key) => {
    const s = tokens.geometry[key].states;
    return `| ${COMPONENT_LABELS[key]} | \`${s.offState.bg}\` / \`${s.offState.indicator}\` | \`${s.onState.bg}\` / \`${s.onState.indicator}\` |`;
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
  const bullets = (items: string[]): string => items.map((item) => `- ${item}`).join('\n');

  return `# ${preset.headline} - Design Specification

> ${preset.name} · ${preset.category} · ${preset.era} · preset \`${preset.id}\`

## Vibe
${aiDirectives.vibe}

${preset.subline}

## Color Tokens
${paletteTable(tokens)}

### Contrast
${contrastCallout(tokens)}

**Text polarity:** ${input.polarity ?? preset.polarity} (authored as ${preset.polarity}).

## Typography
- Display: \`${tokens.typography.display}\`
- Body: \`${tokens.typography.body}\`
- Mono / numerics: \`${tokens.typography.mono}\`
- Headline treatment: \`${tokens.typography.headlineTransform}\`, tracking \`${tokens.typography.headlineTracking}\`, weight \`${tokens.typography.headlineWeight}\`.
- Motion: \`${tokens.typography.transitionSpeed}\` for color, border, shadow and radius transitions.

## Geometry & Components
${geometryTable(tokens)}

Keep all four corners independent. Never round a component with a single shorthand when
the token table specifies different corners. \`squircle\` uses \`corner-shape: squircle\` with a
high-order radius; \`chamfer\` and \`notched\` emit a \`clip-path\` polygon fallback.

## Interactive States
${stateTable(tokens)}

### Toggle, Tab & Alert On/Off
${statefulTable(tokens)}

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

${ornamentDesignSection(preset.ornament, input.trinketsEnabled ?? true)}

${siteChromeDesignSection()}

${responsiveSection(tokens)}

## Runtime Overrides
${overrideSection(input)}
`;
}
