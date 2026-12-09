'use client';

import { useEffect, useState } from 'react';
import { inspectableDefinition } from '@/lib/inspectable';
import { getLeafPath } from '@/lib/merge-tokens';
import { useWorkbench } from '@/store/workbench-context';
import type { PreviewState } from '@/types/theme';
import { ColorField } from './ColorField';
import { ShapeBorderStudio } from './ShapeBorderStudio';
import { PanelSection, ResetButton, TinyButton } from './ui';

const STATE_KEY: Record<PreviewState, string> = {
  default: 'defaultState',
  hover: 'hover',
  active: 'active',
  on: 'onState',
  off: 'offState',
};

interface ColorRow {
  field: string;
  label: string;
}

function colorRows(state: PreviewState): ColorRow[] {
  if (state === 'hover' || state === 'active') {
    return [
      { field: 'bg', label: 'Background' },
      { field: 'text', label: 'Text' },
      { field: 'border', label: 'Border' },
    ];
  }
  return [
    { field: 'bg', label: 'Background' },
    { field: 'text', label: 'Text' },
    { field: 'border', label: 'Border' },
    { field: 'indicator', label: 'Indicator' },
  ];
}

export function ElementInspector() {
  const {
    state,
    baseTokens,
    setOverride,
    resetLeaf,
    hasOverride,
    inspectElement,
    setForcedPreviewState,
  } = useWorkbench();
  const definition = inspectableDefinition(state.inspectedElement);
  const [activeState, setActiveState] = useState<PreviewState>('default');
  const [force, setForce] = useState(false);

  useEffect(() => {
    setActiveState('default');
    setForce(false);
    setForcedPreviewState('default');
  }, [state.inspectedElement, setForcedPreviewState]);

  if (!definition) {
    return (
      <PanelSection
        title="Element Inspector"
        hint="Shift + Click any element on the stage or toggle Inspect mode to edit."
      >
        <p className="rounded-md border border-dashed border-white/10 bg-white/[0.02] px-2 py-3 text-center font-mono text-[10px] text-slate-500">
          NO ELEMENT SELECTED
        </p>
      </PanelSection>
    );
  }

  const componentKey = definition.componentKey ?? 'card';
  const stateKey = STATE_KEY[activeState];
  const prefix = ['geometry', componentKey, 'states', stateKey] as const;

  const read = (path: readonly string[]): string => {
    const value = getLeafPath(baseTokens, path);
    return typeof value === 'string' ? value : '';
  };

  const chooseState = (next: PreviewState) => {
    setActiveState(next);
    if (force) setForcedPreviewState(next);
  };

  const toggleForce = () => {
    const next = !force;
    setForce(next);
    setForcedPreviewState(next ? activeState : 'default');
  };

  const resetElement = () => {
    if (definition.componentKey) resetLeaf(['geometry', definition.componentKey]);
    definition.tokenColors?.forEach((color) => resetLeaf(color.path));
    setActiveState('default');
    setForce(false);
    setForcedPreviewState('default');
  };

  return (
    <PanelSection
      title="Element Inspector"
      hint={definition.description}
      action={
        <div className="flex items-center gap-1">
          <ResetButton visible onClick={resetElement} label={`Reset ${definition.label}`} />
          <TinyButton onClick={() => inspectElement(null)} title="Close inspector">
            ✕
          </TinyButton>
        </div>
      }
    >
      <div className="mb-2 flex items-center justify-between gap-2 rounded-md border border-sky-400/30 bg-sky-400/10 px-2 py-1">
        <span className="truncate text-[10px] font-bold text-sky-200">{definition.label}</span>
        <TinyButton
          active={force}
          onClick={toggleForce}
          title="Force the edited state on the preview"
        >
          {force ? 'Force ON' : 'Force preview'}
        </TinyButton>
      </div>

      <div className="mb-2 flex flex-wrap gap-1">
        {definition.stateTabs.map((previewState) => (
          <TinyButton
            key={previewState}
            active={activeState === previewState}
            onClick={() => chooseState(previewState)}
          >
            {previewState === 'default'
              ? 'Default'
              : previewState === 'on'
                ? 'On'
                : previewState === 'off'
                  ? 'Off'
                  : previewState.charAt(0).toUpperCase() + previewState.slice(1)}
          </TinyButton>
        ))}
      </div>

      {definition.componentKey ? (
        <div className="space-y-1.5">
          {colorRows(activeState).map((row) => {
            const path = [...prefix, row.field];
            return (
              <ColorField
                key={row.field}
                label={row.label}
                value={read(path)}
                onChange={(value) => setOverride(path, value)}
                onReset={() => resetLeaf(path)}
                modified={hasOverride(path)}
              />
            );
          })}

          {(activeState === 'hover' || activeState === 'active') && (
            <label className="block">
              <span className="mb-0.5 block font-mono text-[8px] tracking-wide text-slate-500 uppercase">
                Box shadow
              </span>
              <input
                type="text"
                value={read([...prefix, 'shadow'])}
                onChange={(event) => setOverride([...prefix, 'shadow'], event.target.value)}
                className="h-6 w-full rounded border border-white/10 bg-black/40 px-1 font-mono text-[9px] text-sky-200 outline-none focus:border-sky-400"
              />
            </label>
          )}

          {activeState === 'hover' ? (
            <label className="block">
              <span className="mb-0.5 block font-mono text-[8px] tracking-wide text-slate-500 uppercase">
                Hover offset / scale
              </span>
              <input
                type="text"
                value={read([...prefix, 'scaleOrOffset'])}
                onChange={(event) => setOverride([...prefix, 'scaleOrOffset'], event.target.value)}
                className="h-6 w-full rounded border border-white/10 bg-black/40 px-1 font-mono text-[9px] text-sky-200 outline-none focus:border-sky-400"
              />
            </label>
          ) : null}
        </div>
      ) : null}

      {definition.tokenColors?.map((token) => (
        <div key={token.path.join('.')} className="mt-1.5">
          <ColorField
            label={token.label}
            value={read(token.path)}
            onChange={(value) => setOverride(token.path, value)}
            onReset={() => resetLeaf(token.path)}
            modified={hasOverride(token.path)}
          />
        </div>
      ))}

      {definition.componentKey ? (
        <div className="mt-2">
          <ShapeBorderStudio componentKey={definition.componentKey} />
        </div>
      ) : null}

      <p className="mt-2 font-mono text-[8px] leading-relaxed text-slate-600">
        Focus ring: {read(['geometry', componentKey, 'states', 'focusRing', 'color'])} ·{' '}
        {read(['geometry', componentKey, 'states', 'focusRing', 'width'])} · offset{' '}
        {read(['geometry', componentKey, 'states', 'focusRing', 'offset'])}
      </p>
    </PanelSection>
  );
}
