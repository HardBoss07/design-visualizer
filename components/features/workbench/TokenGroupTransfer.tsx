'use client';

import { type ChangeEvent, useRef, useState } from 'react';
import { triggerBlobDownload } from '@/lib/export-options';
import type { TokenGroupKey } from '@/store/token-groups';

const GROUP_OPTIONS: readonly { key: TokenGroupKey; label: string }[] = [
  { key: 'colors', label: 'Colors' },
  { key: 'typography', label: 'Typography' },
  { key: 'geometry', label: 'Geometry' },
  { key: 'states', label: 'States' },
  { key: 'ornament', label: 'Ornament' },
];

export interface TokenGroupTransferProps {
  /** Serializes the selected token group from the active theme. */
  onExport: (group: TokenGroupKey) => string;
  /** Applies an imported token group onto the active theme. */
  onImport: (rawJson: string) => { ok: boolean; message: string };
}

/**
 * Compact export/import row for a single token group.
 * @returns Group selector, export and import buttons, and feedback line.
 */
export function TokenGroupTransfer({ onExport, onImport }: TokenGroupTransferProps) {
  const [group, setGroup] = useState<TokenGroupKey>('colors');
  const [feedback, setFeedback] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleExport = () => {
    const json = onExport(group);
    triggerBlobDownload(
      `design-visualizer-${group}-tokens.json`,
      new Blob([json], { type: 'application/json' }),
    );
    setFeedback(`Exported ${group} tokens.`);
  };

  const handleImportFile = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    try {
      setFeedback(onImport(await file.text()).message);
    } catch {
      setFeedback('Could not read selected token group JSON.');
    }
  };

  return (
    <div className="space-y-1">
      <div className="flex items-center gap-1">
        <select
          value={group}
          onChange={(event) => setGroup(event.target.value as TokenGroupKey)}
          aria-label="Token group"
          className="h-6 min-w-0 flex-1 rounded border border-white/15 bg-white/5 px-1 font-mono text-[9px] text-slate-200"
        >
          {GROUP_OPTIONS.map((option) => (
            <option key={option.key} value={option.key} className="bg-slate-900">
              {option.label}
            </option>
          ))}
        </select>
        <button
          type="button"
          onClick={handleExport}
          className="rounded border border-white/15 bg-white/5 px-2 py-1 font-mono text-[9px] font-semibold text-slate-200 transition hover:bg-white/10"
        >
          Export group
        </button>
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className="rounded border border-white/15 bg-white/5 px-2 py-1 font-mono text-[9px] font-semibold text-slate-200 transition hover:bg-white/10"
        >
          Import group
        </button>
        <input
          ref={fileInputRef}
          type="file"
          accept=".json,application/json"
          onChange={(event) => void handleImportFile(event)}
          aria-label="Import token group JSON"
          className="hidden"
        />
      </div>
      {feedback ? (
        <p className="rounded border border-sky-400/30 bg-sky-400/10 px-2 py-1 font-mono text-[9px] text-sky-200">
          {feedback}
        </p>
      ) : null}
    </div>
  );
}
