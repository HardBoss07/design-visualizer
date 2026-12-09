'use client';

import { useInspectable } from '@/hooks/useInspectable';
import type { ThemePreset } from '@/types/theme';
import { EditorialCard } from '../EditorialCard';
import { FormControlsCard } from '../FormControlsCard';
import { HeroHeader } from '../HeroHeader';
import { IconGrid } from '../IconGrid';
import { SiteFooterPreview } from '../SiteFooterPreview';
import { SiteNavbarPreview } from '../SiteNavbarPreview';
import { TelemetryCard } from '../TelemetryCard';

export interface PreviewPageProps {
  preset: ThemePreset;
}

/**
 * Product and marketing layout featuring site navbar, hero header,
 * icon feature grid, highlight cards, signup/CTA block, and footer.
 */
export function LandingPage({ preset }: PreviewPageProps) {
  const ctaCard = useInspectable('cardSurface', 'Landing CTA Surface');
  const heading = useInspectable('typographyHeading', 'Landing CTA Heading');
  const primaryBtn = useInspectable('buttonPrimary', 'Landing Primary CTA');
  const secondaryBtn = useInspectable('buttonSecondary', 'Landing Secondary CTA');
  const badge = useInspectable('badge', 'Landing Feature Badge');

  return (
    <>
      <SiteNavbarPreview />

      <HeroHeader preset={preset} />

      <IconGrid preset={preset} />

      <div className="ds-grid-2">
        <TelemetryCard />
        <EditorialCard preset={preset} />
      </div>

      <div className="ds-grid-2">
        <section
          className="ds-surface ds-panel"
          aria-label="Product launch call to action"
          {...ctaCard}
        >
          <div className="ds-card-head">
            <div className="ds-card-head-row">
              <span className="ds-eyebrow">Release / {preset.era}</span>
              <span className="ds-kicker px-2 py-0.5" {...badge}>
                READY TO SHIP
              </span>
            </div>
            <h2 className="ds-card-title ds-headline ds-heading" {...heading}>
              Deploy {preset.name} Across Every Surface
            </h2>
            <p className="ds-card-desc text-xs leading-relaxed opacity-85 sm:text-sm">
              {preset.subline}
            </p>
          </div>

          <div className="ds-inset space-y-2 p-4 text-xs">
            {preset.aiDirectives.layoutRules.slice(0, 3).map((rule) => (
              <div key={rule} className="flex items-start gap-2">
                <span className="ds-mono font-bold opacity-75" aria-hidden="true">
                  +
                </span>
                <span className="opacity-90">{rule}</span>
              </div>
            ))}
          </div>

          <div className="ds-card-foot">
            <button type="button" className="ds-btn-secondary" {...secondaryBtn}>
              Read Spec
            </button>
            <button type="button" className="ds-btn-primary" {...primaryBtn}>
              Start With {preset.name}
            </button>
          </div>
        </section>

        <FormControlsCard />
      </div>

      <SiteFooterPreview />
    </>
  );
}
