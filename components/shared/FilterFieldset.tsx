import type { ReactNode } from 'react';

interface FilterFieldsetProps {
  legend: string;
  children: ReactNode;
}

/** Fieldset + uppercase legend wrapper shared by quick-filter control groups. */
export function FilterFieldset({ legend, children }: FilterFieldsetProps) {
  return (
    <fieldset className="min-w-0">
      <legend className="mb-1 font-mono text-[9px] font-bold tracking-wider text-slate-500 uppercase">
        {legend}
      </legend>
      {children}
    </fieldset>
  );
}
