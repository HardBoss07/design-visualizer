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
  /** Accessible name for icon-only buttons. */
  ariaLabel?: string;
  /** Explicit toggle state for `aria-pressed`; omit for plain buttons. */
  pressed?: boolean;
  /** Disables interaction when true. */
  disabled?: boolean;
}

/**
 * Compact pill-free button used throughout the immune workbench toolbar and inspector panels.
 * @param props Button children, click handler, active flag, title, accessible label, and disabled state.
 * @returns Styled `<button type="button">` element.
 */
export function TinyButton({
  children,
  onClick,
  active = false,
  title,
  ariaLabel,
  pressed,
  disabled = false,
}: TinyButtonProps) {
  return (
    <button
      type="button"
      title={title}
      aria-label={ariaLabel}
      aria-pressed={pressed}
      disabled={disabled}
      onClick={onClick}
      className={`rounded-md border px-2 py-1 text-[11px] font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300 disabled:cursor-not-allowed disabled:opacity-40 ${
        active
          ? 'border-sky-400 bg-sky-400 text-slate-950'
          : 'border-white/10 bg-white/5 text-slate-200 hover:bg-white/10'
      }`}
    >
      {children}
    </button>
  );
}
