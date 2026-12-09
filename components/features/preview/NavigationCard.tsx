'use client';

import { useInspectable } from '@/hooks/useInspectable';
import { useNavigationPreview } from '@/hooks/usePreviewInteractions';

const TABS = ['Overview', 'Telemetry', 'Archive', 'Settings'] as const;
const FILTERS = ['All', 'Active', 'Draft', 'Pinned'] as const;
const BREADCRUMBS = ['Studio', 'Systems', 'Navigation'] as const;

/**
 * Interactive navigation specimen showing segmented tabs, breadcrumbs, and pill filters.
 * @returns Navigation specimen card.
 */
export function NavigationCard() {
  const { activeTab, filter, selectTab, selectFilter } = useNavigationPreview();
  const card = useInspectable('cardSurface', 'Navigation Card');
  const tab = useInspectable('navigationTab', 'Navigation Tab');
  const badge = useInspectable('badge', 'Pill Filter');

  return (
    <article className="ds-surface ds-panel flex flex-col gap-4" {...card}>
      <nav className="ds-nav" aria-label="Preview navigation">
        <div className="ds-nav-brand">
          <span className="ds-nav-mark" {...badge}>
            DV
          </span>
          <span className="text-sm">{activeTab === 0 ? 'Workbench' : TABS[activeTab]}</span>
        </div>
        <div className="ds-tab-row" role="tablist" aria-label="Sections" {...tab}>
          {TABS.map((item, index) => (
            <button
              key={item}
              type="button"
              role="tab"
              aria-selected={activeTab === index}
              data-state={activeTab === index ? 'on' : 'off'}
              className="ds-tab"
              onClick={() => selectTab(index)}
            >
              <span className="ds-tab-dot" aria-hidden="true" />
              {item}
            </button>
          ))}
        </div>
      </nav>

      <nav className="ds-breadcrumbs" aria-label="Breadcrumbs">
        {BREADCRUMBS.map((crumb, index) => (
          <span key={crumb} className="flex items-center gap-1">
            {index > 0 ? <span aria-hidden="true">/</span> : null}
            <span aria-current={index === BREADCRUMBS.length - 1 ? 'page' : undefined}>
              {crumb}
            </span>
          </span>
        ))}
        <span className="ml-auto opacity-60">04 / Navigation</span>
      </nav>

      <fieldset className="ds-pill-row m-0 border-0 p-0" aria-label="Filters" {...badge}>
        {FILTERS.map((item) => (
          <button
            key={item}
            type="button"
            className="ds-pill"
            aria-pressed={filter === item}
            onClick={() => selectFilter(item)}
          >
            {item}
          </button>
        ))}
      </fieldset>

      <p className="ds-mono text-[10px] leading-relaxed opacity-70">
        SEGMENTED TABS · ON/OFF STATE TOKENS · PILL FILTERS · BREADCRUMB TRAIL
      </p>
    </article>
  );
}
