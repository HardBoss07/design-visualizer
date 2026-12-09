'use client';

import { useState } from 'react';
import { useWorkbench } from '@/store/workbench-context';
import type { ComponentKey, CornerKey } from '@/types/theme';
import { COMPONENT_KEYS, CORNER_KEYS } from '@/types/theme';
import { COMPONENT_LABELS } from '@/lib/token-utils';
import { PanelSection, ResetButton, TinyButton } from './ui';

const SHORT: Record<CornerKey, string> = { tl: 'TL', tr: 'TR', br: 'BR', bl: 'BL' };

export function CornerMatrix() {
  const { baseTokens, setOverride, resetLeaf, hasOverride } = useWorkbench();
  const [unlinked, setUnlinked] = useState<Record<ComponentKey, boolean>>({
    card: false,
    buttonPrimary: false,
    buttonSecondary: false,
    badge: false,
    input: false,
    toggle: false,
    tab: false,
    alert: false,
  });

  const setCorner = (component: ComponentKey, corner: CornerKey, value: string) => {
    setOverride(['geometry', component, 'cornerShape'], 'custom');
    setOverride(['geometry', component, 'radius', corner], value);
  };

  const setAll = (component: ComponentKey, value: string) => {
    for (const corner of CORNER_KEYS) setCorner(component, corner, value);
  };

  return (
    <PanelSection
      title="Corner Geometry"
      hint="Linked applies one value to all four corners. Unlink to tune TL, TR, BR and BL independently."
    >
      <div className="space-y-2">
        {COMPONENT_KEYS.map((component) => {
          const radius = baseTokens.geometry[component].radius;
          const isUnlinked = unlinked[component];
          const modified = hasOverride(['geometry', component]);
          return (
            <div key={component} className="rounded-lg border border-white/10 bg-slate-950/40 p-2">
              <div className="mb-1.5 flex items-center justify-between gap-2">
                <span className="text-[10px] font-semibold text-slate-300">
                  {COMPONENT_LABELS[component]}
                </span>
                <div className="flex items-center gap-1">
                  <ResetButton
                    visible={modified}
                    onClick={() => resetLeaf(['geometry', component])}
                    label={`Reset ${COMPONENT_LABELS[component]}`}
                  />
                  <TinyButton
                    active={isUnlinked}
                    onClick={() =>
                      setUnlinked((current) => ({ ...current, [component]: !current[component] }))
                    }
                    title={isUnlinked ? 'Link all four corners' : 'Unlink corners'}
                  >
                    {isUnlinked ? 'Unlinked' : 'Linked'}
                  </TinyButton>
                </div>
              </div>

              {isUnlinked ? (
                <div className="grid grid-cols-4 gap-1">
                  {CORNER_KEYS.map((corner) => (
                    <label key={corner} className="space-y-0.5">
                      <span className="block text-center font-mono text-[8px] text-slate-500">
                        {SHORT[corner]}
                      </span>
                      <input
                        type="text"
                        value={radius[corner]}
                        aria-label={`${COMPONENT_LABELS[component]} ${SHORT[corner]} radius`}
                        onChange={(event) => setCorner(component, corner, event.target.value)}
                        className="h-6 w-full rounded border border-white/10 bg-black/40 px-1 text-center font-mono text-[9px] text-sky-200 outline-none focus:border-sky-400"
                      />
                    </label>
                  ))}
                </div>
              ) : (
                <input
                  type="text"
                  value={radius.tl}
                  aria-label={`${COMPONENT_LABELS[component]} radius (all corners)`}
                  onChange={(event) => setAll(component, event.target.value)}
                  className="h-6 w-full rounded border border-white/10 bg-black/40 px-2 font-mono text-[9px] text-sky-200 outline-none focus:border-sky-400"
                />
              )}
            </div>
          );
        })}
      </div>
    </PanelSection>
  );
}
