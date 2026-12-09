'use client';

import { useCallback } from 'react';
import type { MouseEvent } from 'react';
import { INSPECTABLE_ELEMENTS } from '@/lib/inspectable';
import { useWorkbench } from '@/store/workbench-context';
import type { InspectableElementTarget } from '@/types/theme';

export interface InspectableProps {
  onClickCapture: (event: MouseEvent<HTMLElement>) => void;
  title?: string;
  'data-inspectable': string;
  'data-inspect-label': string;
}

/** Resolve the innermost inspectable element under the pointer. */
function targetFromEventTarget(target: EventTarget | null): InspectableElementTarget | null {
  if (!(target instanceof Element)) return null;
  const element = target.closest<HTMLElement>('[data-inspectable]');
  const value = element?.dataset.inspectable;
  if (!value || !(value in INSPECTABLE_ELEMENTS)) return null;
  return value as InspectableElementTarget;
}

/**
 * Shared inspection hook. Every preview target spreads these props so the
 * workbench can select the exact element being edited.
 *
 * Clicks only intercept the stage while Inspect mode is on or Shift is held;
 * otherwise the preview behaves like a live page (links, tabs and switches work).
 */
export function useInspectable(target: InspectableElementTarget, label?: string): InspectableProps {
  const { inspectElement, inspectMode, isInspectActive } = useWorkbench();
  const definition = INSPECTABLE_ELEMENTS[target];
  const text = label ?? definition.label;

  const onClickCapture = useCallback(
    (event: MouseEvent<HTMLElement>) => {
      if (!inspectMode && !event.shiftKey) return;
      event.preventDefault();
      event.stopPropagation();
      inspectElement(targetFromEventTarget(event.target) ?? target);
    },
    [inspectElement, inspectMode, target],
  );

  return {
    onClickCapture,
    title: isInspectActive ? `${text} - Shift+Click to inspect` : undefined,
    'data-inspectable': target,
    'data-inspect-label': text,
  };
}
