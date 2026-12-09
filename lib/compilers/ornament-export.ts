import type { PresetOrnament } from '@/types/theme';

/**
 * Check whether an ornament specification contains renderable SVG markup.
 *
 * @param ornament Optional preset ornament configuration.
 * @returns True when the ornament has an active ID and non-empty SVG markup.
 */
export function hasOrnament(ornament: PresetOrnament | undefined): ornament is PresetOrnament {
  return Boolean(ornament && ornament.id !== 'none' && ornament.svgMarkup);
}

/** Trim indentation and collapse blank lines without changing CSS semantics. */
function compactCss(css: string): string {
  return css
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
    .join('\n');
}

/** Dedicated DESIGN.md section with verbatim CSS and inline SVG geometry. */
export function ornamentDesignSection(
  ornament: PresetOrnament | undefined,
  ornamentsEnabled: boolean,
): string {
  if (!hasOrnament(ornament)) return '';
  const status = ornamentsEnabled
    ? 'Enabled in this export.'
    : 'Currently toggled off in the workbench; opt in by mounting the layer and setting `ornamentsEnabled = true`.';
  return `## Signature Ornament & Micro-Ornament

- **Name:** ${ornament.name}
- **Placement:** \`${ornament.placement}\`
- **Rationale:** ${ornament.description}
- **Export status:** ${status}

This decoration is opt-in and per-preset only. Never apply it globally to other presets.
Render it through a dedicated \`.dv-ornament[data-ornament="${ornament.id}"]\` layer when
\`ornamentsEnabled === true\`; otherwise omit the markup entirely.

### CSS implementation

\`\`\`css
${compactCss(ornament.cssRules)}
\`\`\`

### Inline SVG (verbatim)

\`\`\`svg
${ornament.svgMarkup}
\`\`\`
`;
}

/** Standalone .dv-ornament rules, or a clearly labelled opt-in block. */
export function ornamentCssBlock(
  ornament: PresetOrnament | undefined,
  ornamentsEnabled: boolean,
): string {
  if (!hasOrnament(ornament)) {
    return '/* Signature ornament: none for this preset. */';
  }
  if (ornamentsEnabled) {
    return `/* Signature ornament: ${ornament.name} (opt-in, data-ornament="${ornament.id}") */
${ornament.cssRules}`;
  }
  return `/* Signature ornament: ${ornament.name} (TOGGLED OFF - opt-in block)
   Mount <PresetOrnamentLayer /> and enable ornaments to activate these rules.
${ornament.cssRules
  .split('\n')
  .map((line) => `   ${line}`)
  .join('\n')}
*/`;
}
