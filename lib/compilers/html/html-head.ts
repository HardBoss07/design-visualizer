import { buildGoogleFontsUrl, extractGoogleFonts } from '@/lib/fonts/google-fonts';
import { compileStylesheet } from '../to-stylesheet';
import { escapeHtml } from './html-escape';
import { htmlLayoutCss } from './html-layout-css';
import type { HtmlCompileInput } from './html-types';

/** <head> with meta, Google Fonts and the complete compiled CSS. */
export function renderHead(input: HtmlCompileInput): string {
  const { preset, tokens, ornamentsEnabled } = input;
  const googleFontsUrl = buildGoogleFontsUrl(extractGoogleFonts(tokens.typography));
  const title = `${preset.name} - Design Visualizer Specimen`;
  const description = `${preset.headline} (${preset.era}). ${preset.subline}`;
  const stylesheet = compileStylesheet(
    tokens,
    preset.imageTreatment,
    preset.ornament,
    ornamentsEnabled,
    input.includeBothPolarities ?? false,
    false,
  );
  const fontLinks = googleFontsUrl
    ? [
        '    <link rel="preconnect" href="https://fonts.googleapis.com" />',
        '    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />',
        `    <link rel="stylesheet" href="${escapeHtml(googleFontsUrl)}" />`,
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
