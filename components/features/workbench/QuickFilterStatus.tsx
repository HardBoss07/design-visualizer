interface QuickFilterStatusProps {
  activeCount: number;
  matchCount: number;
  onReset: () => void;
}

/** Explanatory status line, empty-match warning, and clear-filters action. */
export function QuickFilterStatus({ activeCount, matchCount, onReset }: QuickFilterStatusProps) {
  return (
    <>
      {activeCount > 0 && matchCount === 0 ? (
        <p
          role="status"
          className="rounded-lg border border-amber-400/40 bg-amber-400/10 px-2 py-1.5 text-[10px] leading-snug text-amber-100"
        >
          No styles match this filter combination. Relax a filter or clear all filters to re-enable
          random generation.
        </p>
      ) : null}

      <div className="flex items-center justify-between gap-2">
        <p className="text-[10px] leading-snug text-slate-500">
          {activeCount > 0
            ? `${activeCount} filter${activeCount === 1 ? '' : 's'} constrain random generation only.`
            : 'Pick visual qualities to constrain random generation. The catalog stays untouched.'}
        </p>
        {activeCount > 0 ? (
          <button
            type="button"
            onClick={onReset}
            className="shrink-0 rounded-md border border-white/15 bg-white/5 px-2 py-1 font-mono text-[9.5px] font-bold text-slate-200 transition hover:bg-white/10"
          >
            Clear filters
          </button>
        ) : null}
      </div>
    </>
  );
}
