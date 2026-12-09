'use client';

/**
 * Props for the conditional `ResetButton` atom.
 */
export interface ResetButtonProps {
  /** Click handler resetting the associated override leaf or group. */
  onClick: () => void;
  /** Controls whether the reset button renders. */
  visible: boolean;
  /** Accessible title tooltip describing what will be reset. */
  label?: string;
}

/**
 * Amber reset trigger rendered only when a token or control has an active override.
 * @param props Click handler, visibility flag, and accessible label.
 * @returns Reset button or `null` when hidden.
 */
export function ResetButton({ onClick, visible, label = 'Reset' }: ResetButtonProps) {
  if (!visible) return null;
  return (
    <button
      type="button"
      onClick={onClick}
      title={label}
      className="rounded border border-amber-400/40 bg-amber-400/10 px-1.5 py-0.5 text-[9px] font-bold tracking-wide text-amber-300 uppercase hover:bg-amber-400/20"
    >
      Reset
    </button>
  );
}
