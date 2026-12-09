import {
  buildShareableThemeUrl,
  readWindowSearch,
  type ShareableThemeState,
} from '@/lib/theme-url';

/**
 * Resolve the current page location as a base URL safe to append query params to.
 * Falls back to a search-only relative path inside opaque or sandboxed origins.
 */
export function readBaseLocationHref(): string {
  if (typeof window === 'undefined') return '/';
  try {
    const origin = window.location.origin;
    const href = window.location.href;
    if (!href || origin === 'null' || /^(about|data|javascript|blob):/i.test(href)) {
      const search = readWindowSearch();
      return search ? `/${search}` : '/';
    }
    return href;
  } catch {
    return '/';
  }
}

/**
 * Build a complete shareable URL combining query parameters (`?style=...&mode=...&ornaments=...`)
 * with an optional compressed diff hash (`#d=<base64url>`).
 */
export function buildFullShareableUrl(
  baseUrl: string,
  themeState: ShareableThemeState,
  diffHash: string,
): string {
  const baseWithQuery = buildShareableThemeUrl(baseUrl, themeState);
  const hashIndex = baseWithQuery.indexOf('#');
  const withoutHash = hashIndex === -1 ? baseWithQuery : baseWithQuery.slice(0, hashIndex);
  if (!diffHash) return withoutHash;
  const normalizedHash = diffHash.startsWith('#') ? diffHash : `#${diffHash}`;
  return `${withoutHash}${normalizedHash}`;
}

/**
 * Safely read `window.location.hash` in browser environments.
 */
export function readWindowHash(): string {
  if (typeof window === 'undefined') return '';
  try {
    return window.location.hash ?? '';
  } catch {
    return '';
  }
}

/**
 * Synchronize both query parameters and `#d=` diff hash via `history.replaceState`
 * without throwing inside sandboxed iframes or opaque origins.
 */
export function safeReplaceThemeUrlWithHash(
  themeState: ShareableThemeState,
  diffHash: string,
): void {
  if (typeof window === 'undefined') return;
  try {
    const currentSearch = readWindowSearch();
    const currentHash = readWindowHash();
    const full = buildFullShareableUrl(`/${currentSearch}`, themeState, diffHash);
    const nextRelative = full.startsWith('/') ? full.slice(1) : full;
    const nextUrl = nextRelative.startsWith('?') ? nextRelative : `?${nextRelative}`;
    const currentRelative = `${currentSearch}${currentHash}`;
    if (nextUrl === currentRelative) return;
    window.history.replaceState(window.history.state, '', nextUrl);
  } catch {
    // Ignore SecurityError and host-proxy restrictions inside sandboxed iframes.
  }
}
