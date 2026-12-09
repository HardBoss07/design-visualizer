import { isPlainObject } from '@/lib/merge-tokens';
import {
  buildShareableThemeUrl,
  readWindowSearch,
  type ShareableThemeState,
} from '@/lib/theme-url';
import type { DeepPartial, ThemeTokens } from '@/types/theme';

const HASH_KEY = 'd';
const FLAG_UNCOMPRESSED = 0x00;
const FLAG_DEFLATE_RAW = 0x01;
const FORMAT_VERSION = 0x02;
const SHARE_URL_SAFE_LENGTH = 2000;
const FORBIDDEN_KEYS = new Set(['__proto__', 'constructor', 'prototype']);

function valuesEqual(a: unknown, b: unknown): boolean {
  if (Object.is(a, b)) return true;
  if (Array.isArray(a) && Array.isArray(b)) {
    if (a.length !== b.length) return false;
    return a.every((item, index) => valuesEqual(item, b[index]));
  }
  return false;
}

/**
 * Compute a minimal recursive JSON diff containing only keys where `current` differs from `base`.
 *
 * @param base Baseline resolved token object.
 * @param current Customized token object.
 * @returns Sparse diff tree containing only modified leaves.
 */
export function computeTokenDiff<T extends object>(base: T, current: T): DeepPartial<T> {
  if (!isPlainObject(base) || !isPlainObject(current)) {
    return {} as DeepPartial<T>;
  }

  const diff: Record<string, unknown> = {};
  for (const key of Object.keys(current)) {
    if (FORBIDDEN_KEYS.has(key)) continue;
    const baseVal = base[key];
    const currentVal = current[key];

    if (isPlainObject(baseVal) && isPlainObject(currentVal)) {
      const childDiff = computeTokenDiff(baseVal, currentVal);
      if (Object.keys(childDiff).length > 0) {
        diff[key] = childDiff;
      }
    } else if (!valuesEqual(baseVal, currentVal) && currentVal !== undefined) {
      diff[key] = currentVal;
    }
  }

  return diff as DeepPartial<T>;
}

/**
 * Check whether a sparse token diff contains at least one modified key.
 */
export function hasTokenDiff(diff: unknown): boolean {
  return isPlainObject(diff) && Object.keys(diff).length > 0;
}

/**
 * Encode raw bytes as URL-safe Base64 (`base64url`) without padding.
 */
export function encodeBase64Url(bytes: Uint8Array): string {
  let binary = '';
  const chunkSize = 0x8000;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    const slice = bytes.subarray(i, i + chunkSize);
    binary += String.fromCharCode(...slice);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

/**
 * Decode a `base64url` string back into bytes, returning `null` if malformed.
 */
export function decodeBase64Url(encoded: string): Uint8Array | null {
  if (!encoded || !/^[A-Za-z0-9_-]+$/.test(encoded)) return null;
  try {
    const normalized = encoded.replace(/-/g, '+').replace(/_/g, '/');
    const padLength = (4 - (normalized.length % 4)) % 4;
    const padded = normalized + '='.repeat(padLength);
    const binary = atob(padded);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i += 1) {
      bytes[i] = binary.charCodeAt(i);
    }
    return bytes;
  } catch {
    return null;
  }
}

async function readStreamBytes(stream: ReadableStream<Uint8Array>): Promise<Uint8Array> {
  const reader = stream.getReader();
  const chunks: Uint8Array[] = [];
  let totalLength = 0;

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    if (value) {
      chunks.push(value);
      totalLength += value.length;
    }
  }

  const output = new Uint8Array(totalLength);
  let offset = 0;
  for (const chunk of chunks) {
    output.set(chunk, offset);
    offset += chunk.length;
  }
  return output;
}

async function deflateRaw(input: Uint8Array): Promise<Uint8Array | null> {
  if (typeof CompressionStream === 'undefined') return null;
  try {
    const stream = new CompressionStream('deflate-raw');
    const writer = stream.writable.getWriter();
    const copy = new Uint8Array(input.byteLength);
    copy.set(input);
    const writePromise = writer.write(copy).then(() => writer.close());
    const [compressed] = await Promise.all([readStreamBytes(stream.readable), writePromise]);
    return compressed;
  } catch {
    return null;
  }
}

