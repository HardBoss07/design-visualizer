'use client';

import { useCallback, useEffect, useState } from 'react';
import { useWorkbench } from '@/store/workbench-context';

/**
 * State and handlers driving the outer workbench shell, mobile drawer, and keyboard preset cycling.
 */
export interface WorkbenchShellController {
  /** Currently active preset metadata. */
  preset: ReturnType<typeof useWorkbench>['preset'];
  /** Active workbench state. */
  state: ReturnType<typeof useWorkbench>['state'];
  /** Total number of active token overrides. */
  overrideCount: number;
  /** Whether the mobile inspector drawer is open. */
  mobileOpen: boolean;
  /** Toggles the mobile inspector drawer. */
  toggleMobileDrawer: () => void;
  /** Closes the mobile inspector drawer. */
  closeMobileDrawer: () => void;
  /** Toggles stage target highlights. */
  toggleHighlightTargets: () => void;
  /** Toggles stage grain/texture visibility. */
  toggleTexture: () => void;
  /** Resets all overrides and closes the mobile drawer. */
  resetWorkbench: () => void;
  /** Synthesizes a new hybrid random aesthetic. */
  generateRandomAesthetic: () => void;
}

/**
 * Encapsulates mobile drawer state, global Left/Right arrow keyboard shortcuts, and shell header actions.
 * @returns Controller state and memoized callbacks for `WorkbenchShell`.
 */
export function useWorkbenchShell(): WorkbenchShellController {
  const {
    preset,
    state,
    stepPreset,
    resetAll,
    toggleTexture,
    toggleHighlightTargets,
    overrideCount,
    generateRandomAesthetic,
  } = useWorkbench();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.repeat) return;
      const target = event.target as HTMLElement | null;
      if (target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)) return;
      if (event.key === 'ArrowLeft') stepPreset(-1);
      if (event.key === 'ArrowRight') stepPreset(1);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [stepPreset]);

  const toggleMobileDrawer = useCallback(() => {
    setMobileOpen((open) => !open);
  }, []);

  const closeMobileDrawer = useCallback(() => {
    setMobileOpen(false);
  }, []);

  const resetWorkbench = useCallback(() => {
    resetAll();
    setMobileOpen(false);
  }, [resetAll]);

  return {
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
  };
}
