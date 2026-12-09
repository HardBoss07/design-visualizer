'use client';

/**
 * Props for the `CopyIcon` SVG glyph atom.
 */
export interface CopyIconProps {
  /** Displays a checkmark when true or overlapping document rectangles when false. */
  copied: boolean;
}

/**
 * Compact 16x16 vector glyph indicating copy action or recently copied confirmation.
 * @param props Copied boolean flag.
 * @returns Inline SVG glyph.
 */
export function CopyIcon({ copied }: CopyIconProps) {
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
