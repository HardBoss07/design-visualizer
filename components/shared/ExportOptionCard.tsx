'use client';

import type { ReactNode } from 'react';
import { CopyIcon } from '@/components/ui/CopyIcon';
import type { ExportOption } from '@/hooks/useExportActions';
import { useExportTooltip } from '@/hooks/useExportTooltip';
import { ExportTooltipPortal } from './ExportTooltipPortal';

/**
 * Props for the `ExportOptionCard` action row molecule.
 */
export interface ExportOptionCardProps {
  /** Export format definition and compiled content. */
  option: ExportOption;
  /** Active polarity/override/ornament summary shown inside the info tooltip. */
  summary: string;
  /** Highlights the copy confirmation badge when true. */
  copied: boolean;
  /** Optional inline segmented controls (e.g. HTML scope or Agent Prompt format). */
  controls?: ReactNode;
  /** Triggers file download for this export option. */
  onDownload: () => void;
  /** Copies this export option's content to the clipboard. */
  onCopy: () => void;
}

/**
 * Export row presenting format details, info tooltip trigger, copy button, and download button.
 * @param props Export option descriptor, summary, copied state, optional controls, and action callbacks.
 * @returns Export option card with floating tooltip portal.
 */
export function ExportOptionCard({
  option,
  summary,
  copied,
  controls,
  onDownload,
  onCopy,
}: ExportOptionCardProps) {
  const {
    cardRef,
    open,
    pinned,
    position,
    scheduleOpen,
    openImmediately,
    dismissIfUnpinned,
    togglePinned,
    closeTooltip,
  } = useExportTooltip();
  const tooltipId = `export-tip-${option.id}`;

  return (
    <fieldset
      ref={cardRef}
      aria-label={`${option.title} export actions`}
      onMouseLeave={closeTooltip}
      className="relative m-0 rounded-lg border border-white/10 bg-slate-950/40 p-2.5 transition focus-within:border-sky-400/50 hover:border-sky-400/50"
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
              onMouseLeave={dismissIfUnpinned}
              onClick={togglePinned}
              onFocus={openImmediately}
              onBlur={dismissIfUnpinned}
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

      {controls ? <div className="mt-2">{controls}</div> : null}

      {copied ? (
        <span className="absolute -top-2 right-2 rounded-full bg-emerald-400 px-1.5 py-0.5 font-mono text-[8px] font-bold text-slate-950">
          Copied!
        </span>
      ) : null}

      <ExportTooltipPortal
        tooltipId={tooltipId}
        open={open}
        option={option}
        summary={summary}
        position={position}
      />
    </fieldset>
  );
}
