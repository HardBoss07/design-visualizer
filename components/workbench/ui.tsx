'use client';

import type { ReactNode } from 'react';

export function PanelSection({
  title,
  hint,
  action,
  children,
}: {
  title: string;
  hint?: string;
  action?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
      <div className="mb-2.5 flex items-start justify-between gap-2">
        <div>
          <h2 className="text-[10px] font-bold tracking-[0.18em] text-slate-400 uppercase">
            {title}
          </h2>
          {hint ? <p className="mt-1 text-[10px] leading-snug text-slate-500">{hint}</p> : null}
        </div>
        {action}
      </div>
      {children}
    </section>
  );
}

export function TinyButton({
  children,
  onClick,
  active = false,
  title,
  disabled = false,
}: {
  children: ReactNode;
  onClick?: () => void;
  active?: boolean;
  title?: string;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      title={title}
      disabled={disabled}
      onClick={onClick}
      className={`rounded-md border px-2 py-1 text-[11px] font-semibold transition disabled:cursor-not-allowed disabled:opacity-40 ${
        active
          ? 'border-sky-400 bg-sky-400 text-slate-950'
          : 'border-white/10 bg-white/5 text-slate-200 hover:bg-white/10'
      }`}
    >
      {children}
    </button>
  );
}

export function ResetButton({
  onClick,
  visible,
  label = 'Reset',
}: {
  onClick: () => void;
  visible: boolean;
  label?: string;
}) {
  if (!visible) return null;
  return (
    <button
      type="button"
      onClick={onClick}
      title={label}
      className="rounded border border-amber-400/40 bg-amber-400/10 px-1.5 py-0.5 text-[9px] font-bold tracking-wide text-amber-300 uppercase hover:bg-amber-400/20"
    >
      Reset
    </button>
  );
}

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
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  display: string;
  onChange: (value: number) => void;
  onReset: () => void;
  modified: boolean;
}) {
  return (
    <div className="space-y-1">
      <div className="flex items-center justify-between gap-2">
        <label className="text-[11px] font-medium text-slate-300">{label}</label>
        <div className="flex items-center gap-1.5">
          <span className="font-mono text-[10px] text-sky-300">{display}</span>
          <ResetButton onClick={onReset} visible={modified} />
        </div>
      </div>
      <input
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

export function ImmuneInput(props: {
  value: string;
  onChange: (value: string) => void;
  ariaLabel: string;
  placeholder?: string;
  type?: 'text' | 'search';
}) {
  return (
    <input
      type={props.type ?? 'text'}
      value={props.value}
      placeholder={props.placeholder}
      aria-label={props.ariaLabel}
      onChange={(event) => props.onChange(event.target.value)}
      className="h-8 w-full rounded-md border border-white/10 bg-slate-950/70 px-2 text-xs text-slate-100 outline-none placeholder:text-slate-600 focus:border-sky-400"
    />
  );
}
