'use client';

import { CreativeCommonsLab } from '@/components/media/CreativeCommonsLab';
import { HeroHeader } from '@/components/preview/HeroHeader';
import { SiteNavbarPreview } from '@/components/preview/SiteNavbarPreview';
import { SiteFooterPreview } from '@/components/preview/SiteFooterPreview';
import { TelemetryCard } from '@/components/preview/TelemetryCard';
import { EditorialCard } from '@/components/preview/EditorialCard';
import { ControlsCard } from '@/components/preview/ControlsCard';
import { IconGrid } from '@/components/preview/IconGrid';
import { SpecimenStrip } from '@/components/preview/SpecimenStrip';
import { NavigationCard } from '@/components/preview/NavigationCard';
import { FormControlsCard } from '@/components/preview/FormControlsCard';
import { DataLedgerCard } from '@/components/preview/DataLedgerCard';
import { FeedbackStackCard } from '@/components/preview/FeedbackStackCard';
import { CodeTerminalCard } from '@/components/preview/CodeTerminalCard';
import { PresetOrnamentLayer } from '@/components/preview/PresetOrnamentLayer';
import { tokensToCssVars } from '@/lib/compilers/to-css-vars';
import { resolvePreviewFontStack } from '@/lib/fonts/google-fonts';
import { shaderStyle } from '@/lib/shaders';
import { useWorkbench } from '@/store/workbench-context';

export function PreviewStage() {
  const {
    preset,
    tokens,
    state,
    setSample,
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
  } as React.CSSProperties;

  return (
    <div
      className="flex min-h-full flex-col bg-slate-950"
      data-inspect-active={isInspectActive ? 'true' : 'false'}
    >
      <div className="sticky top-0 z-30 flex h-9 shrink-0 items-center justify-between gap-2 border-b border-white/10 bg-[#0a0e14]/95 px-3 backdrop-blur">
        <span className="font-mono text-[10px] font-bold tracking-[0.16em] text-slate-400 uppercase">
          Preview Stage · {preset.ornament.name}
        </span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleInspectMode}
            aria-pressed={inspectMode}
            title={
              inspectMode
                ? 'Inspect mode is locked on - click to return to live preview'
                : 'Toggle Inspect mode, or hold Shift and click any stage element'
            }
            className={`rounded-md border px-2.5 py-1 font-mono text-[10px] font-bold tracking-wide transition ${
              inspectMode
                ? 'border-amber-200 bg-amber-400 text-slate-950 shadow-[0_0_10px_rgba(251,191,36,0.4)]'
                : isShiftHeld
                  ? 'border-amber-300/60 bg-amber-400/20 text-amber-200'
                  : 'border-slate-500 bg-slate-900 text-slate-200 hover:bg-slate-800'
            }`}
          >
            {inspectMode
              ? 'Inspect: ON'
              : isShiftHeld
                ? 'Inspect (Shift)'
                : 'Inspect: OFF (Shift+Click)'}
          </button>
          <button
            type="button"
            onClick={toggleOrnaments}
            aria-pressed={state.ornamentsEnabled}
            className={`rounded-md border px-2.5 py-1 font-mono text-[10px] font-bold tracking-wide transition ${
              state.ornamentsEnabled
                ? 'border-emerald-300 bg-emerald-400 text-slate-950'
                : 'border-slate-500 bg-slate-900 text-slate-200 hover:bg-slate-800'
            }`}
          >
            Ornaments: {state.ornamentsEnabled ? 'ON' : 'OFF'}
          </button>
        </div>
      </div>

      <div
        className="ds-stage flex-1"
        style={stageVars}
        data-force-state={state.forcedPreviewState}
        data-highlight-targets={state.highlightTargets ? 'true' : 'false'}
      >
        <div
          className="ds-stage-texture"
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
        </div>
      </div>
    </div>
  );
}
