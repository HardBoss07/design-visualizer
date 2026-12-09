'use client';

import type { PreviewPageId } from '@/store/workbench-types';
import { PRESETS } from '@/styles/registry';

const PREVIEW_PAGES: ReadonlyArray<{ id: PreviewPageId; label: string }> = [
  { id: 'specimen', label: 'Specimen' },
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'editorial', label: 'Editorial' },
  { id: 'landing', label: 'Landing' },
];

/**
 * Props for the sticky `StageStatusBar` molecule above the preview canvas.
 */
export interface StageStatusBarProps {
  /** Active preset ornament name displayed in the sticky bar title. */
  ornamentName: string;
  /** Currently selected preview page archetype. */
  activePreviewPage: PreviewPageId;
  /** Switches the active preview page archetype. */
  onSelectPreviewPage: (page: PreviewPageId) => void;
  /** Whether locked-on Inspect mode is active. */
  inspectMode: boolean;
  /** Whether the Shift key is currently held for temporary inspection. */
  isShiftHeld: boolean;
  /** Whether per-preset ornaments are enabled. */
  ornamentsEnabled: boolean;
  /** Toggles locked-on Inspect mode. */
  onToggleInspectMode: () => void;
  /** Toggles the side-by-side comparison pane. */
  onToggleComparison: () => void;
  /** Whether the side-by-side comparison pane is active. */
  comparisonEnabled: boolean;
  /** Catalog preset shown in the comparison pane. */
  comparisonPresetId: string;
  /** Switches the comparison preset. */
  onSelectComparePreset: (id: string) => void;
  /** Toggles stage ornaments visibility. */
  onToggleOrnaments: () => void;
}

function inspectButtonLabel(inspectMode: boolean, isShiftHeld: boolean): string {
  if (inspectMode) return 'Inspect: ON';
  if (isShiftHeld) return 'Inspect (Shift)';
  return 'Inspect: OFF (Shift+Click)';
}

function inspectButtonClass(inspectMode: boolean, isShiftHeld: boolean): string {
  if (inspectMode) {
    return 'border-amber-200 bg-amber-400 text-slate-950 shadow-[0_0_10px_rgba(251,191,36,0.4)]';
  }
  if (isShiftHeld) {
    return 'border-amber-300/60 bg-amber-400/20 text-amber-200';
  }
  return 'border-slate-500 bg-slate-900 text-slate-200 hover:bg-slate-800';
}

/**
 * Sticky top control bar inside the preview pane holding the page switcher, Inspect, and Ornaments toggles.
 * @param props Ornament label, preview page state, inspection flags, and toggle callbacks.
 * @returns Sticky toolbar bar.
 */
export function StageStatusBar({
  ornamentName,
  activePreviewPage,
  onSelectPreviewPage,
  inspectMode,
  isShiftHeld,
  ornamentsEnabled,
  onToggleInspectMode,
  onToggleComparison,
  comparisonEnabled,
  comparisonPresetId,
  onSelectComparePreset,
  onToggleOrnaments,
}: StageStatusBarProps) {
  return (
    <div
      data-stage-status-bar=""
      className="sticky top-0 z-30 flex shrink-0 flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-[#0a0e14]/95 px-3 py-1.5 backdrop-blur"
    >
      <span className="truncate font-mono text-[10px] font-bold tracking-[0.16em] text-slate-400 uppercase">
        Preview Stage · {ornamentName}
      </span>

      <div
        role="tablist"
        aria-label="Preview page archetype"
        className="flex items-center gap-1 rounded-md border border-white/10 bg-slate-900/90 p-0.5"
      >
        {PREVIEW_PAGES.map((page) => {
          const selected = activePreviewPage === page.id;
          return (
            <button
              key={page.id}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => onSelectPreviewPage(page.id)}
              className={`rounded px-2 py-1 font-mono text-[10px] font-bold whitespace-nowrap transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300 ${
                selected
                  ? 'bg-sky-400 text-slate-950'
                  : 'text-slate-300 hover:bg-white/10 hover:text-white'
              }`}
            >
              {page.label}
            </button>
          );
        })}
      </div>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={onToggleComparison}
          aria-pressed={comparisonEnabled}
          title="Compare the active theme with a baseline preset side by side"
          className={`rounded-md border px-2.5 py-1 font-mono text-[10px] font-bold tracking-wide whitespace-nowrap transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300 ${
            comparisonEnabled
              ? 'border-violet-300 bg-violet-400 text-slate-950'
              : 'border-slate-500 bg-slate-900 text-slate-200 hover:bg-slate-800'
          }`}
        >
          Compare: {comparisonEnabled ? 'ON' : 'OFF'}
        </button>
        {comparisonEnabled ? (
          <select
            value={comparisonPresetId}
            onChange={(event) => onSelectComparePreset(event.target.value)}
            aria-label="Comparison preset"
            className="h-7 max-w-40 rounded-md border border-slate-500 bg-slate-900 px-1.5 font-mono text-[10px] text-slate-200"
          >
            {PRESETS.map((item) => (
              <option key={item.id} value={item.id} className="bg-slate-900">
                {item.name}
              </option>
            ))}
          </select>
        ) : null}
        <button
          type="button"
          onClick={onToggleInspectMode}
          aria-pressed={inspectMode}
          aria-label="Toggle element inspection mode"
          title={
            inspectMode
              ? 'Inspect mode is locked on - click to return to live preview'
              : 'Toggle Inspect mode, or hold Shift and click any stage element'
          }
          className={`rounded-md border px-2.5 py-1 font-mono text-[10px] font-bold tracking-wide whitespace-nowrap transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300 ${inspectButtonClass(
            inspectMode,
            isShiftHeld,
          )}`}
        >
          {inspectButtonLabel(inspectMode, isShiftHeld)}
        </button>
        <button
          type="button"
          onClick={onToggleOrnaments}
          aria-pressed={ornamentsEnabled}
          className={`rounded-md border px-2.5 py-1 font-mono text-[10px] font-bold tracking-wide whitespace-nowrap transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300 ${
            ornamentsEnabled
              ? 'border-emerald-300 bg-emerald-400 text-slate-950'
              : 'border-slate-500 bg-slate-900 text-slate-200 hover:bg-slate-800'
          }`}
        >
          Ornaments: {ornamentsEnabled ? 'ON' : 'OFF'}
        </button>
      </div>
    </div>
  );
}
