'use client';

import { contrastGrade, contrastRatio } from '@/lib/color-math';

/**
 * Props for the `ContrastBadge` WCAG ratio indicator atom.
 */
export interface ContrastBadgeProps {
  /** Short pair label such as `'Text / surface'`. */
  label: string;
  /** Foreground CSS color string. */
  foreground: string;
  /** Background CSS color string. */
  background: string;
}

function gradeBadgeClasses(grade: string): string {
  if (grade === 'AAA') return 'border-emerald-400/40 bg-emerald-400/20 text-emerald-300';
  if (grade === 'AA') return 'border-sky-400/40 bg-sky-400/20 text-sky-300';
  if (grade === 'AA Large') return 'border-amber-400/40 bg-amber-400/20 text-amber-300';
  return 'border-rose-400/40 bg-rose-400/20 text-rose-300';
}

/**
 * Displays live WCAG contrast ratio and grade (`AAA`, `AA`, `AA Large`, `Fail`) for two colors.
 * @param props Foreground/background pair and label.
 * @returns Contrast ratio badge row.
 */
export function ContrastBadge({ label, foreground, background }: ContrastBadgeProps) {
  const ratio = contrastRatio(foreground, background);
  const grade = contrastGrade(ratio);

  return (
    <div className="flex items-center justify-between gap-2 rounded border border-white/10 bg-slate-950/40 px-1.5 py-1">
      <span className="text-[9px] text-slate-400">{label}</span>
      <span
        className={`rounded border px-1 py-0.5 font-mono text-[8px] font-bold ${gradeBadgeClasses(grade)}`}
      >
        {ratio.toFixed(2)}:1 · {grade}
      </span>
    </div>
  );
}
