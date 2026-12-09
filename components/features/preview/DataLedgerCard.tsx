'use client';

import { useInspectable } from '@/hooks/useInspectable';

interface SparkBar {
  id: string;
  height: number;
}

interface LedgerRow {
  id: string;
  label: string;
  status: string;
  tone: string;
  value: number;
  spark: readonly SparkBar[];
}

function buildSparkBars(rowId: string, values: readonly number[]): readonly SparkBar[] {
  return values.map((height, step) => ({ id: `${rowId}-pt-${step + 1}`, height }));
}

const ROWS: readonly LedgerRow[] = [
  {
    id: 'AX-104',
    label: 'Signal Array',
    status: 'Active',
    tone: 'success',
    value: 82,
    spark: buildSparkBars('AX-104', [3, 5, 4, 7, 6, 9, 8]),
  },
  {
    id: 'AX-219',
    label: 'Texture Mesh',
    status: 'Pending',
    tone: 'warning',
    value: 54,
    spark: buildSparkBars('AX-219', [5, 4, 6, 3, 5, 4, 6]),
  },
  {
    id: 'AX-388',
    label: 'Token Sync',
    status: 'Failed',
    tone: 'danger',
    value: 21,
    spark: buildSparkBars('AX-388', [8, 7, 5, 4, 3, 2, 1]),
  },
  {
    id: 'AX-421',
    label: 'Palette Drift',
    status: 'Active',
    tone: 'success',
    value: 96,
    spark: buildSparkBars('AX-421', [2, 4, 6, 5, 7, 8, 10]),
  },
];

/**
 * Tabular data ledger specimen displaying status pills and inline trend sparklines.
 * @returns Data ledger preview card.
 */
export function DataLedgerCard() {
  const card = useInspectable('cardSurface', 'Ledger Surface');
  const row = useInspectable('tableRow', 'Table Row');
  const badge = useInspectable('badge', 'Status Badge');

  return (
    <article className="ds-surface ds-panel flex flex-col gap-3" {...card}>
      <div className="flex items-center justify-between gap-2 border-b border-current/20 pb-3">
        <span className="ds-eyebrow">08 / Data Ledger</span>
        <span className="ds-badge px-2 py-0.5 text-[10px]">SORT: VALUE ↓</span>
      </div>

      <div className="overflow-x-auto">
        <table className="ds-table">
          <thead>
            <tr>
              <th scope="col">Index ⇅</th>
              <th scope="col">Channel ⇅</th>
              <th scope="col">Status</th>
              <th scope="col">Load</th>
              <th scope="col">Trend</th>
            </tr>
          </thead>
          <tbody>
            {ROWS.map((item) => (
              <tr key={item.id} {...row}>
                <td className="font-bold">{item.id}</td>
                <td>{item.label}</td>
                <td>
                  <span className="ds-status" data-tone={item.tone} {...badge}>
                    {item.status}
                  </span>
                </td>
                <td className="tabular-nums">{item.value}%</td>
                <td>
                  <span className="ds-spark" aria-hidden="true">
                    {item.spark.map((bar) => (
                      <span
                        key={bar.id}
                        className="ds-spark-bar"
                        style={{ height: `${bar.height * 10}%` }}
                      />
                    ))}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="ds-card-foot ds-mono text-[10px] opacity-65">
        <span>{'ROWS 04 // TABULAR NUMERICS'}</span>
        <span>HOVER TO INSPECT ROW STATE</span>
      </div>
    </article>
  );
}
