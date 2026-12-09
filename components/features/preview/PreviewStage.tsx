'use client';

import { type CSSProperties, type MouseEvent, useCallback } from 'react';
import { CreativeCommonsLab } from '@/components/features/media/CreativeCommonsLab';
import { StageStatusBar } from '@/components/shared/StageStatusBar';
import { tokensToCssVars } from '@/lib/compilers/to-css-vars';
import { buildGoogleFontLoadPlan } from '@/lib/fonts/google-font-loaders';
import { resolvePreviewFontStack } from '@/lib/fonts/google-fonts';
import { registerArbitraryInspect } from '@/lib/inspectable';
import { shaderStyle } from '@/lib/shaders';
import type { PreviewPageId } from '@/store/workbench-types';
import { useWorkbench } from '@/store/workbench-context';
import { getPresetById } from '@/styles/registry';
import type { PreviewState, ThemePreset, ThemeTokens } from '@/types/theme';
import { CodeTerminalCard } from './CodeTerminalCard';
import { ControlsCard } from './ControlsCard';
import { DataLedgerCard } from './DataLedgerCard';
import { EditorialCard } from './EditorialCard';
import { FeedbackStackCard } from './FeedbackStackCard';
import { FormControlsCard } from './FormControlsCard';
import { HeroHeader } from './HeroHeader';
import { IconGrid } from './IconGrid';
import { NavigationCard } from './NavigationCard';
import { PresetOrnamentLayer } from './PresetOrnamentLayer';
import { DashboardPage } from './pages/DashboardPage';
import { EditorialPage } from './pages/EditorialPage';
import { LandingPage } from './pages/LandingPage';
import { SiteFooterPreview } from './SiteFooterPreview';
import { SiteNavbarPreview } from './SiteNavbarPreview';
import { SpecimenStrip } from './SpecimenStrip';
import { TelemetryCard } from './TelemetryCard';

interface PreviewPaneProps {
  preset: ThemePreset;
  tokens: ThemeTokens;
  page: PreviewPageId;
  activeSampleUrl: string;
  onSelectSample: (url: string) => void;
  textureVisible: boolean;
  forcedPreviewState: PreviewState;
  highlightTargets: boolean;
  showOrnaments: boolean;
  onStageClickCapture?: (event: MouseEvent<HTMLDivElement>) => void;
}

function PreviewPane({
  preset,
  tokens,
  page,
  activeSampleUrl,
  onSelectSample,
  textureVisible,
  forcedPreviewState,
  highlightTargets,
  showOrnaments,
  onStageClickCapture,
}: PreviewPaneProps) {
  const fontPlan = buildGoogleFontLoadPlan(tokens.typography);
  const stageVars = {
    ...tokensToCssVars(tokens),
    ...fontPlan.styleVars,
    '--ds-font-display': resolvePreviewFontStack(tokens.typography.display),
    '--ds-font-body': resolvePreviewFontStack(tokens.typography.body),
    '--ds-font-mono': resolvePreviewFontStack(tokens.typography.mono),
  } as CSSProperties;

  return (
    <div
      className="ds-stage min-w-0 flex-1"
      style={stageVars}
      onClickCapture={onStageClickCapture}
      data-force-state={forcedPreviewState}
      data-highlight-targets={highlightTargets ? 'true' : 'false'}
    >
      {fontPlan.stylesheetUrl ? <link rel="stylesheet" href={fontPlan.stylesheetUrl} /> : null}
      <div
        className="ds-stage-texture pointer-events-none"
        aria-hidden="true"
        style={shaderStyle(
          tokens.texture.kind,
          tokens.texture.color ?? tokens.colors.border,
          textureVisible ? tokens.texture.opacity : 0,
          tokens.texture.scale,
        )}
      />

      {showOrnaments ? <PresetOrnamentLayer /> : null}

      <div className="ds-canvas">
        {page === 'dashboard' ? (
          <DashboardPage preset={preset} />
        ) : page === 'editorial' ? (
          <EditorialPage preset={preset} />
        ) : page === 'landing' ? (
          <LandingPage preset={preset} />
        ) : (
          <>
            <SiteNavbarPreview />
            <HeroHeader preset={preset} />

            <div className="ds-grid-3">
              <TelemetryCard />
              <EditorialCard preset={preset} />
              <ControlsCard />
            </div>

            <IconGrid preset={preset} />
            <SpecimenStrip preset={preset} />

            <div className="ds-grid-2">
              <NavigationCard />
              <FormControlsCard />
            </div>

            <div className="ds-grid-2">
              <DataLedgerCard />
              <FeedbackStackCard />
            </div>

            <CodeTerminalCard />

            <CreativeCommonsLab
              activeSampleUrl={activeSampleUrl}
              onSelectSample={onSelectSample}
              treatment={preset.imageTreatment}
            />

            <SiteFooterPreview />
          </>
        )}
      </div>
    </div>
  );
}

function PaneLabel({ name, side }: { name: string; side: string }) {
  return (
    <div className="flex shrink-0 items-center justify-between gap-2 border-b border-white/10 bg-slate-900 px-3 py-1 font-mono text-[9px] text-slate-400">
      <span className="truncate">{name}</span>
      <span className="shrink-0 text-sky-300">{side}</span>
    </div>
  );
}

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
