import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  createSavedCustomTheme,
  deleteSavedCustomTheme,
  extractPreviewSwatches,
  loadSavedCustomThemes,
  loadStarredPresetIds,
  mergeSavedThemesBackup,
  parseSavedThemesBackup,
  renameSavedCustomTheme,
  saveSavedCustomThemes,
  saveStarredPresetIds,
  serializeSavedThemesBackup,
  toggleStarredPresetId,
} from '@/store/saved-themes';
import {
  parseTokenGroupBackup,
  serializeTokenGroup,
  tokenGroupEntries,
} from '@/store/token-groups';
import { getPresetById } from '@/styles/registry';

const SOLARPUNK = getPresetById('solarpunk');

describe('saved themes localStorage store', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('reports quota and security write failures without throwing', () => {
    const setItem = vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new DOMException('Storage full', 'QuotaExceededError');
    });

    const quotaResult = saveSavedCustomThemes([]);
    expect(quotaResult).toMatchObject({ ok: false, error: 'quota' });
    expect(quotaResult.message).toMatch(/JSON backup/i);

    setItem.mockImplementation(() => {
      throw new DOMException('Storage blocked', 'SecurityError');
    });
    const securityResult = saveStarredPresetIds([]);
    expect(securityResult).toMatchObject({ ok: false, error: 'security' });
    expect(securityResult.message).toMatch(/blocked/i);
  });

  it('persists starred preset IDs and toggles cleanly', () => {
    let starred = toggleStarredPresetId([], 'solarpunk');
    starred = toggleStarredPresetId(starred, 'bauhaus');
    saveStarredPresetIds(starred);

    expect(loadStarredPresetIds()).toEqual(['solarpunk', 'bauhaus']);

    starred = toggleStarredPresetId(starred, 'solarpunk');
    saveStarredPresetIds(starred);
    expect(loadStarredPresetIds()).toEqual(['bauhaus']);
  });

  it('creates, renames, deletes, and persists custom theme snapshots', () => {
    const entry = createSavedCustomTheme({
      name: 'Warm Solarpunk',
      baseStyle: 'solarpunk',
      polarity: 'dark',
      overrides: { colors: { accentPrimary: '#ff6600' } },
      tokens: SOLARPUNK.tokens,
    });

    expect(entry.previewSwatches).toEqual(extractPreviewSwatches(SOLARPUNK.tokens));
    saveSavedCustomThemes([entry]);
    expect(loadSavedCustomThemes()).toHaveLength(1);

    const renamed = renameSavedCustomTheme(loadSavedCustomThemes(), entry.id, 'Solar Midnight');
    saveSavedCustomThemes(renamed);
    expect(loadSavedCustomThemes()[0]?.name).toBe('Solar Midnight');

    const deleted = deleteSavedCustomTheme(loadSavedCustomThemes(), entry.id);
    saveSavedCustomThemes(deleted);
    expect(loadSavedCustomThemes()).toEqual([]);
  });

  it('exports and imports JSON backups while rejecting malformed JSON', () => {
    const entry = createSavedCustomTheme({
      name: 'Studio Backup',
      baseStyle: 'random-7l314u2bxq',
      polarity: 'light',
      overrides: { geometry: { card: { borderWidth: '2px' } } },
      tokens: SOLARPUNK.tokens,
    });

    const json = serializeSavedThemesBackup(['bauhaus'], [entry]);
    const parsed = parseSavedThemesBackup(json);
    expect(parsed).not.toBeNull();
    expect(parsed?.starredPresetIds).toEqual(['bauhaus']);
    expect(parsed?.savedCustomThemes[0]?.name).toBe('Studio Backup');

    if (!parsed) throw new Error('Expected parsed backup');
    const merged = mergeSavedThemesBackup(['swiss'], [], parsed);
    expect(merged.starredPresetIds).toEqual(['swiss', 'bauhaus']);
    expect(merged.savedCustomThemes).toHaveLength(1);

    expect(parseSavedThemesBackup('{invalid')).toBeNull();
    expect(parseSavedThemesBackup('{"foo":"bar"}')).toBeNull();
  });

  it('round-trips single token groups and rejects unsafe payloads', () => {
    const context = { ornamentsEnabled: true, ornament: SOLARPUNK.ornament };

    const colors = parseTokenGroupBackup(serializeTokenGroup('colors', SOLARPUNK.tokens, context));
    expect(colors?.group).toBe('colors');
    expect(tokenGroupEntries(colors as NonNullable<typeof colors>)).toEqual([
      { path: ['colors'], value: SOLARPUNK.tokens.colors },
    ]);

    const states = parseTokenGroupBackup(serializeTokenGroup('states', SOLARPUNK.tokens, context));
    const stateEntries = tokenGroupEntries(states as NonNullable<typeof states>);
    expect(stateEntries).toHaveLength(8);
    expect(stateEntries[0]?.path).toEqual(['geometry', 'card', 'states']);

    const ornament = parseTokenGroupBackup(
      serializeTokenGroup('ornament', SOLARPUNK.tokens, context),
    );
    expect(ornament?.ornament).toMatchObject({ enabled: true, name: SOLARPUNK.ornament.name });

    const envelope =
      '{"kind":"design-visualizer-token-group","version":1,"group":"colors","tokens":';
    expect(parseTokenGroupBackup(`${envelope}{"geometry":{}}}`)).toBeNull();
    expect(parseTokenGroupBackup(`${envelope}{"colors":{"page":42}}}`)).toBeNull();
    expect(parseTokenGroupBackup(`${envelope}{"colors":{"__proto__":{"x":"y"}}}}`)).toBeNull();
    expect(parseTokenGroupBackup('{invalid')).toBeNull();
  });
});
