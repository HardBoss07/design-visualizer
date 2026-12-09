'use client';

import { useId } from 'react';
import { ResetButton } from './ResetButton';

/**
 * Props for the labeled workbench range `SliderRow` atom.
 */
export interface SliderRowProps {
  /** Human-readable control label. */
  label: string;
  /** Current numeric slider value. */
  value: number;
  /** Minimum slider value. */
  min: number;
  /** Maximum slider value. */
  max: number;
  /** Step increment. */
  step: number;
  /** Formatted readout string shown beside the reset trigger. */
  display: string;
  /** Invoked with the updated numeric value on change. */
  onChange: (value: number) => void;
  /** Invoked when resetting the slider value. */
  onReset: () => void;
  /** Shows the reset button when true. */
  modified: boolean;
}

/**
 * Accessible range slider row with associated `<label>`, formatted value readout, and reset trigger.
 * @param props Slider bounds, value, display text, and handlers.
 * @returns Labeled slider control row.
 */
export function SliderRow({
  label,
  value,
  min,
  max,
  step,
  display,
  onChange,
  onReset,
  modified,
}: SliderRowProps) {
  const inputId = useId();

  return (
    <div className="space-y-1">
      <div className="flex items-center justify-between gap-2">
        <label htmlFor={inputId} className="text-[11px] font-medium text-slate-300">
          {label}
        </label>
        <div className="flex items-center gap-1.5">
          <span className="font-mono text-[10px] text-sky-300">{display}</span>
          <ResetButton onClick={onReset} visible={modified} />
        </div>
      </div>
      <input
        id={inputId}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
        className="w-full accent-sky-400"
        aria-label={label}
      />
    </div>
  );
}
