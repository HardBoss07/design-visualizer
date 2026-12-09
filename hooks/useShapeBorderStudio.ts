'use client';

import { useCallback, useMemo } from 'react';
import { useWorkbench } from '@/store/workbench-context';
import type {
  BorderStyle,
  ComponentGeometry,
  ComponentKey,
  CornerKey,
  CornerShapeOption,
} from '@/types/theme';

/**
 * State and handlers controlling corner shape, 4-corner radii, border style, and border width.
 */
export interface ShapeBorderStudioController {
  /** Resolved component geometry from `baseTokens`. */
  geometry: ComponentGeometry;
  /** Whether any leaf under this component's geometry is overridden. */
  modified: boolean;
  /** Selects a corner shape preset. */
  selectShape: (shape: CornerShapeOption) => void;
  /** Updates a single corner radius and sets corner shape to `'custom'`. */
  updateCornerRadius: (corner: CornerKey, value: string) => void;
  /** Selects a border style. */
  selectBorderStyle: (style: BorderStyle) => void;
  /** Updates the border width CSS length. */
  updateBorderWidth: (value: string) => void;
  /** Updates the base component box-shadow. */
  updateShadow: (value: string) => void;
  /** Resets all geometry overrides for the component. */
  resetGeometry: () => void;
}

/**
 * Encapsulates geometry token overrides for `ShapeBorderStudio`.
 * @param componentKey Target component geometry key.
 * @returns Controller state and mutation handlers.
 */
export function useShapeBorderStudio(componentKey: ComponentKey): ShapeBorderStudioController {
  const { baseTokens, setOverride, resetLeaf, hasOverride } = useWorkbench();
  const geometry = baseTokens.geometry[componentKey];
  const prefix = useMemo(() => ['geometry', componentKey] as const, [componentKey]);
  const modified = hasOverride(prefix);

  const selectShape = useCallback(
    (shape: CornerShapeOption) => {
      setOverride([...prefix, 'cornerShape'], shape);
    },
    [prefix, setOverride],
  );

  const updateCornerRadius = useCallback(
    (corner: CornerKey, value: string) => {
      setOverride([...prefix, 'cornerShape'], 'custom');
      setOverride([...prefix, 'radius', corner], value);
    },
    [prefix, setOverride],
  );

  const selectBorderStyle = useCallback(
    (style: BorderStyle) => {
      setOverride([...prefix, 'borderStyle'], style);
    },
    [prefix, setOverride],
  );

  const updateBorderWidth = useCallback(
    (value: string) => {
      setOverride([...prefix, 'borderWidth'], value);
    },
    [prefix, setOverride],
  );

  const updateShadow = useCallback(
    (value: string) => {
      setOverride([...prefix, 'shadow'], value);
    },
    [prefix, setOverride],
  );

  const resetGeometry = useCallback(() => {
    resetLeaf(prefix);
  }, [prefix, resetLeaf]);

  return {
    geometry,
    modified,
    selectShape,
    updateCornerRadius,
    selectBorderStyle,
    updateBorderWidth,
    updateShadow,
    resetGeometry,
  };
}
