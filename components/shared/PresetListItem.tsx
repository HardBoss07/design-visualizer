'use client';

import { memo } from 'react';
import type { ThemePreset } from '@/types/theme';

/**
 * Props for the `PresetListItem` selector row molecule.
 */
export interface PresetListItemProps {
  /** Preset metadata displayed in the row. */
  preset: ThemePreset;
  /** Highlights the row when this preset is active. */
  active: boolean;
  /** Whether the preset is starred as a local favorite. */
  starred?: boolean;
  /** Callback invoked when the user selects this preset. */
  onSelect: (id: string) => void;
  /** Callback invoked when the user toggles the star favorite button. */
  onToggleStar?: (id: string) => void;
}

/**
 * Single selectable preset row displaying its catalog number, headline, category, era, and star toggle.
 * @param props Preset metadata, active state, starred state, and selection handlers.
 * @returns Interactive preset list item row.
 */
export const PresetListItem = memo(function PresetListItem({
  preset,
  active,
  starred = false,
  onSelect,
  onToggleStar,
}: PresetListItemProps) {
  const { colors, geometry, typography } = preset.tokens;
  const card = geometry.card;
  const cardRadius = `${card.radius.tl} ${card.radius.tr} ${card.radius.br} ${card.radius.bl}`;
  const hasOrnament = preset.ornament.id !== 'none';

  return (
    <div
      className={`flex w-full items-center gap-1.5 rounded-lg border pr-1.5 transition ${
        active
          ? 'border-sky-400/60 bg-sky-400/15'
          : 'border-transparent bg-white/[0.02] hover:border-white/10 hover:bg-white/[0.06]'
      }`}
    >
      <button
        type="button"
        onClick={() => onSelect(preset.id)}
        aria-current={active}
        className="flex min-w-0 flex-1 items-center gap-2 px-2 py-1.5 text-left"
      >
        <span
          className="relative grid h-10 w-10 shrink-0 place-items-center overflow-hidden rounded-md border border-white/10"
          style={{ backgroundColor: colors.page }}
          aria-hidden="true"
        >
          <span
            className="absolute inset-[3px]"
            style={{
              backgroundColor: colors.surface,
              borderColor: colors.border,
              borderWidth: card.borderWidth,
              borderStyle: card.borderStyle,
              borderRadius: cardRadius,
            }}
          />
          <span
            className="relative text-[13px] leading-none"
            style={{ color: colors.textPrimary, fontFamily: typography.display }}
          >
            Aa
          </span>
          <span className="absolute inset-x-[3px] bottom-[3px] flex h-1 gap-px">
            <span className="flex-1" style={{ backgroundColor: colors.accentPrimary }} />
            <span className="flex-1" style={{ backgroundColor: colors.accentSecondary }} />
            <span className="flex-1" style={{ backgroundColor: colors.accentHighlight }} />
          </span>
          {hasOrnament ? (
            <span
              className="absolute top-[2px] right-[2px] h-1.5 w-1.5 rounded-full ring-1 ring-black/30"
              style={{ backgroundColor: colors.accentHighlight }}
              title={preset.ornament.name}
            />
          ) : null}
        </span>
        <span
          className={`w-6 shrink-0 rounded px-1 py-0.5 text-center font-mono text-[9px] font-bold ${
            active ? 'bg-sky-400 text-slate-950' : 'bg-white/10 text-slate-400'
          }`}
        >
          {preset.number}
        </span>
        <span className="min-w-0 flex-1">
          <span className="block truncate text-[11px] font-semibold text-slate-100">
            {preset.headline}
          </span>
          <span className="block truncate text-[9px] text-slate-500">
            {preset.category} · {preset.era}
          </span>
        </span>
      </button>

      {onToggleStar ? (
        <button
          type="button"
          onClick={() => onToggleStar(preset.id)}
          aria-pressed={starred}
          aria-label={
            starred ? `Remove preset ${preset.number} from starred` : `Star preset ${preset.number}`
          }
          title={starred ? 'Remove from starred' : 'Add to starred'}
          className={`flex h-6 w-6 shrink-0 items-center justify-center rounded transition ${
            starred
              ? 'text-amber-300 hover:bg-amber-400/15'
              : 'text-slate-500 hover:bg-white/10 hover:text-slate-200'
          }`}
        >
          <svg
            viewBox="0 0 20 20"
            className="h-3.5 w-3.5"
            fill={starred ? 'currentColor' : 'none'}
            stroke="currentColor"
            strokeWidth="1.6"
            aria-hidden="true"
          >
            <path d="M10 2.5l2.3 4.66 5.14.75-3.72 3.63.88 5.12L10 14.24l-4.6 2.42.88-5.12L2.56 7.91l5.14-.75L10 2.5z" />
          </svg>
        </button>
      ) : null}
    </div>
  );
});
