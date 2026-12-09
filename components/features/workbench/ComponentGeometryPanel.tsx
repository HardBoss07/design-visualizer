'use client';

import { useState } from 'react';
import { ColorField } from '@/components/shared/ColorField';
import { PanelSection } from '@/components/ui/PanelSection';
import { TinyButton } from '@/components/ui/TinyButton';
import type { InspectorColorRow } from '@/hooks/useElementInspector';
import { getLeafPath } from '@/lib/merge-tokens';
import { COMPONENT_LABELS } from '@/lib/token-utils';
import { useWorkbench } from '@/store/workbench-context';
import { COMPONENT_KEYS, type ComponentKey, type PreviewState } from '@/types/theme';
import { InspectorStateFields } from './InspectorStateFields';
import { ShapeBorderStudio } from './ShapeBorderStudio';

type ComponentStateTab = PreviewState | 'focus';

const STATE_OPTIONS: readonly { tab: ComponentStateTab; label: string }[] = [
  { tab: 'default', label: 'Default' },
  { tab: 'hover', label: 'Hover' },
  { tab: 'active', label: 'Active' },
  { tab: 'focus', label: 'Focus' },
  { tab: 'on', label: 'On' },
  { tab: 'off', label: 'Off' },
];

const STATE_KEYS = {
  default: 'defaultState',
  hover: 'hover',
  active: 'active',
  on: 'onState',
  off: 'offState',
} as const;

function resolveColorRows(tab: PreviewState): readonly InspectorColorRow[] {
  const rows: InspectorColorRow[] = [
    { field: 'bg', label: 'Background' },
    { field: 'text', label: 'Text' },
    { field: 'border', label: 'Border' },
  ];
  if (tab === 'default' || tab === 'on' || tab === 'off') {
    rows.push({ field: 'indicator', label: 'Indicator' });
  }
  return rows;
}

/**
 * Sidebar studio for editing any component family's geometry, shadow, and state tokens
 * without entering stage inspect mode.
 * @returns Component selector, state tabs, token fields, and the corner/border studio.
 */
export function ComponentGeometryPanel() {
  const [componentKey, setComponentKey] = useState<ComponentKey>('card');
  const [tab, setTab] = useState<ComponentStateTab>('default');
  const { baseTokens, setOverride, resetLeaf, hasOverride } = useWorkbench();

  const readTokenString = (path: readonly string[]) => {
    const value = getLeafPath(baseTokens, path);
    return typeof value === 'string' ? value : '';
  };

  const focusPrefix = ['geometry', componentKey, 'states', 'focusRing'] as const;
  const statePrefix =
    tab === 'focus' ? focusPrefix : ['geometry', componentKey, 'states', STATE_KEYS[tab]];

  return (
    <PanelSection
      title="Component Studio"
      hint={`${COMPONENT_LABELS[componentKey]} · edit tokens directly`}
    >
      <div className="mb-2 grid grid-cols-4 gap-1">
        {COMPONENT_KEYS.map((key) => (
          <TinyButton
            key={key}
            active={componentKey === key}
            pressed={componentKey === key}
            onClick={() => setComponentKey(key)}
          >
            {COMPONENT_LABELS[key]}
          </TinyButton>
        ))}
      </div>

      <div className="mb-2 flex flex-wrap gap-1">
        {STATE_OPTIONS.map((option) => (
          <TinyButton
            key={option.tab}
            active={tab === option.tab}
            pressed={tab === option.tab}
            onClick={() => setTab(option.tab)}
          >
            {option.label}
          </TinyButton>
        ))}
      </div>

      {tab === 'focus' ? (
        <div className="space-y-1.5">
          <ColorField
            label="Focus ring"
            value={readTokenString([...focusPrefix, 'color'])}
            onChange={(value) => setOverride([...focusPrefix, 'color'], value)}
            onReset={() => resetLeaf([...focusPrefix, 'color'])}
            modified={hasOverride([...focusPrefix, 'color'])}
          />
          <label className="block">
            <span className="mb-0.5 block font-mono text-[8px] tracking-wide text-slate-500 uppercase">
              Width
            </span>
            <input
              type="text"
              value={readTokenString([...focusPrefix, 'width'])}
              aria-label="Focus ring width"
              onChange={(event) => setOverride([...focusPrefix, 'width'], event.target.value)}
              className="h-6 w-full rounded border border-white/10 bg-black/40 px-1 font-mono text-[9px] text-sky-200 outline-none focus:border-sky-400"
            />
          </label>
          <label className="block">
            <span className="mb-0.5 block font-mono text-[8px] tracking-wide text-slate-500 uppercase">
              Offset
            </span>
            <input
              type="text"
              value={readTokenString([...focusPrefix, 'offset'])}
              aria-label="Focus ring offset"
              onChange={(event) => setOverride([...focusPrefix, 'offset'], event.target.value)}
              className="h-6 w-full rounded border border-white/10 bg-black/40 px-1 font-mono text-[9px] text-sky-200 outline-none focus:border-sky-400"
            />
          </label>
        </div>
      ) : (
        <InspectorStateFields
          activeState={tab}
          statePrefix={statePrefix}
          rows={resolveColorRows(tab)}
          readTokenString={readTokenString}
          isLeafModified={hasOverride}
          updateLeaf={setOverride}
          resetTokenLeaf={resetLeaf}
        />
      )}

      <div className="mt-2">
        <ShapeBorderStudio componentKey={componentKey} />
      </div>
    </PanelSection>
  );
}
