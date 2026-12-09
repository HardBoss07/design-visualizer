import type { FilterOption } from '@/lib/preset-facets';
import { FilterFieldset } from './FilterFieldset';

interface FilterPillGroupProps<T extends string> {
  legend: string;
  options: readonly FilterOption<T>[];
  value: T;
  onChange: (value: T) => void;
}

/** Fieldset of selectable pill buttons for one filter facet. */
export function FilterPillGroup<T extends string>({
  legend,
  options,
  value,
  onChange,
}: FilterPillGroupProps<T>) {
  return (
    <FilterFieldset legend={legend}>
      <div className="flex flex-wrap gap-1">
        {options.map((option) => {
          const selected = option.value === value;
          return (
            <button
              key={option.value}
              type="button"
              aria-pressed={selected}
              title={option.label}
              onClick={() => onChange(option.value)}
              className={`rounded-full border px-2 py-0.5 text-[10px] font-semibold transition ${
                selected
                  ? 'border-sky-400 bg-sky-400 text-slate-950'
                  : 'border-white/10 bg-white/5 text-slate-300 hover:bg-white/10'
              }`}
            >
              {option.label}
            </button>
          );
        })}
      </div>
    </FilterFieldset>
  );
}
