import type { FilterOption } from '@/lib/preset-facets';
import { FilterFieldset } from './FilterFieldset';

interface ColorSwatchGroupProps<T extends string> {
  legend: string;
  options: readonly FilterOption<T>[];
  value: T;
  colors: Record<string, string>;
  onChange: (value: T) => void;
}

/** Fieldset of round color swatches with an `any` reset swatch. */
export function ColorSwatchGroup<T extends string>({
  legend,
  options,
  value,
  colors,
  onChange,
}: ColorSwatchGroupProps<T>) {
  return (
    <FilterFieldset legend={legend}>
      <div className="flex flex-wrap items-center gap-1.5">
        {options.map((option) => {
          const selected = option.value === value;
          const isAny = option.value === 'any';
          return (
            <button
              key={option.value}
              type="button"
              aria-pressed={selected}
              aria-label={`${legend}: ${option.label}`}
              title={option.label}
              onClick={() => onChange(option.value)}
              style={isAny ? undefined : { backgroundColor: colors[option.value] }}
              className={`relative grid h-7 w-7 place-items-center rounded-full border-2 shadow-inner transition ${
                isAny ? 'bg-slate-800' : ''
              } ${
                selected
                  ? 'border-sky-300 ring-2 ring-sky-400/50'
                  : 'border-white/25 hover:border-white/60'
              }`}
            >
              {isAny ? (
                <span aria-hidden="true" className="text-[12px] font-bold text-slate-300">
                  /
                </span>
              ) : null}
            </button>
          );
        })}
      </div>
    </FilterFieldset>
  );
}
