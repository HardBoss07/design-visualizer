'use client';

import { type MouseEvent, useCallback } from 'react';
import { StageStatusBar } from '@/components/shared/StageStatusBar';
import { registerArbitraryInspect } from '@/lib/inspectable';
import { useWorkbench } from '@/store/workbench-context';
import { getPresetById } from '@/styles/registry';
import { PaneLabel, PreviewPane } from './PreviewPane';

/**
 * Live themed preview stage rendering switchable Specimen, Dashboard, Editorial, and Landing archetypes.
 * @returns Scrollable preview stage with sticky Page Switcher / Compare / Inspect / Ornaments controls.
 */
export function PreviewStage() {
  const {
    preset,
    tokens,
    state,
    setSample,
    setPreviewPage,
    toggleOrnaments,
    inspectMode,
    isShiftHeld,
    isInspectActive,
    toggleInspectMode,
    inspectElement,
    toggleComparison,
    setComparisonPreset,
  } = useWorkbench();

  const handleStageClickCapture = useCallback(
    (event: MouseEvent<HTMLDivElement>) => {
      if (!isInspectActive) return;
      const target = event.target instanceof Element ? event.target : null;
      const element = target instanceof HTMLElement ? target : target?.parentElement;
      if (!element) return;
      if (element.closest('[data-inspectable]')) return;
      event.preventDefault();
      event.stopPropagation();
      inspectElement(registerArbitraryInspect(element));
    },
    [inspectElement, isInspectActive],
  );

  const comparisonPreset = state.comparisonEnabled ? getPresetById(state.comparisonPresetId) : null;
  const stageInspectFlag = isInspectActive && !state.comparisonEnabled ? 'true' : 'false';

  return (
    <div
      className="flex min-h-full flex-col bg-slate-950"
      data-inspect-active={stageInspectFlag}
      data-preview-page={state.activePreviewPage}
    >
      <StageStatusBar
        ornamentName={preset.ornament.name}
        activePreviewPage={state.activePreviewPage}
        onSelectPreviewPage={setPreviewPage}
        inspectMode={inspectMode}
        isShiftHeld={isShiftHeld}
        ornamentsEnabled={state.ornamentsEnabled}
        onToggleInspectMode={toggleInspectMode}
        onToggleComparison={toggleComparison}
        comparisonEnabled={state.comparisonEnabled}
        comparisonPresetId={state.comparisonPresetId}
        onSelectComparePreset={setComparisonPreset}
        onToggleOrnaments={toggleOrnaments}
      />

      {comparisonPreset ? (
        <div className="grid flex-1 grid-cols-1 gap-px bg-white/10 lg:grid-cols-2">
          <div className="flex min-w-0 flex-col bg-slate-950">
            <PaneLabel name={preset.name} side="ACTIVE" />
            <PreviewPane
              preset={preset}
              tokens={tokens}
              page={state.activePreviewPage}
              activeSampleUrl={state.activeSampleUrl}
              onSelectSample={setSample}
              textureVisible={state.textureVisible}
              forcedPreviewState={state.forcedPreviewState}
              highlightTargets={state.highlightTargets}
              showOrnaments={state.ornamentsEnabled}
              onStageClickCapture={handleStageClickCapture}
            />
          </div>
          <div className="flex min-w-0 flex-col bg-slate-950">
            <PaneLabel name={comparisonPreset.name} side="BASELINE" />
            <PreviewPane
              preset={comparisonPreset}
              tokens={comparisonPreset.tokens}
              page={state.activePreviewPage}
              activeSampleUrl={state.activeSampleUrl}
              onSelectSample={setSample}
              textureVisible={state.textureVisible}
              forcedPreviewState="default"
              highlightTargets={false}
              showOrnaments={false}
            />
          </div>
        </div>
      ) : (
        <PreviewPane
          preset={preset}
          tokens={tokens}
          page={state.activePreviewPage}
          activeSampleUrl={state.activeSampleUrl}
          onSelectSample={setSample}
          textureVisible={state.textureVisible}
          forcedPreviewState={state.forcedPreviewState}
          highlightTargets={state.highlightTargets}
          showOrnaments={state.ornamentsEnabled}
          onStageClickCapture={handleStageClickCapture}
        />
      )}
    </div>
  );
}
