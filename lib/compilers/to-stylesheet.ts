import { buildGoogleFontsUrl, extractGoogleFonts } from '@/lib/fonts/google-fonts';
import type { ImageTreatment, PresetOrnament, ThemeTokens } from '@/types/theme';
import { compactDesignSpec } from './compact-tokens';
import { hasOrnament } from './ornament-export';
import { resolvePolarityPair } from './polarity';
import { buildStylesheetBody } from './stylesheet-sections';
import { compactedVariableMap, serializeDeclarationBlock } from './to-css-vars';

const AUTHOR_BANNER = `/*!
 * Design Visualizer - Token Stylesheet
 * Author: Matteo Bosshard (m4tt3o) - [https://m4tt3o.dev](https://m4tt3o.dev)
 * GitHub: [https://github.com/HardBoss07](https://github.com/HardBoss07)
 * Repository: [https://github.com/HardBoss07/design-visualizer](https://github.com/HardBoss07/design-visualizer)
 * License: MIT License
 */`;

function buildDarkPolarityBlock(
  darkTokens: ThemeTokens,
  lightVars: Record<string, string>,
  referenceCss: string,
  treatment?: ImageTreatment,
  ornament?: PresetOrnament,
  ornamentsEnabled = true,
): string {
  const darkSpec = compactDesignSpec(darkTokens, {
    imageTreatment: treatment,
    ornament,
    ornamentsEnabled,
  });
  const darkVars = compactedVariableMap(darkSpec, referenceCss);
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
  const explicitBlock = serializeDeclarationBlock(changed, ':root[data-theme="dark"], :root.dark', [
    'color-scheme: dark;',
  ]);
  return `
/* Dark palette: follows the OS unless the page pins a theme. */
@media (prefers-color-scheme: dark) {
${indentedMedia}
}
${explicitBlock}
`;
}

/**
 * Compile a standalone `style.css` containing one compacted `:root` token block,
 * component rules wired to fallback chains, deduplicated state rules, and breakpoints.
 *
 * @param tokens Resolved theme tokens.
 * @param treatment Optional CC0 media image treatment rules.
 * @param ornament Optional preset ornament definition.
 * @param ornamentsEnabled Whether active ornament rules are included.
 * @param includeBothPolarities When true, emits both light and dark switching blocks.
 * @param includeGoogleFonts When true, emits `@import` for referenced Google Fonts.
 * @returns Standalone CSS stylesheet text.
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

  const body = buildStylesheetBody(tokens, baseTokens, spec, treatment, ornament, ornamentsEnabled);
  // Ornament SVG fills/strokes live in markup, not in `body`; include them so
  // preset palette variables they reference are not pruned from `:root`.
  const referenceCss =
    ornamentsEnabled && hasOrnament(ornament) ? `${body}\n${ornament.svgMarkup}` : body;
  const lightVars = compactedVariableMap(spec, referenceCss);
  const lightBlock = pair
    ? serializeDeclarationBlock(lightVars, ':root', ['color-scheme: light;'])
    : serializeDeclarationBlock(lightVars, ':root');
  const darkBlock = pair
    ? buildDarkPolarityBlock(
        pair.dark,
        lightVars,
        referenceCss,
        treatment,
        ornament,
        ornamentsEnabled,
      )
    : '';
  const fontImport = googleFontsUrl ? `\n@import url('${googleFontsUrl}');\n` : '';

  return `${AUTHOR_BANNER}
${fontImport}
/* 1. Tokens & Base Variables */
${lightBlock}
${darkBlock}
${body}`;
}
