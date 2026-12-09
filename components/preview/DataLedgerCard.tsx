'use client';

import { useInspectable } from './use-inspectable';

const ROWS = [
  {
    id: 'AX-104',
    label: 'Signal Array',
    status: 'Active',
    tone: 'success',
    value: 82,
    spark: [3, 5, 4, 7, 6, 9, 8],
  },
  {
    id: 'AX-219',
    label: 'Texture Mesh',
    status: 'Pending',
    tone: 'warning',
    value: 54,
    spark: [5, 4, 6, 3, 5, 4, 6],
  },
  {
    id: 'AX-388',
    label: 'Token Sync',
    status: 'Failed',
    tone: 'danger',
    value: 21,
    spark: [8, 7, 5, 4, 3, 2, 1],
  },
  {
    id: 'AX-421',
    label: 'Palette Drift',
    status: 'Active',
    tone: 'success',
    value: 96,
    spark: [2, 4, 6, 5, 7, 8, 10],
  },
] as const;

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
                    {item.spark.map((height, index) => (
                      <span
                        key={`${item.id}-${index}`}
                        className="ds-spark-bar"
                        style={{ height: `${height * 10}%` }}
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
        <span>ROWS 04 // TABULAR NUMERICS</span>
        <span>HOVER TO INSPECT ROW STATE</span>
      </div>
    </article>
  );
}
