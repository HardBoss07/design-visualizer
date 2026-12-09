'use client';

import { useMemo } from 'react';
import {
  ACCENT_COLOR_OPTIONS,
  BASE_COLOR_OPTIONS,
  CASE_MOOD_OPTIONS,
  CATEGORY_OPTIONS,
  CORNER_OPTIONS,
  ERA_OPTIONS,
  type FilterOption,
  FONT_STYLE_OPTIONS,
  ORNAMENT_OPTIONS,
  SURFACE_OPTIONS,
  VIBE_OPTIONS,
} from '@/lib/preset-facets';
import {
  countActiveQuickFilters,
  filterPresetsByFacets,
  type QuickFilters,
} from '@/lib/preset-filters';
import { useQuickFilters } from '@/store/quick-filter-context';
import { PRESET_COUNT, PRESETS } from '@/styles/registry';

const BASE_SWATCH_COLORS: Record<string, string> = {
  'white-light': '#f8fafc',
  'cream-warm': '#f2ead3',
  'grey-silver': '#a8b0ba',
  'black-dark': '#111318',
  blue: '#1d4e89',
  green: '#1f8a61',
  'red-warm': '#c2412d',
  purple: '#6d28d9',
};

const ACCENT_SWATCH_COLORS: Record<string, string> = {
  red: '#e32219',
  orange: '#f97316',
  'yellow-gold': '#eab308',
  green: '#16a34a',
  'cyan-teal': '#06b6d4',
  blue: '#2563eb',
  'purple-violet': '#7c3aed',
  pink: '#ec4899',
  monochrome: '#94a3b8',
};

const MODE_OPTIONS: readonly FilterOption<'light' | 'dark'>[] = [
  { value: 'light', label: 'Light mode' },
  { value: 'dark', label: 'Dark mode' },
];

function withAny<T extends string>(
  options: readonly FilterOption<T>[],
): readonly FilterOption<T | 'any'>[] {
  return [{ value: 'any', label: 'Any' }, ...options];
}

const MODE_ANY = withAny(MODE_OPTIONS);
const BASE_ANY = withAny(BASE_COLOR_OPTIONS);
const ACCENT_ANY = withAny(ACCENT_COLOR_OPTIONS);
const CATEGORY_ANY = withAny(CATEGORY_OPTIONS);
const ERA_ANY = withAny(ERA_OPTIONS);
const VIBE_ANY = withAny(VIBE_OPTIONS);
const FONT_ANY = withAny(FONT_STYLE_OPTIONS);
const CASE_ANY = withAny(CASE_MOOD_OPTIONS);
const CORNER_ANY = withAny(CORNER_OPTIONS);
const SURFACE_ANY = withAny(SURFACE_OPTIONS);
const ORNAMENT_ANY = withAny(ORNAMENT_OPTIONS);

interface PillsProps<T extends string> {
  legend: string;
  options: readonly FilterOption<T>[];
  value: T;
  onChange: (value: T) => void;
}

function FilterPills<T extends string>({ legend, options, value, onChange }: PillsProps<T>) {
  return (
    <fieldset className="min-w-0">
      <legend className="mb-1 font-mono text-[9px] font-bold tracking-wider text-slate-500 uppercase">
        {legend}
      </legend>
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
    </fieldset>
  );
}

interface SwatchProps<T extends string> {
  legend: string;
  options: readonly FilterOption<T>[];
  value: T;
  colors: Record<string, string>;
  onChange: (value: T) => void;
}

function ColorSwatches<T extends string>({
  legend,
  options,
  value,
  colors,
  onChange,
}: SwatchProps<T>) {
  return (
    <fieldset className="min-w-0">
      <legend className="mb-1 font-mono text-[9px] font-bold tracking-wider text-slate-500 uppercase">
        {legend}
      </legend>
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
    </fieldset>
  );
}

/**
 * Collapsible quick-filter drawer that narrows the catalog and constrains random generation
 * using visual facets instead of raw token names or hex codes.
 * @returns Quick-filter `<details>` panel.
 */
export function QuickFilterPanel() {
  const { filters, resetFilters, setFilter } = useQuickFilters();
  const matches = useMemo(() => filterPresetsByFacets(PRESETS, filters), [filters]);
  const activeCount = countActiveQuickFilters(filters);

  const update = <K extends keyof QuickFilters>(key: K, value: QuickFilters[K]) => {
    setFilter(key, value);
  };

  return (
    <details
      open
      className="group rounded-xl border border-white/10 bg-white/[0.03] [&_summary::-webkit-details-marker]:hidden"
    >
      <summary className="flex cursor-pointer list-none items-center justify-between gap-2 px-3 py-2">
        <span className="flex flex-wrap items-center gap-1.5">
          <span className="text-[10px] font-bold tracking-[0.18em] text-slate-400 uppercase">
            Random Generation Filters
          </span>
          <span className="rounded-full bg-white/10 px-1.5 py-0.5 font-mono text-[9px] text-slate-300">
            {matches.length} / {PRESET_COUNT} styles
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

      <div className="space-y-2.5 border-t border-white/10 p-3">
        {activeCount > 0 && matches.length === 0 ? (
          <p
            role="status"
            className="rounded-lg border border-amber-400/40 bg-amber-400/10 px-2 py-1.5 text-[10px] leading-snug text-amber-100"
          >
            No styles match this filter combination. Relax a filter or clear all filters to
            re-enable random generation.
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
              onClick={resetFilters}
              className="shrink-0 rounded-md border border-white/15 bg-white/5 px-2 py-1 font-mono text-[9.5px] font-bold text-slate-200 transition hover:bg-white/10"
            >
              Clear filters
            </button>
          ) : null}
        </div>

        <ColorSwatches
          legend="Base color"
          options={BASE_ANY}
          value={filters.baseColor}
          colors={BASE_SWATCH_COLORS}
          onChange={(value) => update('baseColor', value)}
        />
        <ColorSwatches
          legend="Accent color"
          options={ACCENT_ANY}
          value={filters.accentColor}
          colors={ACCENT_SWATCH_COLORS}
          onChange={(value) => update('accentColor', value)}
        />
        <FilterPills
          legend="Mode"
          options={MODE_ANY}
          value={filters.mode}
          onChange={(value) => update('mode', value)}
        />
        <FilterPills
          legend="Category"
          options={CATEGORY_ANY}
          value={filters.category}
          onChange={(value) => update('category', value)}
        />
        <FilterPills
          legend="Era"
          options={ERA_ANY}
          value={filters.era}
          onChange={(value) => update('era', value)}
        />
        <FilterPills
          legend="Vibe"
          options={VIBE_ANY}
          value={filters.vibe}
          onChange={(value) => update('vibe', value)}
        />
        <FilterPills
          legend="Font style"
          options={FONT_ANY}
          value={filters.fontStyle}
          onChange={(value) => update('fontStyle', value)}
        />
        <FilterPills
          legend="Case & mood"
          options={CASE_ANY}
          value={filters.caseMood}
          onChange={(value) => update('caseMood', value)}
        />
        <FilterPills
          legend="Corners"
          options={CORNER_ANY}
          value={filters.corners}
          onChange={(value) => update('corners', value)}
        />
        <FilterPills
          legend="Surface finish"
          options={SURFACE_ANY}
          value={filters.surface}
          onChange={(value) => update('surface', value)}
        />
        <FilterPills
          legend="Ornaments"
          options={ORNAMENT_ANY}
          value={filters.ornament}
          onChange={(value) => update('ornament', value)}
        />
      </div>
    </details>
  );
}
