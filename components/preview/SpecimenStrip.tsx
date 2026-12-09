'use client';

import type { ThemePreset } from '@/types/theme';
import { useInspectable } from './use-inspectable';

const SWATCHES: Array<{ label: string; variable: string }> = [
  { label: 'Canvas', variable: '--ds-bg-page' },
  { label: 'Surface', variable: '--ds-bg-surface' },
  { label: 'Ink', variable: '--ds-text-primary' },
  { label: 'Primary', variable: '--ds-accent-primary' },
  { label: 'Highlight', variable: '--ds-accent-highlight' },
];

interface SpecimenStripProps {
  preset: ThemePreset;
}

export function SpecimenStrip({ preset }: SpecimenStripProps) {
  const card = useInspectable('cardSurface', 'Specimen Surface');
  const heading = useInspectable('typographyHeading', 'Specimen Heading');
  const badge = useInspectable('badge', 'Specimen Swatch');

  return (
    <section className="ds-surface ds-panel" aria-label="Typography and palette specimen" {...card}>
      <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
        <div className="max-w-xl space-y-2">
          <span className="ds-eyebrow">05 / Design Tokens &amp; Palette</span>
          <h3 className="ds-headline text-xl sm:text-2xl" {...heading}>
            {preset.fontsLabel}
          </h3>
          <p className="text-xs opacity-85 sm:text-sm">{preset.rulesLabel}</p>
          <p className="ds-mono text-[10px] opacity-65">TABLE 1024 // MOBILE 640 // TOUCH 44</p>
        </div>

        <div className="ds-specimen-grid max-w-2xl flex-1">
          {SWATCHES.map((swatch) => (
            <div key={swatch.label} className="ds-swatch" {...badge}>
              <div
                className="ds-swatch-dot"
                style={{ backgroundColor: `var(${swatch.variable})` }}
              />
              <span className="mt-2 opacity-70">{swatch.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
