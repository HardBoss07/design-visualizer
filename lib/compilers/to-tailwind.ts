import { buildGoogleFontsUrl, extractGoogleFonts } from '@/lib/fonts/google-fonts';
import { shaderDeclarations } from '@/lib/shaders';
import type { PresetOrnament, ThemeTokens } from '@/types/theme';
import { compactDesignSpec } from './compact-tokens';
import type { CompactedDesignSpec } from './compactor/types';
import { resolvePolarityPair } from './polarity';
import { buildSharedTailwindUtilities } from './tailwind-shared-utilities';
import {
  buildTailwindGeometryVars,
  buildTailwindRootVars,
  buildTailwindThemeBlock,
  buildThemeTokenEntries,
} from './tailwind-theme';
import { buildComponentUtilities } from './tailwind-utilities';

const AUTHOR_BANNER = `/*!
 * Design Visualizer - Tailwind v4 Theme
 * Author: Matteo Bosshard (m4tt3o) - [https://m4tt3o.dev](https://m4tt3o.dev)
 * GitHub: [https://github.com/HardBoss07](https://github.com/HardBoss07)
 * Repository: [https://github.com/HardBoss07/design-visualizer](https://github.com/HardBoss07/design-visualizer)
 * License: MIT License
 */`;

function buildDarkPolaritySection(
  baseTokens: ThemeTokens,
  lightSpec: CompactedDesignSpec,
  darkTokens: ThemeTokens,
  ornament?: PresetOrnament,
  ornamentsEnabled = true,
): { variant: string; darkBlocks: string } {
  const darkSpec = compactDesignSpec(darkTokens, { ornament, ornamentsEnabled });
  const lightEntries = new Map(buildThemeTokenEntries(baseTokens, lightSpec));
  const darkEntries = new Map(buildThemeTokenEntries(darkTokens, darkSpec));
  const changed = [...darkEntries].filter(([name, value]) => lightEntries.get(name) !== value);
  for (const gradVar of ['--ds-stage-gradient', '--ds-surface-gradient'] as const) {
    const lightGrad = lightSpec.baseVars[gradVar];
    const darkGrad = darkSpec.baseVars[gradVar];
    if (darkGrad && darkGrad !== 'none' && darkGrad !== lightGrad) {
      changed.push([gradVar, darkGrad]);
    }
  }
  const declarations = changed.map(([name, value]) => `  ${name}: ${value};`).join('\n');
  const indentedMedia = declarations
    .split('\n')
    .map((line) => `  ${line}`)
    .join('\n');

  return {
    variant:
      '@custom-variant dark (&:where(.dark, .dark *, [data-theme="dark"], [data-theme="dark"] *));\n',
    darkBlocks: `
/* Dark palette: system preference unless a theme class is pinned. */
@media (prefers-color-scheme: dark) {
  :root:not([data-theme="light"]):not(.light) {
    color-scheme: dark;
${indentedMedia}
  }
}
:root[data-theme="dark"], :root.dark {
  color-scheme: dark;
${declarations}
}
`,
  };
}

/**
 * Compile a Tailwind CSS v4 `theme.css` file containing compacted `@theme` tokens,
 * non-theme `:root` aliases, `@utility` rules, and optional dual-polarity variants.
 *
 * @param tokens Resolved theme tokens.
 * @param ornament Optional preset ornament metadata.
 * @param ornamentsEnabled Whether active ornament variables are retained.
 * @param includeBothPolarities When true, emits `@custom-variant dark` and OS/theme dark rules.
 * @returns Standalone Tailwind v4 theme stylesheet.
 */
export function compileTailwind(
  tokens: ThemeTokens,
  ornament?: PresetOrnament,
  ornamentsEnabled = true,
  includeBothPolarities = false,
): string {
  const googleFontsUrl = buildGoogleFontsUrl(extractGoogleFonts(tokens.typography));
  const pair = includeBothPolarities ? resolvePolarityPair(tokens) : null;
  const baseTokens = pair?.light ?? tokens;
  const spec = compactDesignSpec(baseTokens, { ornament, ornamentsEnabled });
  const shader = shaderDeclarations(
    baseTokens.texture.kind,
    baseTokens.texture.color ?? baseTokens.colors.border,
    baseTokens.texture.scale,
  );

  const head = buildTailwindThemeBlock(baseTokens, spec);
  const body = `${buildComponentUtilities(spec)}\n\n${buildSharedTailwindUtilities(baseTokens, shader)}`;
  const { variant, darkBlocks } = pair
    ? buildDarkPolaritySection(baseTokens, spec, pair.dark, ornament, ornamentsEnabled)
    : { variant: '', darkBlocks: '' };
  const fontImport = googleFontsUrl ? `@import url('${googleFontsUrl}');\n` : '';

  return `${AUTHOR_BANNER}
${fontImport}@import 'tailwindcss';
${variant}
${head}

:root {
${buildTailwindGeometryVars(spec)}
${buildTailwindRootVars(spec, head + body)}
}
::selection {
  background-color: var(--ds-selection-bg);
  color: var(--ds-selection-text);
}
${darkBlocks}
${body}
`;
}
