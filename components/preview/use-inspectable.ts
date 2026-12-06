'use client';

import { useCallback } from 'react';
import type { MouseEvent } from 'react';
import { INSPECTABLE_ELEMENTS } from '@/lib/inspectable';
import { useWorkbench } from '@/store/workbench-context';
import type { InspectableElementTarget } from '@/types/theme';

export interface InspectableProps {
  onDoubleClick: (event: MouseEvent<HTMLElement>) => void;
  title: string;
  'data-inspectable': string;
  'data-inspect-label': string;
}

/**
 * Shared double-click inspection hook. Every preview target spreads these
 * props so the workbench can select the exact element being edited.
 */
export function useInspectable(target: InspectableElementTarget, label?: string): InspectableProps {
  const { inspectElement } = useWorkbench();
  const definition = INSPECTABLE_ELEMENTS[target];
  const text = label ?? definition.label;

  const onDoubleClick = useCallback(
    (event: MouseEvent<HTMLElement>) => {
      event.preventDefault();
      event.stopPropagation();
      inspectElement(target);
    },
    [inspectElement, target],
  );

  return {
    onDoubleClick,
    title: `${text} - double-click to inspect`,
    'data-inspectable': target,
    'data-inspect-label': text,
  };
}
