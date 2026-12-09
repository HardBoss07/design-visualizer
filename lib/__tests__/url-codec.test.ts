import { afterEach, describe, expect, it, vi } from 'vitest';
import { deepMerge } from '@/lib/merge-tokens';
import { generateRandomTheme } from '@/lib/random-theme';
import {
  buildFullShareableUrl,
  compressDiffToHash,
  computeTokenDiff,
  decodeBase64Url,
  decompressDiffFromHash,
  encodeBase64Url,
  extractDiffPayloadFromHash,
  hasTokenDiff,
  isShareUrlCompressionAvailable,
  shouldWarnAboutShareUrlLength,
} from '@/lib/url-codec';
import { getPresetById, PRESETS } from '@/styles/registry';

const SOLARPUNK = getPresetById('solarpunk');

describe('hybrid URL diff and deflate codec', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it('computes a minimal recursive diff and returns empty when unmodified', () => {
    expect(computeTokenDiff(SOLARPUNK.tokens, SOLARPUNK.tokens)).toEqual({});
    expect(hasTokenDiff({})).toBe(false);

    const customized = deepMerge(SOLARPUNK.tokens, {
      colors: { accentPrimary: '#112233' },
      geometry: {
        buttonSecondary: {
          radius: { tl: '3.5px' },
        },
      },
    });

    const diff = computeTokenDiff(SOLARPUNK.tokens, customized);
    expect(hasTokenDiff(diff)).toBe(true);
    expect(diff).toEqual({
      colors: { accentPrimary: '#112233' },
      geometry: {
        buttonSecondary: {
          radius: { tl: '3.5px' },
        },
      },
    });
  });

  it('round-trips a deflated diff hash with CompressionStream and base64url', async () => {
    const diff = {
      colors: { surface: '#101820', accentPrimary: '#ff5500' },
      geometry: {
        card: {
          radius: { tl: '18px', br: '4px' },
        },
      },
    };

    const hash = await compressDiffToHash(diff);
    expect(hash.startsWith('#d=')).toBe(true);
    expect(hash.slice(3)).toMatch(/^[A-Za-z0-9_-]+$/);

    const bytes = decodeBase64Url(hash.slice(3));
    expect(bytes?.[0]).toBe(0x02);
    expect([0x00, 0x01]).toContain(bytes?.[1]);

    const decoded = await decompressDiffFromHash(hash);
    expect(decoded).toEqual(diff);

    const merged = deepMerge(SOLARPUNK.tokens, decoded ?? {});
    expect(merged.colors.surface).toBe('#101820');
    expect(merged.geometry.card.radius.tl).toBe('18px');
    expect(merged.geometry.card.radius.tr).toBe(SOLARPUNK.tokens.geometry.card.radius.tr);
  });

  it('falls back cleanly when CompressionStream is unavailable', async () => {
    vi.stubGlobal('CompressionStream', undefined);
    vi.stubGlobal('DecompressionStream', undefined);

    const diff = { colors: { page: '#fafafa' } };
    const hash = await compressDiffToHash(diff);
    expect(hash.startsWith('#d=')).toBe(true);

    const decoded = await decompressDiffFromHash(hash);
    expect(decoded).toEqual(diff);
  });

  it('returns empty hash for empty diff and clean URL without hash', async () => {
    expect(await compressDiffToHash({})).toBe('');
    const cleanUrl = buildFullShareableUrl(
      'https://studio.example/?style=solarpunk#d=oldpayload',
      {
        activePresetId: 'solarpunk',
        polarity: 'light',
        ornamentsEnabled: true,
      },
      '',
    );
    expect(cleanUrl).toBe('https://studio.example/?style=solarpunk&mode=light&ornaments=on');
  });

  it('keeps ?style=random-<seed> intact while appending #d= hash diff', async () => {
    const randomPreset = generateRandomTheme(PRESETS, undefined, '7l314u2bxq');
    const modified = deepMerge(randomPreset.tokens, {
      colors: { textPrimary: '#010203' },
    });
    const diff = computeTokenDiff(randomPreset.tokens, modified);
    const hash = await compressDiffToHash(diff);

    const shareUrl = buildFullShareableUrl(
      'https://studio.example/',
      {
        activePresetId: randomPreset.id,
        randomSeed: '7l314u2bxq',
        polarity: randomPreset.polarity,
        ornamentsEnabled: true,
      },
      hash,
    );

    const parsed = new URL(shareUrl);
    expect(parsed.searchParams.get('style')).toBe('random-7l314u2bxq');
    expect(parsed.hash).toBe(hash);
    expect(await decompressDiffFromHash(parsed.hash)).toEqual({
      colors: { textPrimary: '#010203' },
    });
  });

  it('fails gracefully on invalid, corrupted, or non-object #d= hashes', async () => {
    expect(extractDiffPayloadFromHash('')).toBeNull();
    expect(extractDiffPayloadFromHash('#foo=bar')).toBeNull();
    expect(extractDiffPayloadFromHash('#d=abc123')).toBe('abc123');
    expect(decodeBase64Url('not valid base64!')).toBeNull();

    expect(await decompressDiffFromHash('')).toBeNull();
    expect(await decompressDiffFromHash('#d=!!!')).toBeNull();
    expect(await decompressDiffFromHash('#d=AAAA')).toBeNull();

    const badJsonBytes = new Uint8Array([0x00, ...new TextEncoder().encode('[1,2,3]')]);
    expect(await decompressDiffFromHash(`#d=${encodeBase64Url(badJsonBytes)}`)).toBeNull();
  });

  it('decodes legacy unversioned hashes and reports long uncompressed URLs', async () => {
    const legacyPayload = '{"colors":{"page":"#ffffff"}}';
    const legacyBytes = new Uint8Array([0x00, ...new TextEncoder().encode(legacyPayload)]);
    expect(await decompressDiffFromHash(`#d=${encodeBase64Url(legacyBytes)}`)).toEqual({
      colors: { page: '#ffffff' },
    });

    vi.stubGlobal('CompressionStream', undefined);
    expect(isShareUrlCompressionAvailable()).toBe(false);
    expect(shouldWarnAboutShareUrlLength('https://design.local/?style=brief')).toBe(false);
    expect(shouldWarnAboutShareUrlLength(`https://design.local/?d=${'a'.repeat(2000)}`)).toBe(true);

    const diff = { colors: { page: '#fafafa' } };
    const hash = await compressDiffToHash(diff);
    const bytes = decodeBase64Url(hash.slice(3));
    expect(bytes?.[0]).toBe(0x02);
    expect(bytes?.[1]).toBe(0x00);
    expect(await decompressDiffFromHash(hash)).toEqual(diff);
  });

  it('strips prototype-pollution keys during decompression', async () => {
    const payload = '{"colors":{"page":"#ffffff"},"__proto__":{"polluted":true}}';
    const bytes = new Uint8Array([0x00, ...new TextEncoder().encode(payload)]);
    const decoded = await decompressDiffFromHash(`#d=${encodeBase64Url(bytes)}`);

    expect(decoded).toEqual({ colors: { page: '#ffffff' } });
    if (!decoded) throw new Error('Expected decoded object');
    expect(Object.hasOwn(decoded, '__proto__')).toBe(false);
    expect(({} as { polluted?: boolean }).polluted).toBeUndefined();
  });
});
