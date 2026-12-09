'use client';

import type { CSSProperties } from 'react';
import { filterPresetsByFacets, hasActiveQuickFilters } from '@/lib/preset-filters';
import { useQuickFilters } from '@/store/quick-filter-context';
import { PRESETS } from '@/styles/registry';
import { ColorTuner } from './ColorTuner';
import { ComponentGeometryPanel } from './ComponentGeometryPanel';
import { CornerMatrix } from './CornerMatrix';
import { ElementInspector } from './ElementInspector';
import { ExportBar } from './ExportBar';
import { PolarityToggle } from './PolarityToggle';
import { QuickFilterPanel } from './QuickFilterPanel';
import { ThemeSelector } from './ThemeSelector';

/**
 * Props for the `WorkbenchSidebar` inspector drawer organism.
 */
export interface WorkbenchSidebarProps {
  /** Controls slide-in visibility on mobile viewports. */
  mobileOpen: boolean;
  /** Desktop width in pixels set by the resize handle. */
  sidebarWidth: number;
  /** Callback generating a new hybrid random aesthetic preset. */
  onGenerateRandomAesthetic: () => void;
}

/**
 * Immune left sidebar containing preset browsing, randomizer, token studios, and exporters.
 * @param props Mobile drawer state, desktop width, and randomizer callback.
 * @returns Sidebar `<aside>` panel.
 */
export function WorkbenchSidebar({
  mobileOpen,
  sidebarWidth,
  onGenerateRandomAesthetic,
}: WorkbenchSidebarProps) {
  const { filters } = useQuickFilters();
  const hasFilters = hasActiveQuickFilters(filters);
  const randomDisabled = hasFilters && filterPresetsByFacets(PRESETS, filters).length === 0;

  return (
    <aside
      style={{ '--dv-sidebar-w': `${sidebarWidth}px` } as CSSProperties}
      className={`absolute inset-y-0 left-0 z-30 w-[88%] max-w-sm transform border-r border-white/10 bg-[#0a0e14] transition-transform duration-200 lg:static lg:z-auto lg:w-[var(--dv-sidebar-w)] lg:max-w-none lg:shrink-0 lg:translate-x-0 ${
        mobileOpen ? 'translate-x-0' : '-translate-x-full'
      }`}
    >
      <div className="flex h-full flex-col">
        <div className="border-b border-white/10 px-3 py-2">
          <p className="font-mono text-[9px] tracking-wide text-slate-500 uppercase">
            Immune inspector · fixed contrast
          </p>
        </div>
        <div className="min-h-0 flex-1 space-y-2.5 overflow-y-auto p-2.5">
          <ThemeSelector />
          <button
            type="button"
            onClick={onGenerateRandomAesthetic}
            disabled={randomDisabled}
            title={
              randomDisabled
                ? 'No styles match the active random-generation filters. Relax or clear filters first.'
                : hasFilters
                  ? 'Generate a hybrid aesthetic from the styles matching the random-generation filters'
                  : 'Generate a brand-new hybrid aesthetic from every preset'
            }
            className="w-full rounded-lg bg-emerald-500 px-4 py-3 text-sm font-semibold text-emerald-950 shadow-[0_0_22px_rgba(16,185,129,0.28)] transition hover:bg-emerald-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-300 active:bg-emerald-600 active:text-white disabled:cursor-not-allowed disabled:bg-emerald-900 disabled:text-emerald-200/60 disabled:shadow-none"
          >
            <span aria-hidden="true" className="mr-1.5">
              ✦
            </span>
            Generate Random Aesthetic
          </button>
          <QuickFilterPanel />
          <PolarityToggle />
          <ElementInspector />
          <ComponentGeometryPanel />
          <ColorTuner />
          <CornerMatrix />
          <ExportBar />
          <p className="px-1 pb-2 text-center font-mono text-[9px] leading-relaxed text-slate-600">
            100% client-side · ← / → to cycle presets
          </p>
        </div>
      </div>
    </aside>
  );
}
