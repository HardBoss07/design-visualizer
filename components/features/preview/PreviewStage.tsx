'use client';

import type { CSSProperties } from 'react';
import { CreativeCommonsLab } from '@/components/features/media/CreativeCommonsLab';
import { StageStatusBar } from '@/components/shared/StageStatusBar';
import { tokensToCssVars } from '@/lib/compilers/to-css-vars';
import { resolvePreviewFontStack } from '@/lib/fonts/google-fonts';
import { shaderStyle } from '@/lib/shaders';
import { useWorkbench } from '@/store/workbench-context';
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

/**
 * Live themed preview stage rendering switchable Specimen, Dashboard, Editorial, and Landing archetypes.
 * @returns Scrollable preview stage with sticky Page Switcher / Inspect / Ornaments status bar.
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
  } = useWorkbench();

  const stageVars = {
    ...tokensToCssVars(tokens),
    '--ds-font-display': resolvePreviewFontStack(tokens.typography.display),
    '--ds-font-body': resolvePreviewFontStack(tokens.typography.body),
    '--ds-font-mono': resolvePreviewFontStack(tokens.typography.mono),
  } as CSSProperties;

  return (
    <div
      className="flex min-h-full flex-col bg-slate-950"
      data-inspect-active={isInspectActive ? 'true' : 'false'}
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
        onToggleOrnaments={toggleOrnaments}
      />

      <div
        className="ds-stage flex-1"
        style={stageVars}
        data-force-state={state.forcedPreviewState}
        data-highlight-targets={state.highlightTargets ? 'true' : 'false'}
      >
        <div
          className="ds-stage-texture pointer-events-none"
          aria-hidden="true"
          style={shaderStyle(
            tokens.texture.kind,
            tokens.texture.color ?? tokens.colors.border,
            state.textureVisible ? tokens.texture.opacity : 0,
            tokens.texture.scale,
          )}
        />

        <PresetOrnamentLayer />

        <div className="ds-canvas">
          {state.activePreviewPage === 'dashboard' ? (
            <DashboardPage preset={preset} />
          ) : state.activePreviewPage === 'editorial' ? (
            <EditorialPage preset={preset} />
          ) : state.activePreviewPage === 'landing' ? (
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
                activeSampleUrl={state.activeSampleUrl}
                onSelectSample={setSample}
                treatment={preset.imageTreatment}
              />

              <SiteFooterPreview />
            </>
          )}
        </div>
      </div>
    </div>
  );
}
