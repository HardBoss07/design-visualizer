'use client';

import { ColorField } from '@/components/shared/ColorField';
import { PanelSection } from '@/components/ui/PanelSection';
import { ResetButton } from '@/components/ui/ResetButton';
import { TinyButton } from '@/components/ui/TinyButton';
import { useElementInspector } from '@/hooks/useElementInspector';
import { type InspectableDefinition, inspectableDefinition } from '@/lib/inspectable';
import { useWorkbench } from '@/store/workbench-context';
import type { PreviewState } from '@/types/theme';
import { InspectorStateFields } from './InspectorStateFields';
import { ShapeBorderStudio } from './ShapeBorderStudio';

function formatStateTabLabel(previewState: PreviewState): string {
  if (previewState === 'default') return 'Default';
  if (previewState === 'on') return 'On';
  if (previewState === 'off') return 'Off';
  return previewState.charAt(0).toUpperCase() + previewState.slice(1);
}

function ElementInspectorBody({ definition }: { definition: InspectableDefinition }) {
  const {
    componentKey,
    activeState,
    force,
    statePrefix,
    rows,
    readTokenString,
    isLeafModified,
    updateLeaf,
    resetTokenLeaf,
    selectStateTab,
    toggleForceState,
    resetElementOverrides,
    closeInspector,
  } = useElementInspector(definition);

  return (
    <PanelSection
      title="Element Inspector"
      hint={definition.description}
      action={
        <div className="flex items-center gap-1">
          <ResetButton
            visible
            onClick={resetElementOverrides}
            label={`Reset ${definition.label}`}
          />
          <TinyButton
            onClick={closeInspector}
            title="Close inspector"
            ariaLabel="Close element inspector"
          >
            ✕
          </TinyButton>
        </div>
      }
    >
      <div className="mb-2 flex items-center justify-between gap-2 rounded-md border border-sky-400/30 bg-sky-400/10 px-2 py-1">
        <span className="truncate text-[10px] font-bold text-sky-200">{definition.label}</span>
        <TinyButton
          active={force}
          onClick={toggleForceState}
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
            onClick={() => selectStateTab(previewState)}
          >
            {formatStateTabLabel(previewState)}
          </TinyButton>
        ))}
      </div>

      {definition.componentKey ? (
        <InspectorStateFields
          activeState={activeState}
          statePrefix={statePrefix}
          rows={rows}
          readTokenString={readTokenString}
          isLeafModified={isLeafModified}
          updateLeaf={updateLeaf}
          resetTokenLeaf={resetTokenLeaf}
        />
      ) : null}

      {definition.tokenColors?.map((token) => (
        <div key={token.path.join('.')} className="mt-1.5">
          <ColorField
            label={token.label}
            value={readTokenString(token.path)}
            onChange={(value) => updateLeaf(token.path, value)}
            onReset={() => resetTokenLeaf(token.path)}
            modified={isLeafModified(token.path)}
          />
        </div>
      ))}

      {definition.componentKey ? (
        <div className="mt-2">
          <ShapeBorderStudio componentKey={definition.componentKey} />
        </div>
      ) : null}

      <p className="mt-2 font-mono text-[8px] leading-relaxed text-slate-600">
        Focus ring: {readTokenString(['geometry', componentKey, 'states', 'focusRing', 'color'])} ·{' '}
        {readTokenString(['geometry', componentKey, 'states', 'focusRing', 'width'])} · offset{' '}
        {readTokenString(['geometry', componentKey, 'states', 'focusRing', 'offset'])}
      </p>
    </PanelSection>
  );
}

function ArbitraryInspectorBody({ definition }: { definition: InspectableDefinition }) {
  const { inspectElement, setForcedPreviewState } = useWorkbench();
  const info = definition.arbitrary;
  if (!info) return null;

  const close = () => {
    setForcedPreviewState('default');
    inspectElement(null);
  };

  return (
    <PanelSection
      title="Element Inspector"
      hint={definition.description}
      action={
        <TinyButton onClick={close} title="Close inspector" ariaLabel="Close element inspector">
          ✕
        </TinyButton>
      }
    >
      <div className="mb-2 rounded-md border border-sky-400/30 bg-sky-400/10 px-2 py-1">
        <span className="truncate text-[10px] font-bold text-sky-200">{info.label}</span>
      </div>

      <dl className="space-y-1 font-mono text-[9px] text-slate-400">
        <div className="flex gap-2">
          <dt className="shrink-0 text-slate-500">tag</dt>
          <dd className="truncate">{info.tag}</dd>
        </div>
        {info.className ? (
          <div className="flex gap-2">
            <dt className="shrink-0 text-slate-500">class</dt>
            <dd className="break-all">{info.className}</dd>
          </div>
        ) : null}
      </dl>

      {info.tokenVars.length ? (
        <ul className="mt-2 space-y-1">
          {info.tokenVars.map((tokenVar) => (
            <li
              key={tokenVar.name}
              className="flex items-start justify-between gap-2 rounded border border-white/10 bg-white/[0.02] px-2 py-1 font-mono text-[9px]"
            >
              <span className="shrink-0 text-sky-300">{tokenVar.name}</span>
              <span className="truncate text-slate-300">{tokenVar.value}</span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-2 rounded-md border border-dashed border-white/10 bg-white/[0.02] px-2 py-2 text-center font-mono text-[9px] text-slate-500">
          NO COMPUTED --ds-* TOKEN BINDINGS ON THIS ELEMENT
        </p>
      )}
    </PanelSection>
  );
}

/**
 * Interactive stage element inspector displaying state color fields and shape/border controls.
 * @returns Empty prompt when no target is selected, or the active target's token editor.
 */
export function ElementInspector() {
  const { state } = useWorkbench();
  const definition = inspectableDefinition(state.inspectedElement);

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

  if (definition.arbitrary) {
    return <ArbitraryInspectorBody key={definition.target} definition={definition} />;
  }

  return <ElementInspectorBody key={definition.target} definition={definition} />;
}