async function inflateRaw(input: Uint8Array): Promise<Uint8Array | null> {
  if (typeof DecompressionStream === 'undefined') return null;
  try {
    const stream = new DecompressionStream('deflate-raw');
    const writer = stream.writable.getWriter();
    const copy = new Uint8Array(input.byteLength);
    copy.set(input);
    const writePromise = writer.write(copy).then(() => writer.close());
    const [decompressed] = await Promise.all([readStreamBytes(stream.readable), writePromise]);
    return decompressed;
  } catch {
    return null;
  }
}

function withVersion(flag: number, payload: Uint8Array): Uint8Array {
  const result = new Uint8Array(payload.length + 2);
  result[0] = FORMAT_VERSION;
  result[1] = flag;
  result.set(payload, 2);
  return result;
}

/** Whether the current environment exposes native deflate compression. */
export function isShareUrlCompressionAvailable(): boolean {
  return typeof CompressionStream !== 'undefined';
}

/**
 * Check whether a share URL needs a fallback warning.
 * True only when compression is unavailable and the URL exceeds the safe length.
 *
 * @param url Fully built shareable URL.
 * @returns True when the URL is likely to be truncated by chat apps or browsers.
 */
export function shouldWarnAboutShareUrlLength(url: string): boolean {
  return !isShareUrlCompressionAvailable() && url.length > SHARE_URL_SAFE_LENGTH;
}

function sanitizeParsedDiff(node: unknown): unknown {
  if (Array.isArray(node)) return node.map(sanitizeParsedDiff);
  if (!isPlainObject(node)) return node;
  const clean: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(node)) {
    if (FORBIDDEN_KEYS.has(key)) continue;
    clean[key] = sanitizeParsedDiff(value);
  }
  return clean;
}

/**
 * Compress a sparse token diff into a URL hash string (`#d=<base64url>`).
 * Returns an empty string when `diff` has no modified keys.
 */
export async function compressDiffToHash(diff: DeepPartial<ThemeTokens>): Promise<string> {
  if (!hasTokenDiff(diff)) return '';
  const json = JSON.stringify(diff);
  const utf8 = new TextEncoder().encode(json);
  const deflated = await deflateRaw(utf8);
  const bytes = deflated
    ? withVersion(FLAG_DEFLATE_RAW, deflated)
    : withVersion(FLAG_UNCOMPRESSED, utf8);
  return `#${HASH_KEY}=${encodeBase64Url(bytes)}`;
}

/**
 * Extract the raw `d` payload from a hash fragment such as `#d=...` or `#foo=1&d=...`.
 */
export function extractDiffPayloadFromHash(hash: string): string | null {
  if (!hash) return null;
  const stripped = hash.startsWith('#') ? hash.slice(1) : hash;
  if (!stripped) return null;
  if (stripped.startsWith(`${HASH_KEY}=`) && !stripped.includes('&')) {
    return stripped.slice(HASH_KEY.length + 1) || null;
  }
  try {
    const params = new URLSearchParams(stripped);
    return params.get(HASH_KEY);
  } catch {
    return null;
  }
}

/**
 * Decompress a `#d=<base64url>` hash fragment back into a sparse token diff object.
 * Fails gracefully by returning `null` for missing, invalid, or corrupted payloads.
 */
export async function decompressDiffFromHash(
  hash: string,
): Promise<DeepPartial<ThemeTokens> | null> {
  const payload = extractDiffPayloadFromHash(hash);
  if (!payload) return null;

  const bytes = decodeBase64Url(payload);
  if (!bytes || bytes.length < 2) return null;

  const versioned = bytes[0] === FORMAT_VERSION;
  if (versioned && bytes.length < 3) return null;
  const flag = versioned ? bytes[1] : bytes[0];
  const body = bytes.subarray(versioned ? 2 : 1);

  try {
    let rawJsonBytes: Uint8Array | null = null;
    if (flag === FLAG_DEFLATE_RAW) {
      rawJsonBytes = await inflateRaw(body);
    } else if (flag === FLAG_UNCOMPRESSED) {
      rawJsonBytes = body;
    } else if (!versioned) {
      rawJsonBytes = (await inflateRaw(bytes)) ?? bytes;
    }

    if (!rawJsonBytes || rawJsonBytes.length === 0) return null;
    const text = new TextDecoder('utf-8', { fatal: true }).decode(rawJsonBytes);
    const parsed: unknown = JSON.parse(text);
    if (!isPlainObject(parsed)) return null;
    return sanitizeParsedDiff(parsed) as DeepPartial<ThemeTokens>;
  } catch {
    return null;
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
