'use client';

import type { ReactNode } from 'react';

/**
 * Props for the immune workbench `PanelSection` container.
 */
export interface PanelSectionProps {
  /** Section title shown in uppercase tracking typography. */
  title: string;
  /** Optional helper hint rendered beneath the title. */
  hint?: string;
  /** Optional header action element aligned to the right. */
  action?: ReactNode;
  /** Panel body content. */
  children: ReactNode;
}

/**
 * Immune dark-workbench card container with header title, hint, and optional action slot.
 * @param props Panel title, hint, action node, and children.
 * @returns Styled section container.
 */
export function PanelSection({ title, hint, action, children }: PanelSectionProps) {
  return (
    <section className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
      <div className="mb-2.5 flex items-start justify-between gap-2">
        <div>
          <h2 className="text-[10px] font-bold tracking-[0.18em] text-slate-400 uppercase">
            {title}
          </h2>
          {hint ? <p className="mt-1 text-[10px] leading-snug text-slate-500">{hint}</p> : null}
        </div>
        {action}
      </div>
      {children}
    </section>
  );
}
