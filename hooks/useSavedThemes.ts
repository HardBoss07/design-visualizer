'use client';

import { useCallback, useEffect, useState } from 'react';
import { computeTokenDiff } from '@/lib/url-codec';
import {
  createSavedCustomTheme,
  deleteSavedCustomTheme,
  loadSavedCustomThemes,
  loadStarredPresetIds,
  mergeSavedThemesBackup,
  parseSavedThemesBackup,
  renameSavedCustomTheme,
  type SavedCustomTheme,
  type StorageWriteResult,
  saveSavedCustomThemes,
  saveStarredPresetIds,
  serializeSavedThemesBackup,
  toggleStarredPresetId,
} from '@/store/saved-themes';
import {
  parseTokenGroupBackup,
  serializeTokenGroup,
  type TokenGroupKey,
  tokenGroupEntries,
} from '@/store/token-groups';
import { useWorkbench } from '@/store/workbench-context';

export interface SavedThemesController {
  starredPresetIds: string[];
  savedCustomThemes: SavedCustomTheme[];
  isStarred: (presetId: string) => boolean;
  toggleStar: (presetId: string) => void;
  saveCurrentTheme: (name: string) => SavedCustomTheme;
  loadTheme: (theme: SavedCustomTheme) => void;
  renameTheme: (id: string, nextName: string) => void;
  deleteTheme: (id: string) => void;
  exportBackupJson: () => string;
  importBackupJson: (rawJson: string) => { ok: boolean; message: string };
  /** Serializes one token group from the active resolved theme. */
  exportTokenGroupJson: (group: TokenGroupKey) => string;
  /** Applies an imported token group onto the active theme. */
  importTokenGroupJson: (rawJson: string) => { ok: boolean; message: string };
  /** Recoverable storage failure message, or null when writes succeed. */
  storageError: string | null;
  /** Dismisses the storage failure banner. */
  dismissStorageError: () => void;
}

/**
 * Manage starred preset IDs and saved custom theme snapshots persisted in `localStorage`.
 */
export function useSavedThemes(): SavedThemesController {
  const { state, preset, customizedTokens, tokens, loadSavedTheme, setOverride, toggleOrnaments } =
    useWorkbench();
  const [starredPresetIds, setStarredPresetIds] = useState<string[]>([]);
  const [savedCustomThemes, setSavedCustomThemes] = useState<SavedCustomTheme[]>([]);
  const [storageError, setStorageError] = useState<string | null>(null);

  const reportWrite = useCallback((result: StorageWriteResult) => {
    setStorageError(result.ok ? null : result.message);
  }, []);

  const dismissStorageError = useCallback(() => setStorageError(null), []);

  useEffect(() => {
    setStarredPresetIds(loadStarredPresetIds());
    setSavedCustomThemes(loadSavedCustomThemes());
  }, []);

  const isStarred = useCallback(
    (presetId: string) => starredPresetIds.includes(presetId),
    [starredPresetIds],
  );

  const toggleStar = useCallback(
    (presetId: string) => {
      setStarredPresetIds((prev) => {
        const next = toggleStarredPresetId(prev, presetId);
        reportWrite(saveStarredPresetIds(next));
        return next;
      });
    },
    [reportWrite],
  );

  const saveCurrentTheme = useCallback(
    (name: string): SavedCustomTheme => {
      const overrides = computeTokenDiff(preset.tokens, customizedTokens);
      const baseStyle = state.randomSeed ? `random-${state.randomSeed}` : preset.id;
      const entry = createSavedCustomTheme({
        name,
        baseStyle,
        polarity: state.polarity,
        overrides,
        tokens,
      });
      setSavedCustomThemes((prev) => {
        const next = [entry, ...prev];
        reportWrite(saveSavedCustomThemes(next));
        return next;
      });
      return entry;
    },
    [
      customizedTokens,
      preset.id,
      preset.tokens,
      reportWrite,
      state.polarity,
      state.randomSeed,
      tokens,
    ],
  );

  const loadTheme = useCallback(
    (theme: SavedCustomTheme) => {
      loadSavedTheme(theme);
    },
    [loadSavedTheme],
  );

  const renameTheme = useCallback(
    (id: string, nextName: string) => {
      setSavedCustomThemes((prev) => {
        const next = renameSavedCustomTheme(prev, id, nextName);
        reportWrite(saveSavedCustomThemes(next));
        return next;
      });
    },
    [reportWrite],
  );

  const deleteTheme = useCallback(
    (id: string) => {
      setSavedCustomThemes((prev) => {
        const next = deleteSavedCustomTheme(prev, id);
        reportWrite(saveSavedCustomThemes(next));
        return next;
      });
    },
    [reportWrite],
  );

  const exportBackupJson = useCallback(
    () => serializeSavedThemesBackup(starredPresetIds, savedCustomThemes),
    [starredPresetIds, savedCustomThemes],
  );

  const importBackupJson = useCallback(
    (rawJson: string): { ok: boolean; message: string } => {
      const parsed = parseSavedThemesBackup(rawJson);
      if (!parsed) {
        return { ok: false, message: 'Invalid saved themes JSON file.' };
      }
      const merged = mergeSavedThemesBackup(starredPresetIds, savedCustomThemes, parsed);
      setStarredPresetIds(merged.starredPresetIds);
      setSavedCustomThemes(merged.savedCustomThemes);
      const starredResult = saveStarredPresetIds(merged.starredPresetIds);
      const themesResult = saveSavedCustomThemes(merged.savedCustomThemes);
      reportWrite(!starredResult.ok ? starredResult : themesResult);
      return {
        ok: true,
        message: `Imported ${parsed.savedCustomThemes.length} custom theme${parsed.savedCustomThemes.length === 1 ? '' : 's'} and ${parsed.starredPresetIds.length} starred style${parsed.starredPresetIds.length === 1 ? '' : 's'}.`,
      };
    },
    [savedCustomThemes, starredPresetIds, reportWrite],
  );

  const exportTokenGroupJson = useCallback(
    (group: TokenGroupKey) =>
      serializeTokenGroup(group, customizedTokens, {
        ornamentsEnabled: state.ornamentsEnabled,
        ornament: preset.ornament,
      }),
    [customizedTokens, preset.ornament, state.ornamentsEnabled],
  );

  const importTokenGroupJson = useCallback(
    (rawJson: string): { ok: boolean; message: string } => {
      const backup = parseTokenGroupBackup(rawJson);
      if (!backup) {
        return { ok: false, message: 'Invalid token group JSON file.' };
      }
      if (backup.group === 'ornament') {
        const enabled = backup.ornament?.enabled ?? true;
        if (enabled !== state.ornamentsEnabled) toggleOrnaments();
        return {
          ok: true,
          message: `Ornament visibility ${enabled ? 'enabled' : 'disabled'}. Ornament art stays preset-bound.`,
        };
      }
      const entries = tokenGroupEntries(backup);
      if (entries.length === 0) {
        return { ok: false, message: 'Token group contained no applicable values.' };
      }
      for (const entry of entries) setOverride(entry.path, entry.value);
      return {
        ok: true,
        message: `Applied ${backup.group} tokens (${entries.length} group${entries.length === 1 ? '' : 's'}).`,
      };
    },
    [setOverride, state.ornamentsEnabled, toggleOrnaments],
  );

  return {
    starredPresetIds,
    savedCustomThemes,
    isStarred,
    toggleStar,
    saveCurrentTheme,
    loadTheme,
    renameTheme,
    deleteTheme,
    exportBackupJson,
    importBackupJson,
    exportTokenGroupJson,
    importTokenGroupJson,
    storageError,
    dismissStorageError,
  };
}
