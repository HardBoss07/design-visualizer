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
  saveSavedCustomThemes,
  saveStarredPresetIds,
  serializeSavedThemesBackup,
  toggleStarredPresetId,
} from '@/store/saved-themes';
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
}

/**
 * Manage starred preset IDs and saved custom theme snapshots persisted in `localStorage`.
 */
export function useSavedThemes(): SavedThemesController {
  const { state, preset, customizedTokens, tokens, loadSavedTheme } = useWorkbench();
  const [starredPresetIds, setStarredPresetIds] = useState<string[]>([]);
  const [savedCustomThemes, setSavedCustomThemes] = useState<SavedCustomTheme[]>([]);

  useEffect(() => {
    setStarredPresetIds(loadStarredPresetIds());
    setSavedCustomThemes(loadSavedCustomThemes());
  }, []);

  const isStarred = useCallback(
    (presetId: string) => starredPresetIds.includes(presetId),
    [starredPresetIds],
  );

  const toggleStar = useCallback((presetId: string) => {
    setStarredPresetIds((prev) => {
      const next = toggleStarredPresetId(prev, presetId);
      saveStarredPresetIds(next);
      return next;
    });
  }, []);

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
        saveSavedCustomThemes(next);
        return next;
      });
      return entry;
    },
    [customizedTokens, preset.id, preset.tokens, state.polarity, state.randomSeed, tokens],
  );

  const loadTheme = useCallback(
    (theme: SavedCustomTheme) => {
      loadSavedTheme(theme);
    },
    [loadSavedTheme],
  );

  const renameTheme = useCallback((id: string, nextName: string) => {
    setSavedCustomThemes((prev) => {
      const next = renameSavedCustomTheme(prev, id, nextName);
      saveSavedCustomThemes(next);
      return next;
    });
  }, []);

  const deleteTheme = useCallback((id: string) => {
    setSavedCustomThemes((prev) => {
      const next = deleteSavedCustomTheme(prev, id);
      saveSavedCustomThemes(next);
      return next;
    });
  }, []);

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
      saveStarredPresetIds(merged.starredPresetIds);
      saveSavedCustomThemes(merged.savedCustomThemes);
      return {
        ok: true,
        message: `Imported ${parsed.savedCustomThemes.length} custom theme${parsed.savedCustomThemes.length === 1 ? '' : 's'} and ${parsed.starredPresetIds.length} starred style${parsed.starredPresetIds.length === 1 ? '' : 's'}.`,
      };
    },
    [savedCustomThemes, starredPresetIds],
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
  };
}
