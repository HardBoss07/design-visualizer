import { GOOGLE_FONT_DEFS } from '@/lib/fonts/google-font-data';
import type { ThemeTypography } from '@/types/theme';

export type { GoogleFontDef } from '@/lib/fonts/google-font-data';
export { GOOGLE_FONT_DEFS };

/** Lowercase font family name to Next.js CSS custom property map. */
export const GOOGLE_FONT_VAR_MAP: Readonly<Record<string, string>> = Object.freeze(
  Object.fromEntries(
    GOOGLE_FONT_DEFS.map((def) => [def.family.toLowerCase(), `var(--font-${def.slug})`]),
  ),
);

const GOOGLE_FONT_BY_NAME = new Map(GOOGLE_FONT_DEFS.map((def) => [def.family.toLowerCase(), def]));

function splitFontStack(stack: string): string[] {
  return stack
    .split(',')
    .map((segment) =>
      segment
        .trim()
        .replace(/^['"]|['"]$/g, '')
        .trim(),
    )
    .filter(Boolean);
}

/**
 * Replace hosted Google Font family literals in a CSS font stack with their loaded
 * `var(--font-*)` preview variable while leaving fallback system fonts untouched.
 *
 * @param stack CSS font-family stack.
 * @returns Preview-ready CSS font-family list.
 */
export function resolvePreviewFontStack(stack: string): string {
  return stack
    .split(',')
    .map((segment) => {
      const raw = segment.trim();
      if (!raw) return raw;
      const family = raw.replace(/^['"]|['"]$/g, '').trim();
      const mapped = GOOGLE_FONT_VAR_MAP[family.toLowerCase()];
      return mapped ?? raw;
    })
    .join(', ');
}

/**
 * Extract sorted, deduplicated canonical Google Font family names referenced by a typography token set.
 *
 * @param typography Preset typography token group.
 * @returns Sorted list of Google Font family names.
 */
export function extractGoogleFonts(typography: ThemeTypography): string[] {
  const seen = new Set<string>();
  for (const stack of [typography.display, typography.body, typography.mono]) {
    for (const family of splitFontStack(stack)) {
      const def = GOOGLE_FONT_BY_NAME.get(family.toLowerCase());
      if (def) seen.add(def.family);
    }
  }
  return [...seen].sort((first, second) => first.localeCompare(second));
}

/**
 * Build a compact Google Fonts CSS2 stylesheet URL for the supplied family names.
 *
 * @param families Canonical Google Font family names.
 * @returns CSS2 URL string, or `null` when no known Google Fonts are present.
 */
export function buildGoogleFontsUrl(families: readonly string[]): string | null {
  if (families.length === 0) return null;
  const params = families
    .map((family) => {
      const def = GOOGLE_FONT_BY_NAME.get(family.toLowerCase());
      if (!def) return null;
      const weights = [...def.weights].join(';');
      return `family=${encodeURIComponent(def.family).replace(/%20/g, '+')}:wght@${weights}`;
    })
    .filter((value): value is string => value !== null);
  if (params.length === 0) return null;
  return `https://fonts.googleapis.com/css2?${params.join('&')}&display=swap`;
}

/**
 * Check whether a font family name is registered in the hosted Google Fonts catalog.
 *
 * @param family Font family name.
 * @returns True when registered as a Google Font.
 */
export function isGoogleFontFamily(family: string): boolean {
  return GOOGLE_FONT_BY_NAME.has(family.trim().toLowerCase());
}
