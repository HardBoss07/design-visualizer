import type { CSSProperties } from 'react';
import { buildGoogleFontsUrl, GOOGLE_FONT_DEFS } from './google-fonts';

/** Legacy font class hook retained for layout compatibility. */
export const GOOGLE_FONT_VARIABLE_CLASSES = '';

/** Inline CSS custom properties binding `--font-<slug>` variables to Google Font family names. */
export const GOOGLE_FONT_STYLE_VARS: CSSProperties = Object.fromEntries(
  GOOGLE_FONT_DEFS.map((def) => [`--font-${def.slug}`, `'${def.family}'`]),
) as CSSProperties;

const CHUNK_SIZE = 18;

/** Chunked Google Fonts CSS2 stylesheet URLs injected into the document head. */
export const GOOGLE_FONT_STYLESHEET_URLS: readonly string[] = (() => {
  const urls: string[] = [];
  for (let i = 0; i < GOOGLE_FONT_DEFS.length; i += CHUNK_SIZE) {
    const chunk = GOOGLE_FONT_DEFS.slice(i, i + CHUNK_SIZE).map((def) => def.family);
    const url = buildGoogleFontsUrl(chunk);
    if (url) urls.push(url);
  }
  return urls;
})();

export { GOOGLE_FONT_DEFS } from './google-fonts';
