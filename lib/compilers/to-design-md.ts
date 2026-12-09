import { flattenTokens, getLeafPath } from '@/lib/merge-tokens';
import type { ColorAdjust, DeepPartial, Polarity, ThemePreset, ThemeTokens } from '@/types/theme';
import { CATEGORY_FULL_NAMES } from '@/types/theme';
import { compactDesignSpec } from './compact-tokens';
import {
  buildContrastCallout,
  buildDualContrastCallout,
  buildDualPaletteTable,
  buildPaletteTable,
  POLARITY_CONTRACT,
} from './design-md-palette';
import {
  buildGeometryNotes,
  buildGeometryTable,
  buildStatefulTable,
  buildStateTable,
  buildTokenArchitectureSection,
  buildVibeSection,
} from './design-md-sections';
import { ornamentDesignSection } from './ornament-export';
import { resolvePolarityPair } from './polarity';
import { siteChromeDesignSection } from './site-chrome-md';

/** Input payload for compiling an AI-ready `DESIGN.md` specification. */
export interface DesignMdInput {
  preset: ThemePreset;
  tokens: ThemeTokens;
  overrides?: DeepPartial<ThemeTokens>;
  colorAdjust?: ColorAdjust;
  polarity?: Polarity;
  ornamentsEnabled?: boolean;
  includeBothPolarities?: boolean;
}

function buildOverrideSection(input: DesignMdInput): string {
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

function buildResponsiveSection(tokens: ThemeTokens): string {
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

/**
 * Compile an LLM-ready `DESIGN.md` combining authored intent, resolved tokens,
 * contrast metrics, component geometry, and explicit runtime overrides.
 *
 * @param input Preset, resolved tokens, and optional runtime override context.
 * @returns Complete Markdown specification document.
 */
export function compileDesignMd(input: DesignMdInput): string {
  const { preset, tokens } = input;
  const { aiDirectives } = preset;
  const spec = compactDesignSpec(tokens, {
    imageTreatment: preset.imageTreatment,
    ornament: preset.ornament,
    ornamentsEnabled: input.ornamentsEnabled ?? true,
  });
  const pair = input.includeBothPolarities ? resolvePolarityPair(tokens) : null;
  const colorTable = pair
    ? buildDualPaletteTable(pair.light, pair.dark)
    : buildPaletteTable(tokens);
  const contrast = pair
    ? buildDualContrastCallout(pair.light, pair.dark)
    : buildContrastCallout(tokens);
  const polarityLine = pair
    ? `**Text polarity:** Both (Light + Dark), authored as ${preset.polarity}.`
    : `**Text polarity:** ${input.polarity ?? preset.polarity} (authored as ${preset.polarity}).`;
  const polarityContract = pair ? `\n\n${POLARITY_CONTRACT}` : '';
  const bullets = (items: string[]): string => items.map((item) => `- ${item}`).join('\n');

  return `# ${preset.headline} - Design Specification

> ${preset.name} · ${preset.category} (${CATEGORY_FULL_NAMES[preset.category]}) · ${preset.era} · preset \`${preset.id}\`

## Vibe
${buildVibeSection(preset)}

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
${buildGeometryTable(spec)}

${buildGeometryNotes(spec)}

${buildTokenArchitectureSection(spec)}

## Interactive States
${buildStateTable(spec)}

### Toggle, Tab & Alert On/Off
${buildStatefulTable(spec)}

Hover, active and focus-visible rules must read from the generated state tokens. Force a
state with \`[data-state="on"]\` / \`[data-state="off"]\` on toggle, tab and alert elements.

## Surface Texture
- Shader: \`${tokens.texture.kind}\`
- Layer opacity: \`${tokens.texture.opacity}\`
- Pattern ink: \`${tokens.texture.color ?? tokens.colors.border}\`
- Pattern scale: \`${tokens.texture.scale ?? '12px'}\`
${
  tokens.surfaceMaterial &&
  (tokens.surfaceMaterial.backdropBlur !== 'none' ||
    tokens.surfaceMaterial.stageGradient !== 'none' ||
    tokens.surfaceMaterial.surfaceGradient !== 'none')
    ? `- Backdrop filter: \`${tokens.surfaceMaterial.backdropBlur}\`
- Stage gradient: \`${tokens.surfaceMaterial.stageGradient}\`
- Surface gradient: \`${tokens.surfaceMaterial.surfaceGradient}\`\n`
    : ''
}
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

${buildResponsiveSection(tokens)}

## Runtime Overrides
${buildOverrideSection(input)}
`;
}
