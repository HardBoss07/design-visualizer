import type { AiDirectives, ThemePreset } from '@/types/theme';

/**
 * Extract a short display title prefix from a catalog preset name.
 *
 * @param preset Source preset.
 * @returns First two title words or preset headline.
 */
export function extractPresetTitleToken(preset: ThemePreset): string {
  const stripped = preset.name.replace(/^\s*\d+\.\s*/, '');
  const words = stripped.split(/[\s,·&/|-]+/).filter(Boolean);
  return words.slice(0, 2).join(' ') || preset.headline;
}

/**
 * Deduplicate and trim a list of motif tags.
 *
 * @param items Raw motif tag strings.
 * @returns Unique trimmed non-empty strings.
 */
export function collectUniqueMotifs(items: readonly string[]): string[] {
  const seen = new Set<string>();
  const result: string[] = [];
  for (const item of items) {
    const key = item.trim();
    if (!key || seen.has(key)) continue;
    seen.add(key);
    result.push(key);
  }
  return result;
}

/**
 * Synthesize AI implementation guidelines describing a five-source hybrid preset.
 *
 * @param palette Palette source preset.
 * @param type Typography source preset.
 * @param geometry Geometry source preset.
 * @param states Interaction-state source preset.
 * @param texture Texture source preset.
 * @param description Summary description of the synthesized remix.
 * @returns Structured AI coding directives.
 */
export function buildRemixedDirectives(
  palette: ThemePreset,
  type: ThemePreset,
  geometry: ThemePreset,
  states: ThemePreset,
  texture: ThemePreset,
  description: string,
): AiDirectives {
  const icon = type.iconStyle;
  return {
    vibe: `${description} Hold ${palette.tokens.colors.accentPrimary} as the only accent wash and keep it on small interactive surfaces.`,
    layoutRules: [
      `Frame the page with ${geometry.rulesLabel}.`,
      `Set display type in ${type.tokens.typography.display} and body copy in ${type.tokens.typography.body}.`,
      `Borrow the ${states.name} hover and active choreography at ${states.tokens.typography.transitionSpeed}.`,
      'Collapse to two columns at 1024px and one column at 640px with 44px touch targets.',
    ],
    doRules: [
      `Build surfaces from the ${palette.name} palette: page ${palette.tokens.colors.page}, surface ${palette.tokens.colors.surface}.`,
      `Keep the four-corner geometry from ${geometry.name} intact across every component.`,
      `Apply the ${texture.name} texture at ${texture.tokens.texture.opacity} opacity.`,
      `Use ${type.fontsLabel} and tabular numerics for metadata.`,
    ],
    dontRules: [
      'Do not import generic SaaS gradients, glass cards or default indigo.',
      'Do not flatten asymmetric four-corner radii to a single value.',
      `Do not use ${palette.tokens.colors.accentPrimary} as a large background wash.`,
      'Do not paint the ornament globally; scope it to the preset layer.',
    ],
    iconography: `Stroke ${icon.stroke}px with ${icon.cap} caps and ${icon.join} joins; ${icon.frame} framing${
      icon.glow === 'none' ? '' : ` and a ${icon.glow} glow`
    }.`,
  };
}
