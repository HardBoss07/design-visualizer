'use client';

import { type ChangeEvent, useRef, useState } from 'react';
import { triggerBlobDownload } from '@/lib/export-options';
import type { SavedCustomTheme } from '@/store/saved-themes';
import type { TokenGroupKey } from '@/store/token-groups';
import { TokenGroupTransfer } from './TokenGroupTransfer';

export interface SavedThemesPanelProps {
  themes: readonly SavedCustomTheme[];
  onLoad: (theme: SavedCustomTheme) => void;
  onRename: (id: string, nextName: string) => void;
  onDelete: (id: string) => void;
  onExportJson: () => string;
  onImportJson: (rawJson: string) => { ok: boolean; message: string };
  /** Serializes one token group from the active theme. */
  onExportTokenGroup?: (group: TokenGroupKey) => string;
  /** Applies an imported token group onto the active theme. */
  onImportTokenGroup?: (rawJson: string) => { ok: boolean; message: string };
  /** Recoverable `localStorage` failure message. */
  storageError?: string | null;
  /** Dismisses the storage failure banner. */
  onDismissStorageError?: () => void;
}

/**
 * Saved custom themes tab listing localStorage snapshots with swatch strips,
 * load/rename/delete actions, and JSON backup import/export.
 */
export function SavedThemesPanel({
  themes,
  onLoad,
  onRename,
  onDelete,
  onExportJson,
  onImportJson,
  onExportTokenGroup,
  onImportTokenGroup,
  storageError,
  onDismissStorageError,
}: SavedThemesPanelProps) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draftName, setDraftName] = useState('');
  const [feedback, setFeedback] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const startRename = (theme: SavedCustomTheme) => {
    setEditingId(theme.id);
    setDraftName(theme.name);
  };

  const commitRename = (id: string) => {
    if (draftName.trim()) {
      onRename(id, draftName.trim());
    }
    setEditingId(null);
    setDraftName('');
  };

  const handleExport = () => {
    const json = onExportJson();
    triggerBlobDownload(
      'design-visualizer-saved-themes.json',
      new Blob([json], { type: 'application/json' }),
    );
    setFeedback('Exported saved themes JSON.');
  };

  const handleImportFile = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    try {
      const text = await file.text();
      const result = onImportJson(text);
      setFeedback(result.message);
    } catch {
      setFeedback('Could not read selected JSON file.');
    }
  };

  return (
    <div className="space-y-2">
      {storageError ? (
        <div
          role="alert"
          className="flex items-start justify-between gap-2 rounded border border-rose-400/40 bg-rose-950/40 px-2 py-1.5 text-[10px] leading-snug text-rose-100"
        >
          <span>{storageError}</span>
          {onDismissStorageError ? (
            <button
              type="button"
              onClick={onDismissStorageError}
              aria-label="Dismiss storage warning"
              className="shrink-0 rounded px-1 font-mono text-[9px] font-bold text-rose-100 hover:bg-rose-400/20"
            >
              Dismiss
            </button>
          ) : null}
        </div>
      ) : null}

      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-[10px] text-slate-400">
          {themes.length} saved snapshot{themes.length === 1 ? '' : 's'}
        </span>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={handleExport}
            className="rounded border border-white/15 bg-white/5 px-2 py-1 font-mono text-[9px] font-semibold text-slate-200 transition hover:bg-white/10"
          >
            Export JSON
          </button>
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="rounded border border-white/15 bg-white/5 px-2 py-1 font-mono text-[9px] font-semibold text-slate-200 transition hover:bg-white/10"
          >
            Import JSON
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept=".json,application/json"
            onChange={(event) => void handleImportFile(event)}
            aria-label="Import saved themes JSON"
            className="hidden"
          />
        </div>
      </div>

      {onExportTokenGroup && onImportTokenGroup ? (
        <TokenGroupTransfer onExport={onExportTokenGroup} onImport={onImportTokenGroup} />
      ) : null}

      {feedback ? (
        <p className="rounded border border-sky-400/30 bg-sky-400/10 px-2 py-1 font-mono text-[10px] text-sky-200">
          {feedback}
        </p>
      ) : null}

      <div className="max-h-60 space-y-1.5 overflow-y-auto pr-1">
        {themes.length === 0 ? (
          <p className="rounded-lg border border-dashed border-white/10 px-3 py-4 text-center text-[11px] text-slate-500">
            No custom themes saved yet. Tune colors or corners and click Save Custom Theme.
          </p>
        ) : (
          themes.map((theme) => (
            <div
              key={theme.id}
              className="rounded-lg border border-white/10 bg-white/[0.03] p-2 transition hover:border-white/20"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0 flex-1">
                  {editingId === theme.id ? (
                    <form
                      onSubmit={(event) => {
                        event.preventDefault();
                        commitRename(theme.id);
                      }}
                      className="flex items-center gap-1"
                    >
                      <input
                        type="text"
                        value={draftName}
                        onChange={(event) => setDraftName(event.target.value)}
                        aria-label={`New name for ${theme.name}`}
                        className="min-w-0 flex-1 rounded border border-sky-400/60 bg-slate-950 px-1.5 py-0.5 text-[11px] text-slate-100 focus:outline-none"
                      />
                      <button
                        type="submit"
                        className="rounded bg-sky-400 px-1.5 py-0.5 font-mono text-[9px] font-bold text-slate-950"
                      >
                        Save
                      </button>
                    </form>
                  ) : (
                    <div className="truncate text-[11px] font-semibold text-slate-100">
                      {theme.name}
                    </div>
                  )}
                  <div className="mt-0.5 truncate font-mono text-[9px] text-slate-500">
                    {theme.baseStyle} · {theme.polarity}
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-1">
                  <button
                    type="button"
                    onClick={() => onLoad(theme)}
                    aria-label={`Load ${theme.name}`}
                    className="rounded border border-sky-400/50 bg-sky-400/15 px-1.5 py-0.5 font-mono text-[9px] font-bold text-sky-200 transition hover:bg-sky-400 hover:text-slate-950"
                  >
                    Load
                  </button>
                  <button
                    type="button"
                    onClick={() => startRename(theme)}
                    aria-label={`Rename ${theme.name}`}
                    className="rounded border border-white/15 bg-white/5 px-1.5 py-0.5 font-mono text-[9px] text-slate-300 transition hover:bg-white/10"
                  >
                    Rename
                  </button>
                  <button
                    type="button"
                    onClick={() => onDelete(theme.id)}
                    aria-label={`Delete ${theme.name}`}
                    className="rounded border border-rose-400/30 bg-rose-500/10 px-1.5 py-0.5 font-mono text-[9px] text-rose-300 transition hover:bg-rose-500/25"
                  >
                    Delete
                  </button>
                </div>
              </div>

              <div className="mt-2 flex h-2.5 overflow-hidden rounded border border-white/10">
                {(
                  [
                    { slot: 'page', hex: theme.previewSwatches[0] },
                    { slot: 'surface', hex: theme.previewSwatches[1] },
                    { slot: 'text', hex: theme.previewSwatches[2] },
                    { slot: 'primary', hex: theme.previewSwatches[3] },
                    { slot: 'accent', hex: theme.previewSwatches[4] },
                  ] as const
                ).map(({ slot, hex }) => (
                  <span
                    key={`${theme.id}-${slot}`}
                    title={hex}
                    className="flex-1"
                    style={{ backgroundColor: hex }}
                  />
                ))}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
