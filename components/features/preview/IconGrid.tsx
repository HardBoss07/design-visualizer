'use client';

import type { ReactNode } from 'react';
import { useInspectable } from '@/hooks/useInspectable';
import type { ThemePreset } from '@/types/theme';
import { PREVIEW_ICONS } from './icon-defs';

function frameDecoration(frame: ThemePreset['iconStyle']['frame']): ReactNode {
  if (frame === 'reticle') {
    return (
      <path
        d="M2 6 V2 H6 M18 2 H22 V6 M22 18 V22 H18 M6 22 H2 V18"
        stroke="var(--ds-accent-secondary)"
        strokeWidth="1.2"
        fill="none"
        opacity="0.85"
      />
    );
  }
  if (frame === 'circle') {
    return (
      <circle
        cx="12"
        cy="12"
        r="11"
        stroke="var(--ds-border-color)"
        strokeWidth="1"
        strokeDasharray="2 2"
        fill="none"
        opacity="0.45"
      />
    );
  }
  if (frame === 'dial') {
    return (
      <circle
        cx="12"
        cy="12"
        r="11"
        stroke="var(--ds-accent-primary)"
        strokeWidth="1.25"
        fill="none"
        opacity="0.6"
      />
    );
  }
  if (frame === 'square') {
    return (
      <rect
        x="2"
        y="2"
        width="20"
        height="20"
        stroke="var(--ds-border-color)"
        strokeWidth="1"
        fill="none"
        opacity="0.5"
      />
    );
  }
  if (frame === 'offset') {
    return (
      <rect
        x="3.5"
        y="3.5"
        width="17"
        height="17"
        stroke="var(--ds-accent-secondary)"
        strokeWidth="1.2"
        fill="none"
        opacity="0.7"
      />
    );
  }
  return null;
}

/**
 * Props for the `IconGrid` adaptive vector specimen section.
 */
export interface IconGridProps {
  /** Active preset supplying stroke, cap, join, frame, and glow icon parameters. */
  preset: ThemePreset;
}

/**
 * Six-card adaptive iconography specimen inheriting stroke weight, caps, frames, and glow.
 * @param props Active theme preset.
 * @returns Icon grid preview section.
 */
export function IconGrid({ preset }: IconGridProps) {
  const { stroke, cap, join, frame, fillAccent, glow } = preset.iconStyle;
  const filter = glow !== 'none' ? `drop-shadow(0 0 6px ${glow})` : undefined;
  const card = useInspectable('cardSurface', 'Icon Grid Surface');
  const iconFrame = useInspectable('iconFrame', 'Icon Frame');
  const heading = useInspectable('typographyHeading', 'Icon Heading');

  return (
    <section className="ds-surface ds-panel" aria-label="Adaptive iconography" {...card}>
      <div className="flex flex-col justify-between gap-3 border-b border-current/20 pb-4 sm:flex-row sm:items-end">
        <div>
          <span className="ds-eyebrow">04 / Vector &amp; Bitmap Glyphs</span>
          <h2 className="ds-headline ds-heading mt-1" {...heading}>
            Adaptive Iconography Set
          </h2>
        </div>
        <div className="ds-badge px-3 py-1 text-[10px]">
          {`STROKE: ${stroke}px // CAPS: ${cap.toUpperCase()} // FRAME: ${frame.toUpperCase()}`}
        </div>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {PREVIEW_ICONS.map((icon) => (
          <div key={icon.id} className="ds-surface-alt ds-icon-card" {...iconFrame}>
            <div className="ds-mono w-full text-left text-[9px] opacity-65">{icon.code}</div>
            <div
              className="ds-icon-stage"
              style={fillAccent ? { color: 'var(--ds-accent-primary)' } : undefined}
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={stroke}
                strokeLinecap={cap}
                strokeLinejoin={join}
                style={filter ? { filter } : undefined}
                aria-hidden="true"
              >
                {frameDecoration(frame)}
                {icon.paths}
              </svg>
            </div>
            <div className="text-[11px] leading-tight font-bold">{icon.name}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
