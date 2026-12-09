'use client';

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from 'react';
import { useWorkbench } from '@/store/workbench-context';

/** `localStorage` key holding the persisted desktop sidebar width. */
export const SIDEBAR_WIDTH_STORAGE_KEY = 'dv:sidebar-width:v1';
/** Minimum draggable sidebar width in pixels. */
export const SIDEBAR_MIN_WIDTH = 280;
/** Maximum draggable sidebar width in pixels. */
export const SIDEBAR_MAX_WIDTH = 560;
/** Default sidebar width in pixels. */
export const SIDEBAR_DEFAULT_WIDTH = 390;

function clampSidebarWidth(width: number): number {
  return Math.min(SIDEBAR_MAX_WIDTH, Math.max(SIDEBAR_MIN_WIDTH, Math.round(width)));
}

function readStoredSidebarWidth(): number {
  if (typeof window === 'undefined') return SIDEBAR_DEFAULT_WIDTH;
  try {
    const raw = window.localStorage.getItem(SIDEBAR_WIDTH_STORAGE_KEY);
    const parsed = raw === null ? Number.NaN : Number.parseInt(raw, 10);
    return Number.isFinite(parsed) ? clampSidebarWidth(parsed) : SIDEBAR_DEFAULT_WIDTH;
  } catch {
    return SIDEBAR_DEFAULT_WIDTH;
  }
}

function persistSidebarWidth(width: number): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(SIDEBAR_WIDTH_STORAGE_KEY, String(width));
  } catch {
    // Ignore storage quota or private-browsing errors.
  }
}

/**
 * State and handlers driving the outer workbench shell, sidebar resizer, mobile drawer, fullscreen preview, and keyboard preset cycling.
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
  /** Persisted desktop sidebar width in pixels. */
  sidebarWidth: number;
  /** Whether the preview-only fullscreen mode is active. */
  fullscreen: boolean;
  /** Toggles the mobile inspector drawer. */
  toggleMobileDrawer: () => void;
  /** Closes the mobile inspector drawer. */
  closeMobileDrawer: () => void;
  /** Starts a pointer drag on the sidebar resize handle. */
  onSidebarResizeStart: (event: ReactPointerEvent<HTMLElement>) => void;
  /** Resets the sidebar to its default width and persists it. */
  resetSidebarWidth: () => void;
  /** Toggles preview-only fullscreen mode. */
  toggleFullscreen: () => void;
  /** Exits preview-only fullscreen mode. */
  exitFullscreen: () => void;
  /** Toggles stage target highlights. */
  toggleHighlightTargets: () => void;
  /** Toggles stage grain/texture visibility. */
  toggleTexture: () => void;
  /** Resets all overrides and closes the mobile drawer. */
  resetWorkbench: () => void;
  /** Synthesizes a new hybrid random aesthetic. */
  generateRandomAesthetic: () => void;
  /** Restores the previous theme mutation. */
  undo: () => void;
  /** Reapplies the last undone theme mutation. */
  redo: () => void;
  /** Whether an undo snapshot is available. */
  canUndo: boolean;
  /** Whether a redo snapshot is available. */
  canRedo: boolean;
}

/**
 * Encapsulates mobile drawer state, resizable sidebar, fullscreen preview, keyboard shortcuts, and shell header actions.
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
    undo,
    redo,
    canUndo,
    canRedo,
  } = useWorkbench();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [sidebarWidth, setSidebarWidth] = useState(SIDEBAR_DEFAULT_WIDTH);
  const [fullscreen, setFullscreen] = useState(false);
  const sidebarWidthRef = useRef(sidebarWidth);

  useEffect(() => {
    setSidebarWidth(readStoredSidebarWidth());
  }, []);

  useEffect(() => {
    sidebarWidthRef.current = sidebarWidth;
  }, [sidebarWidth]);

  useEffect(() => {
    if (!fullscreen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      const target = event.target as HTMLElement | null;
      if (target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)) return;
      setFullscreen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [fullscreen]);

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

  const onSidebarResizeStart = useCallback((event: ReactPointerEvent<HTMLElement>) => {
    event.preventDefault();
    const startX = event.clientX;
    const startWidth = sidebarWidthRef.current;
    const onPointerMove = (moveEvent: PointerEvent) => {
      const next = clampSidebarWidth(startWidth + moveEvent.clientX - startX);
      sidebarWidthRef.current = next;
      setSidebarWidth(next);
    };
    const onPointerUp = () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      persistSidebarWidth(sidebarWidthRef.current);
    };
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
  }, []);

  const resetSidebarWidth = useCallback(() => {
    sidebarWidthRef.current = SIDEBAR_DEFAULT_WIDTH;
    setSidebarWidth(SIDEBAR_DEFAULT_WIDTH);
    persistSidebarWidth(SIDEBAR_DEFAULT_WIDTH);
  }, []);

  const toggleFullscreen = useCallback(() => {
    setFullscreen((active) => !active);
    setMobileOpen(false);
  }, []);

  const exitFullscreen = useCallback(() => {
    setFullscreen(false);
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
    undo,
    redo,
    canUndo,
    canRedo,
  };
}
