'use client';

import { createPortal } from 'react-dom';
import type { ExportOption } from '@/hooks/useExportActions';
import type { TooltipPosition } from '@/hooks/useExportTooltip';

/**
 * Props for the floating `ExportTooltipPortal` molecule.
 */
export interface ExportTooltipPortalProps {
  /** Unique tooltip DOM ID referenced by `aria-describedby`. */
  tooltipId: string;
  /** Whether the portal should render. */
  open: boolean;
  /** Export option metadata rendered inside the tooltip. */
  option: ExportOption;
  /** Active polarity/override/ornament summary line. */
  summary: string;
  /** Computed fixed-viewport coordinates. */
  position: TooltipPosition;
}

/**
 * Portal-rendered explanation tooltip describing an export format's contents and usage.
 * @param props Tooltip ID, visibility flag, option metadata, summary, and viewport position.
 * @returns Portal tooltip element or `null` when closed or during SSR.
 */
export function ExportTooltipPortal({
  tooltipId,
  open,
  option,
  summary,
  position,
}: ExportTooltipPortalProps) {
  if (!open || typeof document === 'undefined') return null;

  return createPortal(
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
  );
}
