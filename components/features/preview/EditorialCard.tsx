'use client';

import { useInspectable } from '@/hooks/useInspectable';
import type { ThemePreset } from '@/types/theme';

/**
 * Props for the `EditorialCard` monograph specimen card.
 */
export interface EditorialCardProps {
  /** Active preset supplying editorial dispatch kicker, title, and excerpt. */
  preset: ThemePreset;
}

/**
 * Editorial monograph card showcasing body copy, secondary surface inset, and primary button.
 * @param props Active theme preset.
 * @returns Editorial preview card.
 */
export function EditorialCard({ preset }: EditorialCardProps) {
  const card = useInspectable('cardSurface', 'Editorial Surface');
  const badge = useInspectable('badge', 'Volume Badge');
  const button = useInspectable('buttonPrimary', 'Primary Button');

  return (
    <article className="ds-surface ds-panel" {...card}>
      <div className="ds-card-head">
        <div className="ds-card-head-row">
          <span className="ds-eyebrow">02 / Monograph</span>
          <span className="ds-badge px-2 py-0.5 text-[11px]" {...badge}>
            VOL. XXIV
          </span>
        </div>

        <div className="ds-card-widget ds-surface-alt flex items-center justify-between gap-3 p-3.5">
          <div>
            <div className="ds-eyebrow opacity-75">Archival dispatch</div>
            <div className="mt-0.5 text-sm font-bold">{preset.editorial.kicker}</div>
          </div>
          <div className="ds-grille h-10 w-12 shrink-0" aria-hidden="true" />
        </div>

        <h2 className="ds-card-title ds-headline ds-heading">{preset.editorial.title}</h2>
        <p className="ds-card-desc text-xs leading-relaxed opacity-85">
          {preset.editorial.excerpt}
        </p>
      </div>

      <div className="ds-card-foot">
        <div className="ds-mono text-[10px] opacity-75">
          <div>ED. ARCHIVE</div>
          <div className="tabular-nums">{`REF // ${preset.number}-${preset.era.slice(0, 4)}`}</div>
        </div>
        <button type="button" className="ds-btn-primary" {...button}>
          Inspect Spec →
        </button>
      </div>
    </article>
  );
}
