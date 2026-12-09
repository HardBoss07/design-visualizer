'use client';

import type { ReactNode } from 'react';
import { SIDEBAR_MAX_WIDTH, SIDEBAR_MIN_WIDTH, useWorkbenchShell } from '@/hooks/useWorkbenchShell';
import { WorkbenchHeader } from './WorkbenchHeader';
import { WorkbenchSidebar } from './WorkbenchSidebar';

/**
 * Props for the top-level `WorkbenchShell` layout organism.
 */
export interface WorkbenchShellProps {
  /** Preview canvas rendered inside the main scrollable column. */
  children: ReactNode;
}

/**
 * Root two-column workbench layout uniting the fixed header, immune resizable sidebar, and preview stage.
 * @param props Preview stage children.
 * @returns Full-viewport workbench shell.
 */
export function WorkbenchShell({ children }: WorkbenchShellProps) {
  const {
    preset,
    state,
    overrideCount,
    mobileOpen,
    sidebarWidth,
    fullscreen,
    toggleMobileDrawer,
    closeMobileDrawer,
    onSidebarResizeStart,
    resetSidebarWidth,
    toggleFullscreen,
    exitFullscreen,
    toggleHighlightTargets,
    toggleTexture,
    resetWorkbench,
    generateRandomAesthetic,
  } = useWorkbenchShell();

  if (fullscreen) {
    return (
      <div
        className="relative h-dvh overflow-hidden bg-slate-950 text-slate-100"
        data-fullscreen="true"
      >
        <main className="h-dvh overflow-y-auto [&_[data-stage-status-bar]]:hidden">{children}</main>
        <button
          type="button"
          onClick={exitFullscreen}
          title="Exit fullscreen preview (Esc)"
          className="fixed right-3 bottom-3 z-50 rounded-full border border-white/20 bg-slate-900/90 px-3 py-1.5 font-mono text-[10px] font-bold tracking-wide text-slate-200 shadow-lg backdrop-blur transition hover:bg-slate-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300"
        >
          Exit fullscreen · Esc
        </button>
      </div>
    );
  }

  return (
    <div className="flex h-dvh min-h-dvh flex-col overflow-hidden bg-slate-950 text-slate-100">
      <WorkbenchHeader
        preset={preset}
        polarity={state.polarity}
        highlightTargets={state.highlightTargets}
        textureVisible={state.textureVisible}
        overrideCount={overrideCount}
        mobileOpen={mobileOpen}
        onToggleHighlightTargets={toggleHighlightTargets}
        onToggleTexture={toggleTexture}
        onResetAll={resetWorkbench}
        onToggleMobileDrawer={toggleMobileDrawer}
        onToggleFullscreen={toggleFullscreen}
      />

      <div className="relative flex min-h-0 flex-1">
        {mobileOpen ? (
          <button
            type="button"
            aria-label="Close inspector overlay"
            onClick={closeMobileDrawer}
            className="absolute inset-0 z-30 bg-slate-950/70 backdrop-blur-sm lg:hidden"
          />
        ) : null}

        <WorkbenchSidebar
          mobileOpen={mobileOpen}
          sidebarWidth={sidebarWidth}
          onGenerateRandomAesthetic={generateRandomAesthetic}
        />

        <div
          role="separator"
          aria-orientation="vertical"
          aria-label="Resize inspector sidebar"
          aria-valuenow={sidebarWidth}
          aria-valuemin={SIDEBAR_MIN_WIDTH}
          aria-valuemax={SIDEBAR_MAX_WIDTH}
          tabIndex={0}
          onPointerDown={onSidebarResizeStart}
          onDoubleClick={resetSidebarWidth}
          title="Drag to resize · double-click to reset"
          className="hidden w-1.5 shrink-0 cursor-col-resize touch-none bg-white/5 transition-colors hover:bg-sky-400/60 lg:block"
        />

        <main className="min-w-0 flex-1 overflow-y-auto">{children}</main>
      </div>
    </div>
  );
}
