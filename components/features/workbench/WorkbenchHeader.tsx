'use client';

import { TinyButton } from '@/components/ui/TinyButton';
import { PRESET_COUNT } from '@/styles/registry';
import type { Polarity, ThemePreset } from '@/types/theme';

/**
 * Props for the top `WorkbenchHeader` toolbar organism.
 */
export interface WorkbenchHeaderProps {
  /** Active preset metadata. */
  preset: ThemePreset;
  /** Active polarity (`'light'` or `'dark'`). */
  polarity: Polarity;
  /** Whether inspectable stage targets are highlighted. */
  highlightTargets: boolean;
  /** Whether background texture/grain is visible. */
  textureVisible: boolean;
  /** Count of active token overrides. */
  overrideCount: number;
  /** Whether the mobile inspector drawer is open. */
  mobileOpen: boolean;
  /** Toggles target highlight mode. */
  onToggleHighlightTargets: () => void;
  /** Toggles texture visibility. */
  onToggleTexture: () => void;
  /** Resets all overrides and closes the mobile drawer. */
  onResetAll: () => void;
  /** Toggles the mobile inspector drawer. */
  onToggleMobileDrawer: () => void;
  /** Toggles preview-only fullscreen mode. */
  onToggleFullscreen: () => void;
  /** Restores the previous theme mutation. */
  onUndo: () => void;
  /** Reapplies the last undone theme mutation. */
  onRedo: () => void;
  /** Whether an undo snapshot is available. */
  canUndo: boolean;
  /** Whether a redo snapshot is available. */
  canRedo: boolean;
}

/**
 * Top immune header bar displaying active preset identity and global stage controls.
 * @param props Active preset info, stage toggles, override count, and drawer callbacks.
 * @returns Fixed-height dark workbench header.
 */
export function WorkbenchHeader({
  preset,
  polarity,
  highlightTargets,
  textureVisible,
  overrideCount,
  mobileOpen,
  onToggleHighlightTargets,
  onToggleTexture,
  onResetAll,
  onToggleMobileDrawer,
  onToggleFullscreen,
  onUndo,
  onRedo,
  canUndo,
  canRedo,
}: WorkbenchHeaderProps) {
  return (
    <header className="z-40 flex h-14 shrink-0 items-center gap-3 border-b border-white/10 bg-[#0a0e14] px-3 sm:px-4">
      <div className="flex items-center gap-2">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-sky-400 font-mono text-sm font-black text-slate-950">
          DV
        </span>
        <div className="hidden sm:block">
          <div className="text-xs font-bold tracking-[0.16em] uppercase">Design Visualizer</div>
          <div className="font-mono text-[9px] text-slate-500">
            {PRESET_COUNT} AESTHETICS · TOKEN ENGINE
          </div>
        </div>
      </div>

      <div className="mx-2 hidden h-7 w-px bg-white/10 sm:block" />

      <div className="min-w-0 flex-1">
        <div className="flex items-baseline gap-2">
          <span className="shrink-0 rounded bg-sky-400 px-1.5 py-0.5 font-mono text-[10px] font-bold whitespace-nowrap text-slate-950">
            {preset.id.startsWith('random-') ? 'RANDOM' : `${preset.number} / ${PRESET_COUNT}`}
          </span>
          <span className="truncate text-xs font-semibold text-slate-100 sm:text-sm">
            {preset.name}
          </span>
        </div>
        <div className="truncate font-mono text-[9px] text-slate-500">
          {preset.category} · {preset.era} · {polarity.toUpperCase()} POLARITY
        </div>
      </div>

      <div className="flex items-center gap-1.5">
        <TinyButton disabled={!canUndo} onClick={onUndo} title="Undo last theme edit (Ctrl+Z)">
          Undo
        </TinyButton>
        <TinyButton
          disabled={!canRedo}
          onClick={onRedo}
          title="Redo last theme edit (Ctrl+Y or Ctrl+Shift+Z)"
        >
          Redo
        </TinyButton>
        <TinyButton
          active={highlightTargets}
          pressed={highlightTargets}
          onClick={onToggleHighlightTargets}
          title="Highlight every inspectable stage target"
          ariaLabel="Toggle inspectable target highlights"
        >
          Targets
        </TinyButton>
        <TinyButton
          active={textureVisible}
          pressed={textureVisible}
          onClick={onToggleTexture}
          title="Toggle preview texture layer"
          ariaLabel="Toggle preview texture layer"
        >
          Grain
        </TinyButton>
        <TinyButton onClick={onResetAll} title="Reset all overrides">
          Reset {overrideCount > 0 ? `(${overrideCount})` : ''}
        </TinyButton>
        <button
          type="button"
          onClick={onToggleFullscreen}
          aria-label="Toggle fullscreen preview"
          title="Fullscreen preview (Esc to exit)"
          className="rounded-md border border-white/15 bg-white/5 px-2.5 py-1.5 text-xs font-semibold transition hover:bg-white/10"
        >
          <span aria-hidden="true">⛶</span>
          <span className="ml-1 hidden sm:inline">Fullscreen</span>
        </button>
        <button
          type="button"
          onClick={onToggleMobileDrawer}
          aria-label="Toggle inspector"
          aria-expanded={mobileOpen}
          className="rounded-md border border-white/15 bg-white/5 px-2.5 py-1.5 text-xs font-semibold lg:hidden"
        >
          {mobileOpen ? 'Close' : 'Inspector'}
        </button>
      </div>
    </header>
  );
}
