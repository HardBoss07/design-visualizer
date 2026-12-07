import { renderCoreSections } from './html/html-core-sections';
import { renderExtendedSections, renderOrnamentLayer } from './html/html-extended-sections';
import { renderHead } from './html/html-head';
import { sampleDataUriById } from './html/html-samples';
import { htmlInlineScript } from './html/html-script';
import type { HtmlCompileInput } from './html/html-types';
import { escapeAttr } from './html/html-escape';

export type { HtmlCompileInput } from './html/html-types';

/**
 * Compile a complete, self-contained HTML5 specimen.
 * Inlines the compiled style.css, Google Fonts, all preview sections, the
 * active image treatment and the opt-in ornament layer.
 */
export function compileHtmlDocument(input: HtmlCompileInput): string {
  const { preset, polarity, ornamentsEnabled } = input;
  const textureStyle = input.textureVisible === false ? ' style="display:none"' : '';
  const ornament = renderOrnamentLayer(input);

  return `<!DOCTYPE html>
<html lang="en" data-preset="${escapeAttr(preset.id)}" data-polarity="${escapeAttr(polarity)}" data-ornaments="${ornamentsEnabled ? 'on' : 'off'}">
${renderHead(input)}
  <body>
    <div class="ds-stage" data-polarity="${escapeAttr(polarity)}">
      <div class="ds-texture-layer" aria-hidden="true"${textureStyle}></div>
${ornament ? `${ornament}\n` : ''}      <main class="ds-canvas">
${renderCoreSections(input)}
${renderExtendedSections(input)}
      </main>
      <noscript><p style="padding:1rem;font-family:monospace">This specimen is fully styled without JavaScript; interactive controls need JavaScript enabled.</p></noscript>
    </div>
    <script>
${htmlInlineScript(sampleDataUriById())}
    </script>
  </body>
</html>
`;
}

export { compileStylesheet } from './to-stylesheet';
export { tokensToCssVars } from './to-css-vars';
export type { ThemePreset, ThemeTokens } from '@/types/theme';
