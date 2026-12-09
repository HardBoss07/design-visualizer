'use client';

import { useMemo, useState } from 'react';
import {
  CATEGORY_SUMMARIES,
  filterPresets,
  PRESET_COUNT,
  type CategoryFilter,
} from '@/styles/registry';
import { useWorkbench } from '@/store/workbench-context';
import { PanelSection, TinyButton } from './ui';

export function ThemeSelector() {
  const { state, preset, setPresetId, stepPreset, shuffle } = useWorkbench();
  const [category, setCategory] = useState<CategoryFilter>('all');
  const [query, setQuery] = useState('');

  const results = useMemo(() => filterPresets(category, query), [category, query]);

  return (
    <PanelSection
      title="Aesthetic Library"
      hint={`${results.length} of ${CATEGORY_SUMMARIES[0].count} styles · ${
        preset.id.startsWith('random-') ? 'random hybrid' : `${preset.number}/${PRESET_COUNT}`
      }`}
      action={
        <div className="flex items-center gap-1">
          <TinyButton onClick={() => stepPreset(-1)} title="Previous style">
            ←
          </TinyButton>
          <TinyButton onClick={() => stepPreset(1)} title="Next style">
            →
          </TinyButton>
          <TinyButton onClick={shuffle} title="Random style">
            ⤨
          </TinyButton>
        </div>
      }
    >
      <div className="space-y-2">
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder={`Search ${PRESET_COUNT} presets, motifs, fonts…`}
          aria-label="Search presets"
          className="h-8 w-full rounded-md border border-white/10 bg-slate-950/70 px-2 text-xs text-slate-100 outline-none placeholder:text-slate-600 focus:border-sky-400"
        />

        <div className="flex flex-wrap gap-1">
          {CATEGORY_SUMMARIES.map((summary) => (
            <button
              key={summary.category}
              type="button"
              onClick={() => setCategory(summary.category)}
              aria-pressed={category === summary.category}
              title={summary.fullName}
              className={`rounded-full border px-2 py-0.5 text-[10px] font-semibold transition ${
                category === summary.category
                  ? 'border-sky-400 bg-sky-400 text-slate-950'
                  : summary.count === 0
                    ? 'border-white/5 bg-white/[0.02] text-slate-500 hover:bg-white/5'
                    : 'border-white/10 bg-white/5 text-slate-300 hover:bg-white/10'
              }`}
            >
              {summary.label}
              <span className="ml-1 opacity-60">{summary.count}</span>
            </button>
          ))}
        </div>

        <div className="max-h-60 space-y-1 overflow-y-auto pr-1">
          {results.length === 0 ? (
            <p className="py-4 text-center text-[11px] text-slate-500">
              {category !== 'all' &&
              CATEGORY_SUMMARIES.find((item) => item.category === category)?.count === 0
                ? `No styles in ${category} yet.`
                : 'No styles match.'}
            </p>
          ) : (
            results.map((item) => {
              const active = item.id === state.activePresetId;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setPresetId(item.id)}
                  aria-current={active}
                  className={`flex w-full items-center gap-2 rounded-lg border px-2 py-1.5 text-left transition ${
                    active
                      ? 'border-sky-400/60 bg-sky-400/15'
                      : 'border-transparent bg-white/[0.02] hover:border-white/10 hover:bg-white/[0.06]'
                  }`}
                >
                  <span
                    className={`w-6 shrink-0 rounded px-1 py-0.5 text-center font-mono text-[9px] font-bold ${
                      active ? 'bg-sky-400 text-slate-950' : 'bg-white/10 text-slate-400'
                    }`}
                  >
                    {item.number}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[11px] font-semibold text-slate-100">
                      {item.headline}
                    </span>
                    <span className="block truncate text-[9px] text-slate-500">
                      {item.category} · {item.era}
                    </span>
                  </span>
                </button>
              );
            })
          )}
        </div>
      </div>
    </PanelSection>
  );
}
