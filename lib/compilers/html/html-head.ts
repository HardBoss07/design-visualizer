import { compileStylesheet } from '../to-stylesheet';
import { escapeHtml } from './html-escape';
import { htmlLayoutCss } from './html-layout-css';
import type { HtmlCompileInput } from './html-types';

const GENERIC_FAMILIES = new Set([
  'sans-serif',
  'serif',
  'monospace',
  'cursive',
  'fantasy',
  'system-ui',
  'ui-sans-serif',
  'ui-serif',
  'ui-monospace',
  'ui-rounded',
  'emoji',
  'math',
  'fangsong',
  '-apple-system',
  'blinkmacsystemfont',
  'segoe ui',
  'helvetica',
  'helvetica neue',
  'arial',
  'courier',
  'courier new',
  'georgia',
  'times',
  'times new roman',
  'verdana',
  'tahoma',
  'trebuchet ms',
]);

/** Extract real, named font families from every typography slot. */
export function googleFontFamilies(input: HtmlCompileInput): string[] {
  const { typography } = input.tokens;
  const seen = new Set<string>();
  for (const stack of [typography.display, typography.body, typography.mono]) {
    for (const segment of stack.split(',')) {
      const family = segment
        .trim()
        .replace(/^['"]|['"]$/g, '')
        .trim();
      if (!family) continue;
      if (GENERIC_FAMILIES.has(family.toLowerCase())) continue;
      seen.add(family);
    }
  }
  return [...seen];
}

export function googleFontsHref(families: readonly string[]): string | null {
  if (families.length === 0) return null;
  const params = families
    .map(
      (family) => `family=${encodeURIComponent(family).replace(/%20/g, '+')}:wght@400;500;600;700`,
    )
    .join('&');
  return `https://fonts.googleapis.com/css2?${params}&display=swap`;
}

/** <head> with meta, Google Fonts and the complete compiled CSS. */
export function renderHead(input: HtmlCompileInput): string {
  const { preset, tokens, ornamentsEnabled } = input;
  const families = googleFontFamilies(input);
  const href = googleFontsHref(families);
  const title = `${preset.name} - Design Visualizer Specimen`;
  const description = `${preset.headline} (${preset.era}). ${preset.subline}`;
  const stylesheet = compileStylesheet(
    tokens,
    preset.imageTreatment,
    preset.ornament,
    ornamentsEnabled,
    input.includeBothPolarities ?? false,
  );
  const fontLinks = href
    ? [
        '    <link rel="preconnect" href="https://fonts.googleapis.com" />',
        '    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />',
        `    <link rel="stylesheet" href="${escapeHtml(href)}" />`,
      ].join('\n')
    : '    <!-- No named Google Font families in this preset; system fallbacks apply. -->';

  return `  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="color-scheme" content="${input.includeBothPolarities ? 'light dark' : input.polarity}" />
    <meta name="description" content="${escapeHtml(description)}" />
    <meta name="generator" content="Design Visualizer" />
    <meta name="author" content="Matteo Bosshard (m4tt3o) - https://m4tt3o.dev" />
    <title>${escapeHtml(title)}</title>
${fontLinks}
    <style>
${stylesheet}
${htmlLayoutCss()}
    </style>
  </head>`;
}
