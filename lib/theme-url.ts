import { parseRandomSeed, RANDOM_ID_PREFIX } from '@/lib/random-theme';
import { findPresetById } from '@/styles/registry';
import type { Polarity } from '@/types/theme';

/** Query-serializable snapshot of active theme state. */
export interface ShareableThemeState {
  activePresetId: string;
  randomSeed?: string | null;
  polarity: Polarity;
  ornamentsEnabled: boolean;
}

/** Parsed theme parameters extracted safely from a URL search string. */
export interface ParsedThemeUrlState {
  presetId: string | null;
  randomSeed: string | null;
  polarity: Polarity | null;
  ornamentsEnabled: boolean | null;
}

const VALID_SEED_RE = /^[a-z0-9]{10}$/;

function parsePolarityParam(raw: string | null): Polarity | null {
  if (!raw) return null;
  const normalized = raw.trim().toLowerCase();
  if (normalized === 'light' || normalized === 'dark') return normalized;
  return null;
}

function parseOrnamentsParam(raw: string | null): boolean | null {
  if (!raw) return null;
  const normalized = raw.trim().toLowerCase();
  if (normalized === 'on' || normalized === 'true' || normalized === '1') return true;
  if (normalized === 'off' || normalized === 'false' || normalized === '0') return false;
  return null;
}

function normalizeSeedParam(raw: string | null): string | null {
  if (!raw) return null;
  const trimmed = raw.trim().toLowerCase();
  const fromPrefixed = parseRandomSeed(trimmed);
  if (fromPrefixed) return fromPrefixed;
  return VALID_SEED_RE.test(trimmed) ? trimmed : null;
}

function resolveRandomSeedFromState(state: ShareableThemeState): string | null {
  const fromExplicit = state.randomSeed ? normalizeSeedParam(state.randomSeed) : null;
  if (fromExplicit) return fromExplicit;
  return parseRandomSeed(state.activePresetId);
}

/**
 * Parse theme selection, random seed, polarity, and ornament flags from a URL search string.
 * Invalid, unknown, or malformed parameters resolve to null so callers can fall back safely.
 *
 * @param search Raw query string such as `window.location.search`.
 * @returns Normalized theme URL parameters.
 */
export function parseThemeUrlState(search: string): ParsedThemeUrlState {
  try {
    const query = search.startsWith('?') ? search.slice(1) : search;
    const params = new URLSearchParams(query);
    const styleParam = params.get('style')?.trim() ?? null;
    const seedParam = normalizeSeedParam(params.get('seed'));
    const randomSeed = (styleParam ? parseRandomSeed(styleParam) : null) ?? seedParam;
    const matchedPreset = !randomSeed && styleParam ? findPresetById(styleParam) : undefined;

    return {
      presetId: randomSeed
        ? `${RANDOM_ID_PREFIX}${randomSeed}`
        : matchedPreset
          ? matchedPreset.id
          : null,
      randomSeed,
      polarity: parsePolarityParam(params.get('mode')),
      ornamentsEnabled: parseOrnamentsParam(params.get('ornaments')),
    };
  } catch {
    return {
      presetId: null,
      randomSeed: null,
      polarity: null,
      ornamentsEnabled: null,
    };
  }
}

function applyThemeSearchParams(params: URLSearchParams, themeState: ShareableThemeState): void {
  const randomSeed = resolveRandomSeedFromState(themeState);
  params.delete('seed');
  if (randomSeed) {
    params.set('style', `${RANDOM_ID_PREFIX}${randomSeed}`);
  } else {
    params.set('style', themeState.activePresetId);
  }
  params.set('mode', themeState.polarity);
  params.set('ornaments', themeState.ornamentsEnabled ? 'on' : 'off');
}

function buildRelativeThemeQuery(search: string, themeState: ShareableThemeState): string {
  const query = search.startsWith('?') ? search.slice(1) : search;
  const params = new URLSearchParams(query);
  applyThemeSearchParams(params, themeState);
  const serialized = params.toString();
  return serialized ? `?${serialized}` : '';
}

function extractQueryFromString(raw: string): string {
  const qIndex = raw.indexOf('?');
  if (qIndex === -1) return '';
  const hashIndex = raw.indexOf('#', qIndex);
  return hashIndex === -1 ? raw.slice(qIndex + 1) : raw.slice(qIndex + 1, hashIndex);
}

/**
 * Build a shareable URL containing the active preset or random seed, polarity mode,
 * and ornament flag without duplicating existing query keys or throwing on opaque origins.
 *
 * @param baseUrl Base URL or path to serialize onto.
 * @param themeState Current in-memory theme state.
 * @returns Full URL string (or path+query if `baseUrl` was relative or opaque).
 */
export function buildShareableThemeUrl(baseUrl: string, themeState: ShareableThemeState): string {
  const trimmed = baseUrl.trim();
  if (!trimmed || trimmed === 'null' || /^(about|data|javascript|blob):/i.test(trimmed)) {
    return `/${buildRelativeThemeQuery(extractQueryFromString(trimmed), themeState)}`;
  }

  const isAbsolute = /^[a-z][a-z0-9+.-]*:\/\//i.test(trimmed);
  try {
    const url = new URL(trimmed, isAbsolute ? undefined : 'http://localhost');
    if (url.origin === 'null' || !url.pathname.startsWith('/')) {
      return `/${buildRelativeThemeQuery(url.search, themeState)}`;
    }
    applyThemeSearchParams(url.searchParams, themeState);
    return isAbsolute ? url.toString() : `${url.pathname}${url.search}${url.hash}`;
  } catch {
    return `/${buildRelativeThemeQuery(extractQueryFromString(trimmed), themeState)}`;
  }
}

/**
 * Safely read `window.location.search` in browser environments.
 *
 * @returns Current search string or empty string when unavailable.
 */
export function readWindowSearch(): string {
  if (typeof window === 'undefined') return '';
  try {
    return window.location.search ?? '';
  } catch {
    return '';
  }
}

/**
 * Synchronize the browser query string via `history.replaceState` using relative paths
 * and `URLSearchParams`, without throwing in sandboxed iframes or opaque origins.
 *
 * @param themeState Current in-memory theme state to reflect in the URL.
 */
export function safeReplaceThemeUrl(themeState: ShareableThemeState): void {
  if (typeof window === 'undefined') return;
  try {
    const currentSearch = readWindowSearch();
    const nextSearch = buildRelativeThemeQuery(currentSearch, themeState);
    if (!nextSearch || nextSearch === currentSearch) return;
    window.history.replaceState(window.history.state, '', nextSearch);
  } catch {
    // Ignore SecurityError and host-proxy restrictions inside sandboxed iframes.
  }
}
