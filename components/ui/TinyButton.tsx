'use client';

import type { ReactNode } from 'react';

/**
 * Props for the compact workbench `TinyButton` control.
 */
export interface TinyButtonProps {
  /** Button label or icon content. */
  children: ReactNode;
  /** Click callback. */
  onClick?: () => void;
  /** Highlights the button as active. */
  active?: boolean;
  /** Tooltip title attribute. */
  title?: string;
  /** Disables interaction when true. */
  disabled?: boolean;
}

/**
 * Compact pill-free button used throughout the immune workbench toolbar and inspector panels.
 * @param props Button children, click handler, active flag, title, and disabled state.
 * @returns Styled `<button type="button">` element.
 */
export function TinyButton({
  children,
  onClick,
  active = false,
  title,
  disabled = false,
}: TinyButtonProps) {
  return (
    <button
      type="button"
      title={title}
      disabled={disabled}
      onClick={onClick}
      className={`rounded-md border px-2 py-1 text-[11px] font-semibold transition disabled:cursor-not-allowed disabled:opacity-40 ${
        active
          ? 'border-sky-400 bg-sky-400 text-slate-950'
          : 'border-white/10 bg-white/5 text-slate-200 hover:bg-white/10'
      }`}
    >
      {children}
    </button>
  );
}
