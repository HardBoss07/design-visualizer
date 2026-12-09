'use client';

import { useState } from 'react';
import { useInspectable } from './use-inspectable';

function Switch({
  checked,
  onChange,
  label,
}: {
  checked: boolean;
  onChange: () => void;
  label: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      className="ds-switch"
      onClick={onChange}
    >
      <span className="ds-switch-thumb" />
    </button>
  );
}

export function ControlsCard() {
  const [texture, setTexture] = useState(true);
  const [alert, setAlert] = useState(false);
  const [tag, setTag] = useState('SECTOR-07');
  const [feedback, setFeedback] = useState('READY // Awaiting operator input...');
  const card = useInspectable('cardSurface', 'Controls Surface');
  const badge = useInspectable('badge', 'Status Badge');
  const toggle = useInspectable('toggleSwitch', 'Toggle Switch');
  const input = useInspectable('textInput', 'Command Input');
  const button = useInspectable('buttonPrimary', 'Set Button');

  const applyTag = () => {
    setFeedback(`TAG COMMITTED // ${tag.trim().toUpperCase() || 'UNTITLED'}`);
  };

  return (
    <article className="ds-surface ds-panel" {...card}>
      <div className="ds-card-head">
        <div className="ds-card-head-row">
          <span className="ds-eyebrow">03 / Controls</span>
          <span className="ds-badge px-2 py-0.5 text-[11px] font-bold" {...badge}>
            {alert ? 'ALERT' : 'ARMED'}
          </span>
        </div>

        <h2 className="ds-card-title ds-headline ds-heading">Tactile Input Matrix</h2>
      </div>

      <div className="ds-card-section">
        <div
          className="ds-surface-alt flex min-w-0 items-center justify-between gap-2 px-3 py-2.5"
          {...toggle}
        >
          <div className="min-w-0">
            <div className="text-xs font-bold">Surface Texture Grain</div>
            <div className="text-[11px] opacity-75">Ambient pattern &amp; scanlines</div>
          </div>
          <Switch
            checked={texture}
            onChange={() => setTexture((value) => !value)}
            label="Toggle surface texture"
          />
        </div>

        <div
          className="ds-surface-alt flex min-w-0 items-center justify-between gap-2 px-3 py-2.5"
          {...toggle}
        >
          <div className="min-w-0">
            <div className="text-xs font-bold">High-Alert Accent</div>
            <div className="text-[11px] opacity-75">Boost primary signal state</div>
          </div>
          <Switch
            checked={alert}
            onChange={() => setAlert((value) => !value)}
            label="Toggle alert mode"
          />
        </div>
      </div>

      <div className="ds-card-section">
        <label htmlFor="ds-console-input" className="ds-eyebrow block opacity-80">
          Command / Tag Label
        </label>
        <div className="flex gap-2">
          <input
            id="ds-console-input"
            type="text"
            value={tag}
            maxLength={18}
            onChange={(event) => setTag(event.target.value)}
            className="ds-input"
            {...input}
          />
          <button type="button" className="ds-btn-primary shrink-0" onClick={applyTag} {...button}>
            Set
          </button>
        </div>
      </div>

      <div className="ds-card-foot ds-mono text-[11px] opacity-80">{feedback}</div>
    </article>
  );
}
