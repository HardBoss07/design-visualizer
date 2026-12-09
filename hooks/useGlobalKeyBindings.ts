'use client';

import { type Dispatch, useEffect } from 'react';
import type { WorkbenchAction } from '@/store/workbench-types';

/**
 * Track Shift key state and route Ctrl/Cmd+Z, Shift+Z, and Y to undo/redo.
 */
export function useGlobalKeyBindings(dispatch: Dispatch<WorkbenchAction>) {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Shift') dispatch({ type: 'setShiftHeld', held: true });
    };
    const handleKeyUp = (event: KeyboardEvent) => {
      if (event.key === 'Shift') dispatch({ type: 'setShiftHeld', held: false });
    };
    const handleBlur = () => dispatch({ type: 'setShiftHeld', held: false });

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    window.addEventListener('blur', handleBlur);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      window.removeEventListener('blur', handleBlur);
    };
  }, [dispatch]);

  useEffect(() => {
    const handleHistoryKeyDown = (event: KeyboardEvent) => {
      if (!(event.ctrlKey || event.metaKey)) return;
      const target = event.target as HTMLElement | null;
      const tag = target?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || target?.isContentEditable) {
        return;
      }
      const key = event.key.toLowerCase();
      if (key === 'z' && !event.shiftKey) {
        event.preventDefault();
        dispatch({ type: 'undo' });
      } else if ((key === 'z' && event.shiftKey) || (key === 'y' && !event.shiftKey)) {
        event.preventDefault();
        dispatch({ type: 'redo' });
      }
    };
    window.addEventListener('keydown', handleHistoryKeyDown);
    return () => window.removeEventListener('keydown', handleHistoryKeyDown);
  }, [dispatch]);
}
