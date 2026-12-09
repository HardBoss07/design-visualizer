import { isPlainObject } from '@/lib/merge-tokens';
import type { DeepPartial, ThemeTokens } from '@/types/theme';
import { decodeBase64Url, encodeBase64Url } from './base64';
import { deflateRaw, inflateRaw, withVersion } from './compression';
import {
  FLAG_DEFLATE_RAW,
  FLAG_UNCOMPRESSED,
  FORBIDDEN_KEYS,
  FORMAT_VERSION,
  HASH_KEY,
} from './constants';
import { hasTokenDiff } from './diff';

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
