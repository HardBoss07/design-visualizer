'use client';

import { CATEGORY_FULL_NAMES, type ThemePreset } from '@/types/theme';
import { PresetOrnamentLayer } from './PresetOrnamentLayer';
import { useInspectable } from './use-inspectable';

interface HeroHeaderProps {
  preset: ThemePreset;
}

export function HeroHeader({ preset }: HeroHeaderProps) {
  const card = useInspectable('heroHeader', 'Hero Header');
  const heading = useInspectable('typographyHeading', 'Hero Heading');
  const badge = useInspectable('badge', 'Hero Badge');

  return (
    <section className="ds-surface ds-hero dv-hero" aria-label="Aesthetic hero" {...card}>
      <div className="ds-hero-body">
        <div className="ds-hero-top">
          <div className="flex max-w-3xl min-w-0 flex-col gap-3">
            <div className="flex min-w-0 flex-wrap items-center gap-2">
              <span className="ds-kicker px-2.5 py-1" {...badge}>
                {preset.kicker}
              </span>
              <span className="ds-badge px-2.5 py-1">{preset.category}</span>
              <span className="ds-badge px-2.5 py-1 opacity-85">ERA: {preset.era}</span>
            </div>
            <h1 className="ds-headline ds-display" {...heading}>
              {preset.headline}
            </h1>
            <p className="ds-eyebrow opacity-75">{CATEGORY_FULL_NAMES[preset.category]}</p>
            <p className="max-w-2xl text-sm leading-relaxed opacity-90 sm:text-base">
              {preset.subline}
            </p>
          </div>

          <div className="flex shrink-0 flex-col items-end gap-3">
            <div className="dv-hero-badge-anchor">
              <PresetOrnamentLayer placement="hero-badge" />
            </div>
            <div className="ds-inset ds-hero-stamp">
              <div className="ds-eyebrow">Active profile</div>
              <div className="mt-1 text-lg font-bold tabular-nums">AESTHETIC #{preset.number}</div>
              <div className="ds-eyebrow mt-1 opacity-70">{preset.id.toUpperCase()}</div>
            </div>
          </div>
        </div>

        <div className="ds-hero-motifs">
          <span className="ds-eyebrow mr-1">Motifs</span>
          {preset.motifs.map((motif) => (
            <span key={motif} className="ds-badge px-2 py-0.5 text-[11px]">
              {motif}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
