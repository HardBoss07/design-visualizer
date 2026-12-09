'use client';

import { useEffect, useState, type ReactNode } from 'react';
import { useWorkbench } from '@/store/workbench-context';
import { PRESET_COUNT } from '@/styles/registry';
import { ThemeSelector } from './ThemeSelector';
import { PolarityToggle } from './PolarityToggle';
import { ColorTuner } from './ColorTuner';
import { CornerMatrix } from './CornerMatrix';
import { ElementInspector } from './ElementInspector';
import { ExportBar } from './ExportBar';
import { TinyButton } from './ui';

export function WorkbenchShell({ children }: { children: ReactNode }) {
  const {
    preset,
    state,
    stepPreset,
    resetAll,
    toggleTexture,
    toggleHighlightTargets,
    overrideCount,
    generateRandomAesthetic,
  } = useWorkbench();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.repeat) return;
      const target = event.target as HTMLElement | null;
      if (target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)) return;
      if (event.key === 'ArrowLeft') stepPreset(-1);
      if (event.key === 'ArrowRight') stepPreset(1);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [stepPreset]);

  return (
    <div className="flex h-dvh min-h-dvh flex-col overflow-hidden bg-slate-950 text-slate-100">
      <header className="z-40 flex h-14 shrink-0 items-center gap-3 border-b border-white/10 bg-[#0a0e14] px-3 sm:px-4">
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-sky-400 font-mono text-sm font-black text-slate-950">
            DV
          </span>
          <div className="hidden sm:block">
            <div className="text-xs font-bold tracking-[0.16em] uppercase">Design Visualizer</div>
            <div className="font-mono text-[9px] text-slate-500">
              {PRESET_COUNT} AESTHETICS · TOKEN ENGINE
            </div>
          </div>
        </div>

        <div className="mx-2 hidden h-7 w-px bg-white/10 sm:block" />

        <div className="min-w-0 flex-1">
          <div className="flex items-baseline gap-2">
            <span className="rounded bg-sky-400 px-1.5 py-0.5 font-mono text-[10px] font-bold text-slate-950">
              {preset.id.startsWith('random-') ? 'RANDOM' : `${preset.number} / ${PRESET_COUNT}`}
            </span>
            <span className="truncate text-xs font-semibold text-slate-100 sm:text-sm">
              {preset.name}
            </span>
          </div>
          <div className="truncate font-mono text-[9px] text-slate-500">
            {preset.category} · {preset.era} · {state.polarity.toUpperCase()} POLARITY
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <TinyButton
            active={state.highlightTargets}
            onClick={toggleHighlightTargets}
            title="Highlight every inspectable stage target"
          >
            Targets
          </TinyButton>
          <TinyButton
            active={state.textureVisible}
            onClick={toggleTexture}
            title="Toggle preview texture layer"
          >
            Grain
          </TinyButton>
          <TinyButton
            onClick={() => {
              resetAll();
              setMobileOpen(false);
            }}
            title="Reset all overrides"
          >
            Reset {overrideCount > 0 ? `(${overrideCount})` : ''}
          </TinyButton>
          <button
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            aria-label="Toggle inspector"
            aria-expanded={mobileOpen}
            className="rounded-md border border-white/15 bg-white/5 px-2.5 py-1.5 text-xs font-semibold lg:hidden"
          >
            {mobileOpen ? 'Close' : 'Inspector'}
          </button>
        </div>
      </header>

      <div className="relative flex min-h-0 flex-1">
        {mobileOpen ? (
          <button
            type="button"
            aria-label="Close inspector overlay"
            onClick={() => setMobileOpen(false)}
            className="absolute inset-0 z-30 bg-slate-950/70 backdrop-blur-sm lg:hidden"
          />
        ) : null}

        <aside
          className={`absolute inset-y-0 left-0 z-30 w-[88%] max-w-sm transform border-r border-white/10 bg-[#0a0e14] transition-transform duration-200 lg:static lg:z-auto lg:w-[390px] lg:max-w-none lg:translate-x-0 ${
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
                onClick={generateRandomAesthetic}
                title="Generate a brand-new hybrid aesthetic from every preset"
                className="w-full rounded-lg bg-emerald-500 px-4 py-3 text-sm font-semibold text-emerald-950 shadow-[0_0_22px_rgba(16,185,129,0.28)] transition hover:bg-emerald-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-300 active:bg-emerald-600 active:text-white"
              >
                <span aria-hidden="true" className="mr-1.5">
                  ✦
                </span>
                Generate Random Aesthetic
              </button>
              <PolarityToggle />
              <ElementInspector />
              <ColorTuner />
              <CornerMatrix />
              <ExportBar />
              <p className="px-1 pb-2 text-center font-mono text-[9px] leading-relaxed text-slate-600">
                100% client-side · ← / → to cycle presets
              </p>
            </div>
          </div>
        </aside>

        <main className="min-w-0 flex-1 overflow-y-auto">{children}</main>
      </div>
    </div>
  );
}
