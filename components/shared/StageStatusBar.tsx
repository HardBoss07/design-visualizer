'use client';

import type { PreviewPageId } from '@/store/workbench-types';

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
              className={`rounded px-2 py-1 font-mono text-[10px] font-bold whitespace-nowrap transition ${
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
          onClick={onToggleInspectMode}
          aria-pressed={inspectMode}
          title={
            inspectMode
              ? 'Inspect mode is locked on - click to return to live preview'
              : 'Toggle Inspect mode, or hold Shift and click any stage element'
          }
          className={`rounded-md border px-2.5 py-1 font-mono text-[10px] font-bold tracking-wide whitespace-nowrap transition ${inspectButtonClass(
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
          className={`rounded-md border px-2.5 py-1 font-mono text-[10px] font-bold tracking-wide whitespace-nowrap transition ${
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
