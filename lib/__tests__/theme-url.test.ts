import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  buildShareableThemeUrl,
  parseThemeUrlState,
  readWindowSearch,
  safeReplaceThemeUrl,
} from '@/lib/theme-url';

describe('theme URL parsing and shareable serialization', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('hydrates valid catalog presets, random seeds, modes, and ornament flags', () => {
    expect(parseThemeUrlState('?style=bauhaus&mode=dark&ornaments=off')).toEqual({
      presetId: 'bauhaus',
      randomSeed: null,
      polarity: 'dark',
      ornamentsEnabled: false,
    });

    expect(parseThemeUrlState('?style=random-abc123def0&mode=light&ornaments=on')).toEqual({
      presetId: 'random-abc123def0',
      randomSeed: 'abc123def0',
      polarity: 'light',
      ornamentsEnabled: true,
    });

    expect(parseThemeUrlState('?seed=XYZ9876543&ornaments=1')).toEqual({
      presetId: 'random-xyz9876543',
      randomSeed: 'xyz9876543',
      polarity: null,
      ornamentsEnabled: true,
    });
  });

  it.each([
    ['empty string', ''],
    ['unknown preset', '?style=nonexistent-preset'],
    ['malformed short seed', '?seed=abc'],
    ['invalid polarity and ornament', '?mode=sepia&ornaments=maybe'],
  ])('falls back cleanly to null fields for %s', (_label, search) => {
    expect(parseThemeUrlState(search)).toEqual({
      presetId: null,
      randomSeed: null,
      polarity: null,
      ornamentsEnabled: null,
    });
  });

  it('serializes shareable URLs without duplicating keys and preserves unrelated params', () => {
    const updated = buildShareableThemeUrl(
      'https://studio.example/preview?embed=1&style=old&seed=legacyseed&mode=light',
      {
        activePresetId: 'swiss',
        polarity: 'dark',
        ornamentsEnabled: false,
      },
    );
    const parsed = new URL(updated);
    expect(parsed.searchParams.get('embed')).toBe('1');
    expect(parsed.searchParams.getAll('style')).toEqual(['swiss']);
    expect(parsed.searchParams.has('seed')).toBe(false);
    expect(parsed.searchParams.get('mode')).toBe('dark');
    expect(parsed.searchParams.get('ornaments')).toBe('off');

    const randomRelative = buildShareableThemeUrl('/?foo=bar', {
      activePresetId: 'random-a1b2c3d4e5',
      randomSeed: 'a1b2c3d4e5',
      polarity: 'light',
      ornamentsEnabled: true,
    });
    expect(randomRelative).toBe('/?foo=bar&style=random-a1b2c3d4e5&mode=light&ornaments=on');
  });

  it('swallows SecurityError from history.replaceState and guards window search access', () => {
    vi.spyOn(window.history, 'replaceState').mockImplementation(() => {
      throw new DOMException('Blocked by sandboxed iframe', 'SecurityError');
    });

    expect(() =>
      safeReplaceThemeUrl({
        activePresetId: 'bauhaus',
        polarity: 'light',
        ornamentsEnabled: true,
      }),
    ).not.toThrow();
    expect(typeof readWindowSearch()).toBe('string');
  });

  it('handles opaque iframe origins like about:srcdoc and "null" without throwing', () => {
    expect(
      buildShareableThemeUrl('about:srcdoc', {
        activePresetId: 'bauhaus',
        polarity: 'dark',
        ornamentsEnabled: false,
      }),
    ).toBe('/?style=bauhaus&mode=dark&ornaments=off');

    expect(
      buildShareableThemeUrl('null', {
        activePresetId: 'swiss',
        polarity: 'light',
        ornamentsEnabled: true,
      }),
    ).toBe('/?style=swiss&mode=light&ornaments=on');

    expect(
      buildShareableThemeUrl('http://[::1', {
        activePresetId: 'swiss',
        polarity: 'light',
        ornamentsEnabled: true,
      }),
    ).toBe('/?style=swiss&mode=light&ornaments=on');

    const replaceSpy = vi.spyOn(window.history, 'replaceState').mockImplementation(() => {});
    safeReplaceThemeUrl({
      activePresetId: 'bauhaus',
      polarity: 'dark',
      ornamentsEnabled: false,
    });
    expect(replaceSpy).toHaveBeenCalledWith(
      window.history.state,
      '',
      '?style=bauhaus&mode=dark&ornaments=off',
    );
  });
});
