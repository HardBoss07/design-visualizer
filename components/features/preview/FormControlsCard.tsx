'use client';

import { type InspectableProps, useInspectable } from '@/hooks/useInspectable';
import { useFormControlsPreview } from '@/hooks/usePreviewInteractions';

function ToggleRow({
  label,
  hint,
  checked,
  onChange,
  inspectProps,
}: {
  label: string;
  hint: string;
  checked: boolean;
  onChange: () => void;
  inspectProps: InspectableProps;
}) {
  return (
    <div className="flex min-w-0 items-center justify-between gap-3" {...inspectProps}>
      <div className="min-w-0">
        <div className="text-xs font-bold">{label}</div>
        <div className="text-[10px] opacity-65">{hint}</div>
      </div>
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
    </div>
  );
}

/**
 * Interactive form control showcase rendering switches, checkboxes, radios, slider, select, and validation inputs.
 * @returns Form controls preview card.
 */
export function FormControlsCard() {
  const {
    notify,
    sync,
    range,
    plan,
    choice,
    toggleNotify,
    toggleSync,
    setRangeValue,
    setPlanValue,
    setChoiceValue,
  } = useFormControlsPreview();

  const card = useInspectable('cardSurface', 'Form Surface');
  const toggle = useInspectable('toggleSwitch', 'Toggle Switch');
  const checkbox = useInspectable('checkbox', 'Checkbox');
  const radio = useInspectable('radio', 'Radio Group');
  const slider = useInspectable('rangeSlider', 'Range Slider');
  const select = useInspectable('select', 'Select Dropdown');
  const input = useInspectable('textInput', 'Text Input');

  return (
    <article className="ds-surface ds-panel flex flex-col gap-4" {...card}>
      <div className="flex min-w-0 flex-wrap items-center justify-between gap-2 border-b border-current/20 pb-3">
        <span className="ds-eyebrow">07 / Form Controls</span>
        <span className="ds-badge px-2 py-0.5 text-[10px]">ON / OFF STATES</span>
      </div>

      <div className="space-y-3">
        <ToggleRow
          label="Notifications"
          hint="Surface state changes live"
          checked={notify}
          onChange={toggleNotify}
          inspectProps={toggle}
        />
        <ToggleRow
          label="Background Sync"
          hint="Keep tokens aligned"
          checked={sync}
          onChange={toggleSync}
          inspectProps={toggle}
        />
      </div>

      <div className="ds-form-grid">
        <label className="ds-check-row" {...checkbox}>
          <input type="checkbox" className="ds-checkbox" defaultChecked />
          <span>Include texture</span>
        </label>
        <label className="ds-check-row" {...checkbox}>
          <input type="checkbox" className="ds-checkbox" />
          <span>Reduce motion</span>
        </label>
        <label className="ds-check-row" {...radio}>
          <input
            type="radio"
            name="ds-plan"
            className="ds-radio"
            checked={choice === 'radio-a'}
            onChange={() => setChoiceValue('radio-a')}
          />
          <span>Compact</span>
        </label>
        <label className="ds-check-row" {...radio}>
          <input
            type="radio"
            name="ds-plan"
            className="ds-radio"
            checked={choice === 'radio-b'}
            onChange={() => setChoiceValue('radio-b')}
          />
          <span>Comfortable</span>
        </label>
      </div>

      <div className="ds-field" {...slider}>
        <div className="flex items-center justify-between">
          <span className="ds-label">Density</span>
          <span className="ds-mono text-[10px]">{range}%</span>
        </div>
        <input
          type="range"
          min={0}
          max={100}
          value={range}
          onChange={(event) => setRangeValue(Number(event.target.value))}
          className="ds-range"
          aria-label="Density"
        />
      </div>

      <div className="ds-form-grid">
        <label className="ds-field" {...select}>
          <span className="ds-label">Workspace plan</span>
          <select
            className="ds-select"
            value={plan}
            onChange={(event) => setPlanValue(event.target.value)}
          >
            <option value="solo">Solo</option>
            <option value="studio">Studio</option>
            <option value="agency">Agency</option>
          </select>
        </label>
        <label className="ds-field" {...input}>
          <span className="ds-label">Email</span>
          <input className="ds-input" type="email" defaultValue="operator@studio.dev" />
        </label>
        <label className="ds-field" {...input}>
          <span className="ds-label">Valid state</span>
          <input className="ds-input" type="text" data-tone="valid" defaultValue="TOKEN-OK" />
        </label>
        <label className="ds-field" {...input}>
          <span className="ds-label">Error state</span>
          <input className="ds-input" type="text" data-tone="error" defaultValue="invalid input" />
        </label>
      </div>
    </article>
  );
}
