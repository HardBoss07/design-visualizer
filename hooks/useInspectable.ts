'use client';

import { type KeyboardEvent, type MouseEvent, useCallback } from 'react';
import { INSPECTABLE_ELEMENTS } from '@/lib/inspectable';
import { useWorkbench } from '@/store/workbench-context';
import type { InspectableElementTarget } from '@/types/theme';

/**
 * DOM props spread onto inspectable preview targets.
 */
export interface InspectableProps {
  /** Capture click handler that selects the target when inspect mode or Shift is active. */
  onClickCapture: (event: MouseEvent<HTMLElement>) => void;
  /** Keyboard activation for inspect mode (Enter or Space). */
  onKeyDown: (event: KeyboardEvent<HTMLElement>) => void;
  /** Makes the target focusable only while inspection is active. */
  tabIndex?: number;
  /** Accessible name exposing the inspect action while active. */
  'aria-label'?: string;
  /** Optional tooltip shown while inspection affordances are active. */
  title?: string;
  /** Machine-readable inspectable element identifier. */
  'data-inspectable': string;
  /** Human-readable element label displayed on hover during inspection. */
  'data-inspect-label': string;
}

function resolveInspectTargetFromDom(target: EventTarget | null): InspectableElementTarget | null {
  if (!(target instanceof Element)) return null;
  const element = target.closest<HTMLElement>('[data-inspectable]');
  const value = element?.dataset.inspectable;
  if (!value || !(value in INSPECTABLE_ELEMENTS)) return null;
  return value as InspectableElementTarget;
}

/**
 * Returns inspectable stage attributes and capture-phase click handling for a preview target.
 * Plain clicks pass through normally unless Inspect mode is active or Shift is held.
 * @param target Canonical inspectable target identifier.
 * @param label Optional custom display label overriding the default registry label.
 * @returns Props to spread onto the preview DOM element.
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
      inspectElement(resolveInspectTargetFromDom(event.target) ?? target);
    },
    [inspectElement, inspectMode, target],
  );

  return {
    onClickCapture,
    onKeyDown: (event) => {
      if (!isInspectActive) return;
      if (event.key !== 'Enter' && event.key !== ' ') return;
      event.preventDefault();
      inspectElement(target);
    },
    tabIndex: isInspectActive ? 0 : undefined,
    'aria-label': isInspectActive ? `Inspect ${text}` : undefined,
    title: isInspectActive ? `${text} - Shift+Click to inspect` : undefined,
    'data-inspectable': target,
    'data-inspect-label': text,
  };
}
