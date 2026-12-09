'use client';

import type { ReactNode } from 'react';

/**
 * Tone options for `ActionToggleBanner` buttons inside the workbench.
 */
export type ActionBannerTone = 'sky' | 'emerald';

/**
 * Props for the `ActionToggleBanner` full-width toggle atom.
 */
export interface ActionToggleBannerProps {
  /** Button content text. */
  children: ReactNode;
  /** Whether the toggle state is active. */
  active: boolean;
  /** Click handler toggling the associated workbench mode. */
  onClick: () => void;
  /** Highlight color scheme when active (`'sky'` or `'emerald'`). */
  tone?: ActionBannerTone;
}

/**
 * Full-width monospace toggle bar used in the Export workbench panel.
 * @param props Active state, highlight tone, click handler, and label.
 * @returns Styled `<button type="button">` element.
 */
export function ActionToggleBanner({
  children,
  active,
  onClick,
  tone = 'sky',
}: ActionToggleBannerProps) {
  const activeStyle =
    tone === 'emerald'
      ? 'border-emerald-300 bg-emerald-400 text-slate-950'
      : 'border-sky-300 bg-sky-400 text-slate-950';

  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`mb-2 w-full rounded-md border px-2 py-1.5 font-mono text-[10px] font-bold tracking-wide transition ${
        active ? activeStyle : 'border-white/10 bg-white/5 text-slate-200 hover:bg-white/10'
      }`}
    >
      {children}
    </button>
  );
}
