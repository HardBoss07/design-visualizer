'use client';

import { useState } from 'react';
import { useInspectable } from './use-inspectable';

const INITIAL_GAIN = 82;

export function TelemetryCard() {
  const [gain, setGain] = useState(INITIAL_GAIN);
  const [pulse, setPulse] = useState(0);
  const card = useInspectable('cardSurface', 'Telemetry Surface');
  const badge = useInspectable('badge', 'Telemetry Badge');
  const button = useInspectable('buttonSecondary', 'Recalibrate Button');

  const recalibrate = () => {
    setGain((current) => (current >= 94 ? 68 : current + 6));
    setPulse((current) => current + 1);
  };

  return (
    <article className="ds-surface ds-panel" {...card}>
      <div className="ds-card-head">
        <div className="ds-card-head-row">
          <span className="ds-eyebrow">01 / Telemetry</span>
          <span className="ds-kicker px-2 py-0.5" {...badge}>
            NOMINAL
          </span>
        </div>

        <h2 className="ds-card-title ds-headline ds-heading">Core Output &amp; Load</h2>
        <p className="ds-card-desc text-xs opacity-80">
          Real-time tabular readouts calibrated to the active border and contrast rules.
        </p>

        <div className="ds-card-widget ds-inset space-y-3 p-4">
          <div className="flex items-baseline justify-between gap-3">
            <span className="ds-eyebrow opacity-75">Signal gain</span>
            <span className="text-2xl font-bold tabular-nums">{(gain * 1.2).toFixed(1)} dB</span>
          </div>
          <div className="ds-metric-track">
            <div className="ds-metric-fill" style={{ width: `${gain}%` }} />
          </div>
          <div className="grid grid-cols-3 gap-2 pt-1 text-[11px] tabular-nums">
            <div>
              <div className="opacity-65">FREQ</div>
              <div className="font-bold">440.0 Hz</div>
            </div>
            <div>
              <div className="opacity-65">TEMP</div>
              <div className="font-bold">31.4 °C</div>
            </div>
            <div className="text-right">
              <div className="opacity-65">DRIFT</div>
              <div className="font-bold">-0.02%</div>
            </div>
          </div>
        </div>
      </div>

      <div className="ds-card-foot text-[11px]">
        <span className="ds-mono opacity-75">CH-A // SYNC LOCKED · {pulse}</span>
        <button type="button" className="ds-btn-secondary" onClick={recalibrate} {...button}>
          Recalibrate
        </button>
      </div>
    </article>
  );
}
