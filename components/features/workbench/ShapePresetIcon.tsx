import type { ReactNode } from 'react';
import type { CornerShapeOption } from '@/types/theme';

/**
 * Inline silhouette preview for a corner shape preset.
 * All shapes share a 32x20 viewBox inset by 1 unit so the 1.5px stroke never clips.
 * @param props Corner shape option to preview.
 * @returns Decorative SVG mirrored from the preset's resolved geometry.
 */
export function ShapePresetIcon({ shape }: { shape: CornerShapeOption }) {
  return (
    <svg
      viewBox="0 0 32 20"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      className="h-4 w-6"
      aria-hidden="true"
    >
      {PATHS[shape]}
    </svg>
  );
}

const PATHS: Record<CornerShapeOption, ReactNode> = {
  sharp: <rect x="1" y="1" width="30" height="18" />,
  subtle: <rect x="1" y="1" width="30" height="18" rx="2" />,
  rounded: <rect x="1" y="1" width="30" height="18" rx="5.5" />,
  pill: <rect x="1" y="1" width="30" height="18" rx="9" />,
  circle: <circle cx="16" cy="10" r="9" />,
  squircle: <path d="M1 10C1 1.9 2.5 1 16 1s15 0.9 15 9-1.5 9-15 9S1 18.1 1 10Z" />,
  chamfer: <polygon points="5,1 27,1 31,5 31,15 27,19 5,19 1,15 1,5" />,
  notched: <path d="M1 1h25l5 5v13H6l-5-5V1Z" />,
  custom: (
    <>
      <path d="M10 4h18v6q0 6-6 6H4v-6q0-6 6-6Z" />
      <g fill="currentColor" stroke="none">
        <circle cx="4" cy="4" r="1.2" />
        <circle cx="28" cy="4" r="1.2" />
        <circle cx="28" cy="16" r="1.2" />
        <circle cx="4" cy="16" r="1.2" />
      </g>
    </>
  ),
};
