'use client';

import { type RefObject, useCallback, useEffect, useRef, useState } from 'react';

const TOOLTIP_WIDTH = 320;
const TOOLTIP_HEIGHT = 232;
const HOVER_DELAY_MS = 350;

/**
 * Computed viewport coordinates for a floating export tooltip portal.
 */
export interface TooltipPosition {
  /** Left viewport offset in pixels. */
  left: number;
  /** Top viewport offset in pixels. */
  top: number;
  /** Responsive tooltip width in pixels. */
  width: number;
}

/**
 * State and event handlers managing hover, focus, pin, and viewport positioning for export tooltips.
 */
export interface ExportTooltipController {
  /** DOM ref attached to the anchor card container. */
  cardRef: RefObject<HTMLFieldSetElement | null>;
  /** Whether the tooltip portal is visible. */
  open: boolean;
  /** Whether the tooltip was pinned open by clicking the info trigger. */
  pinned: boolean;
  /** Computed viewport coordinates for the portal container. */
  position: TooltipPosition;
  /** Schedules opening after a brief hover delay. */
  scheduleOpen: () => void;
  /** Opens immediately on keyboard focus. */
  openImmediately: () => void;
  /** Handles pointer leaving the info trigger when unpinned. */
  dismissIfUnpinned: () => void;
  /** Toggles pinned state when clicking the info trigger. */
  togglePinned: () => void;
  /** Closes and unpins the tooltip unconditionally. */
  closeTooltip: () => void;
}

/**
 * Manages delayed hover, pinned toggle, Escape/outside-pointer dismissal, and viewport placement.
 * @returns Controller state and handlers for `ExportOptionCard`.
 */
export function useExportTooltip(): ExportTooltipController {
  const cardRef = useRef<HTMLFieldSetElement>(null);
  const hoverTimerRef = useRef<number | null>(null);
  const [open, setOpen] = useState(false);
  const [pinned, setPinned] = useState(false);
  const [position, setPosition] = useState<TooltipPosition>({
    left: 8,
    top: 8,
    width: TOOLTIP_WIDTH,
  });

  const clearHoverTimer = useCallback(() => {
    if (hoverTimerRef.current !== null) {
      window.clearTimeout(hoverTimerRef.current);
      hoverTimerRef.current = null;
    }
  }, []);

  const closeTooltip = useCallback(() => {
    clearHoverTimer();
    setPinned(false);
    setOpen(false);
  }, [clearHoverTimer]);

  useEffect(() => () => clearHoverTimer(), [clearHoverTimer]);

  const scheduleOpen = useCallback(() => {
    if (open) return;
    clearHoverTimer();
    hoverTimerRef.current = window.setTimeout(() => {
      hoverTimerRef.current = null;
      setOpen(true);
    }, HOVER_DELAY_MS);
  }, [clearHoverTimer, open]);

  const dismissIfUnpinned = useCallback(() => {
    clearHoverTimer();
    if (!pinned) setOpen(false);
  }, [clearHoverTimer, pinned]);

  const togglePinned = useCallback(() => {
    clearHoverTimer();
    if (pinned) {
      setPinned(false);
      setOpen(false);
    } else {
      setPinned(true);
      setOpen(true);
    }
  }, [clearHoverTimer, pinned]);

  const openImmediately = useCallback(() => {
    clearHoverTimer();
    setOpen(true);
  }, [clearHoverTimer]);

  useEffect(() => {
    if (!open) return;
    const update = () => {
      const rect = cardRef.current?.getBoundingClientRect();
      if (!rect) return;
      const width = Math.min(TOOLTIP_WIDTH, Math.max(80, window.innerWidth - 16));
      const left = Math.min(Math.max(8, rect.left), Math.max(8, window.innerWidth - width - 8));
      const below = rect.bottom + 8;
      const top =
        below + TOOLTIP_HEIGHT > window.innerHeight
          ? Math.max(8, rect.top - TOOLTIP_HEIGHT - 8)
          : below;
      setPosition({ left, top, width });
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeTooltip();
    };
    const onPointerDown = (event: PointerEvent) => {
      if (
        pinned &&
        event.target instanceof Node &&
        cardRef.current &&
        !cardRef.current.contains(event.target)
      ) {
        closeTooltip();
      }
    };
    update();
    window.addEventListener('resize', update);
    window.addEventListener('scroll', update, true);
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('pointerdown', onPointerDown);
    return () => {
      window.removeEventListener('resize', update);
      window.removeEventListener('scroll', update, true);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('pointerdown', onPointerDown);
    };
  }, [open, pinned, closeTooltip]);

  return {
    cardRef,
    open,
    pinned,
    position,
    scheduleOpen,
    openImmediately,
    dismissIfUnpinned,
    togglePinned,
    closeTooltip,
  };
}
