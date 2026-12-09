'use client';

import type { CSSProperties, MouseEvent } from 'react';
import { CreativeCommonsLab } from '@/components/features/media/CreativeCommonsLab';
import { tokensToCssVars } from '@/lib/compilers/to-css-vars';
import { buildGoogleFontLoadPlan } from '@/lib/fonts/google-font-loaders';
import { resolvePreviewFontStack } from '@/lib/fonts/google-fonts';
import { shaderStyle } from '@/lib/shaders';
import type { PreviewPageId } from '@/store/workbench-types';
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

export interface PreviewPaneProps {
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

function SpecimenPage({
  preset,
  activeSampleUrl,
  onSelectSample,
}: Pick<PreviewPaneProps, 'preset' | 'activeSampleUrl' | 'onSelectSample'>) {
  return (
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
  );
}

/** Themed scrollable stage for one preset, including texture and ornament layers. */
export function PreviewPane({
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
          <SpecimenPage
            preset={preset}
            activeSampleUrl={activeSampleUrl}
            onSelectSample={onSelectSample}
          />
        )}
      </div>
    </div>
  );
}

/** Small header labeling each pane in side-by-side comparison mode. */
export function PaneLabel({ name, side }: { name: string; side: string }) {
  return (
    <div className="flex shrink-0 items-center justify-between gap-2 border-b border-white/10 bg-slate-900 px-3 py-1 font-mono text-[9px] text-slate-400">
      <span className="truncate">{name}</span>
      <span className="shrink-0 text-sky-300">{side}</span>
    </div>
  );
}
