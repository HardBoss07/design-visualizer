'use client';

import { useCallback, useState } from 'react';
import { useWorkbench } from '@/store/workbench-context';
import { CORNER_KEYS, type ComponentKey, type CornerKey } from '@/types/theme';

const INITIAL_UNLINKED: Record<ComponentKey, boolean> = {
  card: false,
  buttonPrimary: false,
  buttonSecondary: false,
  badge: false,
  input: false,
  toggle: false,
  tab: false,
  alert: false,
};

/**
 * State and actions controlling linked vs. per-corner radius editing across components.
 */
export interface CornerMatrixController {
  /** Resolved pre-adjustment tokens holding authored/overridden component geometry. */
  baseTokens: ReturnType<typeof useWorkbench>['baseTokens'];
  /** Per-component flag indicating whether corners are unlinked. */
  unlinked: Record<ComponentKey, boolean>;
  /** Returns whether a component has any overridden geometry leaf. */
  isComponentModified: (component: ComponentKey) => boolean;
  /** Toggles linked/unlinked state for a single component. */
  toggleComponentLink: (component: ComponentKey) => void;
  /** Resets all geometry overrides for a single component. */
  resetComponentCorners: (component: ComponentKey) => void;
  /** Sets a single corner radius and switches the component shape to `custom`. */
  updateSingleCorner: (component: ComponentKey, corner: CornerKey, value: string) => void;
  /** Sets all four corners of a component simultaneously. */
  updateAllCorners: (component: ComponentKey, value: string) => void;
}

/**
 * Manages linked/unlinked corner geometry state and override mutations for `CornerMatrix`.
 * @returns Controller state and handlers.
 */
export function useCornerMatrix(): CornerMatrixController {
  const { baseTokens, setOverride, resetLeaf, hasOverride } = useWorkbench();
  const [unlinked, setUnlinked] = useState<Record<ComponentKey, boolean>>(INITIAL_UNLINKED);

  const isComponentModified = useCallback(
    (component: ComponentKey) => hasOverride(['geometry', component]),
    [hasOverride],
  );

  const toggleComponentLink = useCallback((component: ComponentKey) => {
    setUnlinked((current) => ({ ...current, [component]: !current[component] }));
  }, []);

  const resetComponentCorners = useCallback(
    (component: ComponentKey) => {
      resetLeaf(['geometry', component]);
    },
    [resetLeaf],
  );

  const updateSingleCorner = useCallback(
    (component: ComponentKey, corner: CornerKey, value: string) => {
      setOverride(['geometry', component, 'cornerShape'], 'custom');
      setOverride(['geometry', component, 'radius', corner], value);
    },
    [setOverride],
  );

  const updateAllCorners = useCallback(
    (component: ComponentKey, value: string) => {
      for (const corner of CORNER_KEYS) {
        updateSingleCorner(component, corner, value);
      }
    },
    [updateSingleCorner],
  );

  return {
    baseTokens,
    unlinked,
    isComponentModified,
    toggleComponentLink,
    resetComponentCorners,
    updateSingleCorner,
    updateAllCorners,
  };
}
