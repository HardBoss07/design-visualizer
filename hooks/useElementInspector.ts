'use client';

import { useCallback, useMemo, useState } from 'react';
import type { InspectableDefinition } from '@/lib/inspectable';
import { getLeafPath } from '@/lib/merge-tokens';
import { useWorkbench } from '@/store/workbench-context';
import type { ComponentKey, PreviewState } from '@/types/theme';

const STATE_KEY: Record<PreviewState, string> = {
  default: 'defaultState',
  hover: 'hover',
  active: 'active',
  on: 'onState',
  off: 'offState',
};

/**
 * Color field descriptor rendered inside `ElementInspector`.
 */
export interface InspectorColorRow {
  /** Leaf key inside the component's state object. */
  field: string;
  /** Human-readable field label. */
  label: string;
}

/**
 * State and handlers controlling inspection of the currently selected preview target.
 */
export interface ElementInspectorController {
  /** Selected component key (defaults to `'card'` when absent). */
  componentKey: ComponentKey;
  /** Currently active state tab being edited. */
  activeState: PreviewState;
  /** Whether the active state is forced across the preview stage. */
  force: boolean;
  /** Token path prefix for the active component state. */
  statePrefix: readonly string[];
  /** Editable color rows for the active preview state. */
  rows: readonly InspectorColorRow[];
  /** Reads a string leaf value from pre-adjustment tokens. */
  readTokenString: (path: readonly string[]) => string;
  /** Checks whether a leaf path has an active override. */
  isLeafModified: (path: readonly string[]) => boolean;
  /** Updates an override leaf value. */
  updateLeaf: (path: readonly string[], value: string) => void;
  /** Resets an override leaf value. */
  resetTokenLeaf: (path: readonly string[]) => void;
  /** Switches the active preview state tab. */
  selectStateTab: (next: PreviewState) => void;
  /** Toggles forcing the edited state on the preview stage. */
  toggleForceState: () => void;
  /** Resets all geometry and token color overrides belonging to the element. */
  resetElementOverrides: () => void;
  /** Closes the element inspector selection. */
  closeInspector: () => void;
}

function resolveColorRows(state: PreviewState): readonly InspectorColorRow[] {
  if (state === 'hover' || state === 'active') {
    return [
      { field: 'bg', label: 'Background' },
      { field: 'text', label: 'Text' },
      { field: 'border', label: 'Border' },
    ];
  }
  return [
    { field: 'bg', label: 'Background' },
    { field: 'text', label: 'Text' },
    { field: 'border', label: 'Border' },
    { field: 'indicator', label: 'Indicator' },
  ];
}

/**
 * Encapsulates token lookup, state-tab forcing, and reset logic for an inspected element.
 * @param definition Registry metadata for the currently selected stage target.
 * @returns Controller state and memoized callbacks.
 */
export function useElementInspector(definition: InspectableDefinition): ElementInspectorController {
  const { baseTokens, setOverride, resetLeaf, hasOverride, inspectElement, setForcedPreviewState } =
    useWorkbench();
  const [activeState, setActiveState] = useState<PreviewState>('default');
  const [force, setForce] = useState(false);

  const componentKey = definition.componentKey ?? 'card';
  const stateKey = STATE_KEY[activeState];
  const statePrefix = useMemo(
    () => ['geometry', componentKey, 'states', stateKey] as const,
    [componentKey, stateKey],
  );
  const rows = useMemo(() => resolveColorRows(activeState), [activeState]);

  const readTokenString = useCallback(
    (path: readonly string[]) => {
      const value = getLeafPath(baseTokens, path);
      return typeof value === 'string' ? value : '';
    },
    [baseTokens],
  );

  const selectStateTab = useCallback(
    (next: PreviewState) => {
      setActiveState(next);
      if (force) setForcedPreviewState(next);
    },
    [force, setForcedPreviewState],
  );

  const toggleForceState = useCallback(() => {
    const next = !force;
    setForce(next);
    setForcedPreviewState(next ? activeState : 'default');
  }, [activeState, force, setForcedPreviewState]);

  const resetElementOverrides = useCallback(() => {
    if (definition.componentKey) resetLeaf(['geometry', definition.componentKey]);
    if (definition.tokenColors) {
      for (const color of definition.tokenColors) {
        resetLeaf(color.path);
      }
    }
    setActiveState('default');
    setForce(false);
    setForcedPreviewState('default');
  }, [definition, resetLeaf, setForcedPreviewState]);

  const closeInspector = useCallback(() => {
    setForcedPreviewState('default');
    inspectElement(null);
  }, [inspectElement, setForcedPreviewState]);

  return {
    componentKey,
    activeState,
    force,
    statePrefix,
    rows,
    readTokenString,
    isLeafModified: hasOverride,
    updateLeaf: setOverride,
    resetTokenLeaf: resetLeaf,
    selectStateTab,
    toggleForceState,
    resetElementOverrides,
    closeInspector,
  };
}
