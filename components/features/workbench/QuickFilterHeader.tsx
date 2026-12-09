import { PRESET_COUNT } from '@/styles/registry';

interface QuickFilterHeaderProps {
  matchCount: number;
  activeCount: number;
}

/** Summary row for the quick-filter drawer: title, match count, active count. */
export function QuickFilterHeader({ matchCount, activeCount }: QuickFilterHeaderProps) {
  return (
    <summary className="flex cursor-pointer list-none items-center justify-between gap-2 px-3 py-2">
      <span className="flex flex-wrap items-center gap-1.5">
        <span className="text-[10px] font-bold tracking-[0.18em] text-slate-400 uppercase">
          Random Generation Filters
        </span>
        <span className="rounded-full bg-white/10 px-1.5 py-0.5 font-mono text-[9px] text-slate-300">
          {matchCount} / {PRESET_COUNT} styles
        </span>
        {activeCount > 0 ? (
          <span className="rounded-full bg-sky-400 px-1.5 py-0.5 font-mono text-[9px] font-bold text-slate-950">
            {activeCount} active
          </span>
        ) : null}
      </span>
      <span
        aria-hidden="true"
        className="text-[10px] text-slate-500 transition group-open:rotate-180"
      >
        ▾
      </span>
    </summary>
  );
}
