'use client';

import { useMemo } from 'react';
import { ColorSwatchGroup } from '@/components/shared/ColorSwatchGroup';
import { FilterPillGroup } from '@/components/shared/FilterPillGroup';
import {
  countActiveQuickFilters,
  filterPresetsByFacets,
  type QuickFilters,
} from '@/lib/preset-filters';
import { useQuickFilters } from '@/store/quick-filter-context';
import { PRESETS } from '@/styles/registry';
import {
  ACCENT_ANY,
  ACCENT_SWATCH_COLORS,
  BASE_ANY,
  BASE_SWATCH_COLORS,
  CASE_ANY,
  CATEGORY_ANY,
  CORNER_ANY,
  ERA_ANY,
  FONT_ANY,
  MODE_ANY,
  ORNAMENT_ANY,
  SURFACE_ANY,
  VIBE_ANY,
} from './quick-filter-config';
import { QuickFilterHeader } from './QuickFilterHeader';
import { QuickFilterStatus } from './QuickFilterStatus';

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
      <QuickFilterHeader matchCount={matches.length} activeCount={activeCount} />

      <div className="space-y-2.5 border-t border-white/10 p-3">
        <QuickFilterStatus
          activeCount={activeCount}
          matchCount={matches.length}
          onReset={resetFilters}
        />

        <ColorSwatchGroup
          legend="Base color"
          options={BASE_ANY}
          value={filters.baseColor}
          colors={BASE_SWATCH_COLORS}
          onChange={(value) => update('baseColor', value)}
        />
        <ColorSwatchGroup
          legend="Accent color"
          options={ACCENT_ANY}
          value={filters.accentColor}
          colors={ACCENT_SWATCH_COLORS}
          onChange={(value) => update('accentColor', value)}
        />
        <FilterPillGroup
          legend="Mode"
          options={MODE_ANY}
          value={filters.mode}
          onChange={(value) => update('mode', value)}
        />
        <FilterPillGroup
          legend="Category"
          options={CATEGORY_ANY}
          value={filters.category}
          onChange={(value) => update('category', value)}
        />
        <FilterPillGroup
          legend="Era"
          options={ERA_ANY}
          value={filters.era}
          onChange={(value) => update('era', value)}
        />
        <FilterPillGroup
          legend="Vibe"
          options={VIBE_ANY}
          value={filters.vibe}
          onChange={(value) => update('vibe', value)}
        />
        <FilterPillGroup
          legend="Font style"
          options={FONT_ANY}
          value={filters.fontStyle}
          onChange={(value) => update('fontStyle', value)}
        />
        <FilterPillGroup
          legend="Case & mood"
          options={CASE_ANY}
          value={filters.caseMood}
          onChange={(value) => update('caseMood', value)}
        />
        <FilterPillGroup
          legend="Corners"
          options={CORNER_ANY}
          value={filters.corners}
          onChange={(value) => update('corners', value)}
        />
        <FilterPillGroup
          legend="Surface finish"
          options={SURFACE_ANY}
          value={filters.surface}
          onChange={(value) => update('surface', value)}
        />
        <FilterPillGroup
          legend="Ornaments"
          options={ORNAMENT_ANY}
          value={filters.ornament}
          onChange={(value) => update('ornament', value)}
        />
      </div>
    </details>
  );
}
