'use client';

import { useInspectable } from '@/hooks/useInspectable';
import type { ThemePreset } from '@/types/theme';
import { CodeTerminalCard } from '../CodeTerminalCard';
import { ControlsCard } from '../ControlsCard';
import { DataLedgerCard } from '../DataLedgerCard';
import { FeedbackStackCard } from '../FeedbackStackCard';
import { SiteFooterPreview } from '../SiteFooterPreview';
import { SiteNavbarPreview } from '../SiteNavbarPreview';
import { TelemetryCard } from '../TelemetryCard';

const KPI_METRICS = [
  { label: 'Throughput', value: '99.94%', delta: '+0.12% / 24h' },
  { label: 'Active Nodes', value: '1,428', delta: '14 clusters online' },
  { label: 'Median Latency', value: '14.2 ms', delta: 'p95 at 28.6 ms' },
  { label: 'Error Budget', value: '0.06%', delta: 'Nominal threshold' },
] as const;

export interface PreviewPageProps {
  preset: ThemePreset;
}

/**
 * SaaS and telemetry workspace layout featuring top nav, KPI metrics, telemetry,
 * ledger, controls, feedback stack, and code terminal.
 */
export function DashboardPage({ preset }: PreviewPageProps) {
  const card = useInspectable('cardSurface', 'Dashboard Header Surface');
  const heading = useInspectable('typographyHeading', 'Dashboard Heading');
  const badge = useInspectable('badge', 'Dashboard Status Badge');
  const primaryBtn = useInspectable('buttonPrimary', 'Dashboard Primary CTA');

  return (
    <>
      <SiteNavbarPreview />

      <section className="ds-surface ds-panel" aria-label="Workspace telemetry overview" {...card}>
        <div className="ds-card-head-row">
          <div>
            <span className="ds-eyebrow">Workspace / {preset.name}</span>
            <h1 className="ds-headline ds-heading mt-1" {...heading}>
              Operations &amp; Telemetry Console
            </h1>
          </div>
          <div className="flex items-center gap-2">
            <span className="ds-kicker px-2.5 py-1" {...badge}>
              NOMINAL
            </span>
            <button type="button" className="ds-btn-primary" {...primaryBtn}>
              Export Snapshot
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {KPI_METRICS.map((metric) => (
            <div key={metric.label} className="ds-inset space-y-1 p-3.5">
              <div className="ds-eyebrow opacity-75">{metric.label}</div>
              <div className="text-xl font-bold tabular-nums">{metric.value}</div>
              <div className="ds-mono text-[10px] tabular-nums opacity-70">{metric.delta}</div>
            </div>
          ))}
        </div>
      </section>

      <div className="ds-grid-2">
        <TelemetryCard />
        <DataLedgerCard />
      </div>

      <div className="ds-grid-2">
        <ControlsCard />
        <FeedbackStackCard />
      </div>

      <CodeTerminalCard />

      <SiteFooterPreview />
    </>
  );
}
