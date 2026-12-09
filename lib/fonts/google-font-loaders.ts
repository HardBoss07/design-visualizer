import type { CSSProperties } from 'react';
import type { ThemeTypography } from '@/types/theme';
import { buildGoogleFontsUrl, extractGoogleFonts, GOOGLE_FONT_DEFS } from './google-fonts';

/** Font assets required to render one active typography token set. */
export interface GoogleFontLoadPlan {
  /** Canonical Google Font family names referenced by the stack. */
  families: string[];
  /** Single CSS2 stylesheet URL with `display=swap`, or `null` for system-only stacks. */
  stylesheetUrl: string | null;
  /** Scoped `--font-<slug>` custom properties binding stacks to loaded families. */
  styleVars: CSSProperties;
}

/**
 * Resolve the on-demand Google Font assets for a typography token set.
 *
 * @param typography Active preset typography.
 * @returns Families, stylesheet URL, and CSS variable bindings.
 */
export function buildGoogleFontLoadPlan(typography: ThemeTypography): GoogleFontLoadPlan {
  const families = extractGoogleFonts(typography);
  const styleVars: Record<string, string> = {};
  for (const def of GOOGLE_FONT_DEFS) {
    if (families.includes(def.family)) styleVars[`--font-${def.slug}`] = `'${def.family}'`;
  }
  return {
    families,
    stylesheetUrl: buildGoogleFontsUrl(families),
    styleVars: styleVars as CSSProperties,
  };
}
