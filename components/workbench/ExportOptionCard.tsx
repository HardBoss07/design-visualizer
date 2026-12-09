'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

export interface ExportOption {
  id: string;
  title: string;
  filename: string;
  subtitle: string;
  whatsInside: string;
  bestFor: string;
  mime: string;
  content: string;
}

interface ExportOptionCardProps {
  option: ExportOption;
  summary: string;
  copied: boolean;
  onDownload: () => void;
  onCopy: () => void;
}

const TOOLTIP_WIDTH = 320;
const TOOLTIP_HEIGHT = 232;
const HOVER_DELAY_MS = 350;

function CopyIcon({ copied }: { copied: boolean }) {
  if (copied) {
    return (
      <svg
        viewBox="0 0 16 16"
        className="h-3.5 w-3.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        aria-hidden="true"
      >
        <path d="M3 8.5 6.2 12 13 4.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  return (
    <svg
      viewBox="0 0 16 16"
      className="h-3.5 w-3.5"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      aria-hidden="true"
    >
      <rect x="5" y="5" width="8" height="9" rx="1.5" />
      <path
        d="M11 5V3.5A1.5 1.5 0 0 0 9.5 2h-6A1.5 1.5 0 0 0 2 3.5v7A1.5 1.5 0 0 0 3.5 12H5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function ExportOptionCard({
  option,
  summary,
  copied,
  onDownload,
  onCopy,
}: ExportOptionCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const hoverTimerRef = useRef<number | null>(null);
  const [open, setOpen] = useState(false);
  const [pinned, setPinned] = useState(false);
  const [position, setPosition] = useState({ left: 8, top: 8, width: TOOLTIP_WIDTH });
  const tooltipId = `export-tip-${option.id}`;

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

  const scheduleOpen = () => {
    if (open) return;
    clearHoverTimer();
    hoverTimerRef.current = window.setTimeout(() => {
      hoverTimerRef.current = null;
      setOpen(true);
    }, HOVER_DELAY_MS);
  };

  const handleIconLeave = () => {
    clearHoverTimer();
    if (!pinned) setOpen(false);
  };

  const handleIconClick = () => {
    clearHoverTimer();
    if (pinned) {
      setPinned(false);
      setOpen(false);
    } else {
      setPinned(true);
      setOpen(true);
    }
  };

  const openImmediately = () => {
    clearHoverTimer();
    setOpen(true);
  };

  const handleIconBlur = () => {
    clearHoverTimer();
    if (!pinned) setOpen(false);
  };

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

  const tooltip =
    open && typeof document !== 'undefined'
      ? createPortal(
          <div
            id={tooltipId}
            role="tooltip"
            className="pointer-events-none fixed z-[100] rounded-lg border border-sky-400/70 bg-[#0b1220] p-3 text-slate-100 shadow-2xl shadow-black/60"
            style={{ left: position.left, top: position.top, width: position.width }}
          >
            <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-1.5">
              <span className="text-[11px] font-bold tracking-wide text-sky-300 uppercase">
                {option.title}
              </span>
              <span className="font-mono text-[9px] text-slate-400">{option.filename}</span>
            </div>
            <p className="mt-2 text-[10px] leading-relaxed text-slate-200">
              <span className="font-bold text-emerald-300">What&apos;s inside: </span>
              {option.whatsInside}
            </p>
            <p className="mt-1.5 text-[10px] leading-relaxed text-slate-300">
              <span className="font-bold text-amber-300">Best used for: </span>
              {option.bestFor}
            </p>
            <div className="mt-2 rounded border border-white/10 bg-white/5 px-2 py-1.5 font-mono text-[9px] leading-relaxed text-sky-200">
              <span className="font-bold text-slate-400">ACTIVE EXPORT · </span>
              {summary}
            </div>
          </div>,
          document.body,
        )
      : null;

  return (
    <div
      ref={cardRef}
      onMouseLeave={closeTooltip}
      className="relative rounded-lg border border-white/10 bg-slate-950/40 p-2.5 transition focus-within:border-sky-400/50 hover:border-sky-400/50"
    >
      <div className="flex items-start gap-2">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5">
            <span className="text-[11px] font-bold text-slate-100">{option.title}</span>
            <button
              type="button"
              aria-label={`Explain the ${option.title} export`}
              aria-expanded={open}
              aria-describedby={open ? tooltipId : undefined}
              onMouseEnter={scheduleOpen}
              onMouseMove={scheduleOpen}
              onMouseLeave={handleIconLeave}
              onClick={handleIconClick}
              onFocus={openImmediately}
              onBlur={handleIconBlur}
              className={`flex h-3.5 w-3.5 items-center justify-center rounded-full border font-mono text-[8px] font-bold transition focus:ring-2 focus:ring-sky-300 focus:outline-none ${
                pinned
                  ? 'border-sky-300 bg-sky-400 text-slate-950'
                  : 'border-sky-400/60 bg-sky-400/15 text-sky-300 hover:bg-sky-400 hover:text-slate-950'
              }`}
            >
              i
            </button>
          </div>
          <p className="mt-0.5 truncate font-mono text-[9px] text-sky-300">{option.filename}</p>
          <p className="mt-0.5 text-[9px] leading-snug text-slate-400">{option.subtitle}</p>
        </div>
        <div className="flex shrink-0 items-center gap-1">
          <button
            type="button"
            onClick={onCopy}
            aria-label={`Copy ${option.title} source`}
            title={copied ? 'Copied!' : `Copy ${option.filename}`}
            className={`flex h-7 w-7 items-center justify-center rounded-md border transition ${
              copied
                ? 'border-emerald-300 bg-emerald-400 text-slate-950'
                : 'border-white/15 bg-white/5 text-slate-200 hover:bg-white/10'
            }`}
          >
            <CopyIcon copied={copied} />
          </button>
          <button
            type="button"
            onClick={onDownload}
            title={`Download ${option.filename}`}
            className="rounded-md border border-sky-400 bg-sky-400 px-2 py-1.5 text-[10px] font-bold text-slate-950 transition hover:bg-sky-300 focus:ring-2 focus:ring-sky-200 focus:outline-none"
          >
            Download
          </button>
        </div>
      </div>
      {copied ? (
        <span className="absolute -top-2 right-2 rounded-full bg-emerald-400 px-1.5 py-0.5 font-mono text-[8px] font-bold text-slate-950">
          Copied!
        </span>
      ) : null}
      {tooltip}
    </div>
  );
}
