'use client';

import type { CategoryFilter, CategorySummary } from '@/styles/registry';

/**
 * Props for the `CategoryFilterBar` molecule.
 */
export interface CategoryFilterBarProps {
  /** Ordered category counts from the preset registry. */
  summaries: readonly CategorySummary[];
  /** Currently selected category filter. */
  activeCategory: CategoryFilter;
  /** Callback invoked when a category filter button is pressed. */
  onSelectCategory: (category: CategoryFilter) => void;
}

/**
 * Filter button strip displaying each preset category and its catalog count.
 * @param props Category summaries, active filter, and selection callback.
 * @returns Wrapping category filter bar.
 */
export function CategoryFilterBar({
  summaries,
  activeCategory,
  onSelectCategory,
}: CategoryFilterBarProps) {
  return (
    <div className="flex flex-wrap gap-1">
      {summaries.map((summary) => {
        const selected = activeCategory === summary.category;
        return (
          <button
            key={summary.category}
            type="button"
            onClick={() => onSelectCategory(summary.category)}
            aria-pressed={selected}
            title={summary.fullName}
            className={`rounded-full border px-2 py-0.5 text-[10px] font-semibold transition ${
              selected
                ? 'border-sky-400 bg-sky-400 text-slate-950'
                : summary.count === 0
                  ? 'border-white/5 bg-white/[0.02] text-slate-500 hover:bg-white/5'
                  : 'border-white/10 bg-white/5 text-slate-300 hover:bg-white/10'
            }`}
          >
            {summary.label}
            <span className="ml-1 opacity-60">{summary.count}</span>
          </button>
        );
      })}
    </div>
  );
}
