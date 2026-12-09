'use client';

import { useInspectable } from '@/hooks/useInspectable';
import { CATEGORY_FULL_NAMES, type ThemePreset } from '@/types/theme';
import { PresetOrnamentLayer } from '../PresetOrnamentLayer';
import { EditorialCard } from '../EditorialCard';
import { NavigationCard } from '../NavigationCard';
import { SiteFooterPreview } from '../SiteFooterPreview';
import { SiteNavbarPreview } from '../SiteNavbarPreview';
import { SpecimenStrip } from '../SpecimenStrip';

export interface PreviewPageProps {
  preset: ThemePreset;
}

/**
 * Editorial and documentation layout featuring site navbar, article header,
 * typographic scale specimen, monograph card, navigation, and footer.
 */
export function EditorialPage({ preset }: PreviewPageProps) {
  const hero = useInspectable('heroHeader', 'Editorial Article Header');
  const heading = useInspectable('typographyHeading', 'Article Display Heading');
  const surface = useInspectable('cardSurface', 'Typographic Scale Card');
  const badge = useInspectable('badge', 'Edition Badge');
  const btnSecondary = useInspectable('buttonSecondary', 'Editorial Secondary Action');

  return (
    <>
      <SiteNavbarPreview />

      <article className="ds-surface ds-hero dv-hero" aria-label="Editorial lead article" {...hero}>
        <div className="ds-hero-body">
          <div className="ds-hero-top">
            <div className="flex max-w-3xl min-w-0 flex-col gap-3">
              <div className="flex min-w-0 flex-wrap items-center gap-2">
                <span className="ds-kicker px-2.5 py-1" {...badge}>
                  {preset.editorial.kicker}
                </span>
                <span className="ds-mono text-xs opacity-75">
                  {preset.category} / {preset.era} / 6 min read
                </span>
              </div>
              <h1 className="ds-headline ds-display" {...heading}>
                {preset.editorial.title}
              </h1>
              <p className="ds-eyebrow opacity-75">{CATEGORY_FULL_NAMES[preset.category]}</p>
              <p className="max-w-2xl text-sm leading-relaxed opacity-90 sm:text-base">
                {preset.editorial.excerpt}
              </p>
            </div>

            <div className="flex shrink-0 flex-col items-end gap-2">
              <div className="dv-hero-badge-anchor">
                <PresetOrnamentLayer placement="hero-badge" />
              </div>
              <div className="ds-inset ds-hero-stamp">
                <div className="ds-eyebrow">Edition</div>
                <div className="mt-1 text-lg font-bold tabular-nums">VOL. {preset.number}</div>
                <div className="ds-eyebrow mt-1 opacity-70">{preset.id.toUpperCase()}</div>
              </div>
              <button type="button" className="ds-btn-secondary" {...btnSecondary}>
                Cite Reference
              </button>
            </div>
          </div>
        </div>
      </article>

      <div className="ds-grid-2">
        <section className="ds-surface ds-panel" aria-label="Typographic scale" {...surface}>
          <div className="ds-card-head-row">
            <span className="ds-eyebrow">01 / Typographic Scale</span>
            <span className="ds-mono text-[10px] opacity-70">{preset.fontsLabel}</span>
          </div>

          <div className="space-y-4">
            <div>
              <div className="ds-mono text-[10px] opacity-65">Display Heading</div>
              <div className="ds-headline ds-heading mt-1" {...heading}>
                {preset.headline}
              </div>
            </div>

            <div>
              <div className="ds-mono text-[10px] opacity-65">Lead Prose</div>
              <p className="mt-1 text-sm leading-relaxed opacity-90">{preset.subline}</p>
            </div>

            <blockquote className="ds-inset m-0 p-4 text-xs leading-relaxed opacity-85">
              &ldquo;{preset.aiDirectives.vibe}&rdquo;
            </blockquote>

            <div className="ds-surface-alt space-y-1 p-3">
              <div className="ds-mono text-[10px] opacity-65">Rules Summary</div>
              <div className="ds-mono text-xs">{preset.rulesLabel}</div>
            </div>
          </div>
        </section>

        <EditorialCard preset={preset} />
      </div>

      <NavigationCard />

      <SpecimenStrip preset={preset} />

      <SiteFooterPreview />
    </>
  );
}
