'use client';

import { useState } from 'react';
import { useInspectable } from './use-inspectable';

const TABS = ['Overview', 'Telemetry', 'Archive', 'Settings'];
const FILTERS = ['All', 'Active', 'Draft', 'Pinned'];
const BREADCRUMBS = ['Studio', 'Systems', 'Navigation'];

export function NavigationCard() {
  const [activeTab, setActiveTab] = useState(0);
  const [filter, setFilter] = useState('All');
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
              onClick={() => setActiveTab(index)}
            >
              <span className="ds-tab-dot" aria-hidden="true" />
              {item}
            </button>
          ))}
        </div>
      </nav>

      <div className="ds-breadcrumbs" aria-label="Breadcrumbs">
        {BREADCRUMBS.map((crumb, index) => (
          <span key={crumb} className="flex items-center gap-1">
            {index > 0 ? <span aria-hidden="true">/</span> : null}
            <span aria-current={index === BREADCRUMBS.length - 1 ? 'page' : undefined}>
              {crumb}
            </span>
          </span>
        ))}
        <span className="ml-auto opacity-60">04 / Navigation</span>
      </div>

      <div className="ds-pill-row" role="group" aria-label="Filters" {...badge}>
        {FILTERS.map((item) => (
          <button
            key={item}
            type="button"
            className="ds-pill"
            aria-pressed={filter === item}
            onClick={() => setFilter(item)}
          >
            {item}
          </button>
        ))}
      </div>

      <p className="ds-mono text-[10px] leading-relaxed opacity-70">
        SEGMENTED TABS · ON/OFF STATE TOKENS · PILL FILTERS · BREADCRUMB TRAIL
      </p>
    </article>
  );
}
