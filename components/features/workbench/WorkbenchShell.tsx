'use client';

import type { ReactNode } from 'react';
import { useWorkbenchShell } from '@/hooks/useWorkbenchShell';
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
 * Root two-column workbench layout uniting the fixed header, immune sidebar, and preview stage.
 * @param props Preview stage children.
 * @returns Full-viewport workbench shell.
 */
export function WorkbenchShell({ children }: WorkbenchShellProps) {
  const {
    preset,
    state,
    overrideCount,
    mobileOpen,
    toggleMobileDrawer,
    closeMobileDrawer,
    toggleHighlightTargets,
    toggleTexture,
    resetWorkbench,
    generateRandomAesthetic,
  } = useWorkbenchShell();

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
          onGenerateRandomAesthetic={generateRandomAesthetic}
        />

        <main className="min-w-0 flex-1 overflow-y-auto">{children}</main>
      </div>
    </div>
  );
}
