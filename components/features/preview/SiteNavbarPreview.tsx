'use client';

import { useState } from 'react';
import { useInspectable } from '@/hooks/useInspectable';

const LINKS = ['Overview', 'Systems', 'Archive', 'Specs'] as const;

/**
 * Interactive top navigation specimen demonstrating brand lockup, tabs, command chip, and CTA.
 * @returns Site navbar specimen block.
 */
export function SiteNavbarPreview() {
  const [active, setActive] = useState<string>(LINKS[0]);
  const surface = useInspectable('cardSurface', 'Site Navbar');
  const tab = useInspectable('navigationTab', 'Navbar Link');
  const search = useInspectable('badge', 'Navbar Command Search');
  const cta = useInspectable('buttonPrimary', 'Navbar CTA');

  return (
    <header className="dv-navbar" {...surface}>
      <div className="dv-navbar-brand">
        <span className="dv-navbar-mark" aria-hidden="true">
          DV
        </span>
        <span className="dv-navbar-title">Design Visualizer</span>
      </div>

      <nav className="dv-navbar-links" aria-label="Primary navigation">
        {LINKS.map((link) => (
          <button
            key={link}
            type="button"
            className="dv-navbar-link"
            data-active={link === active}
            aria-current={link === active ? 'page' : undefined}
            onClick={() => setActive(link)}
            {...tab}
          >
            {link}
          </button>
        ))}
      </nav>

      <div className="dv-navbar-actions">
        <button type="button" className="dv-navbar-search" {...search} title="Search tokens">
          <span className="dv-navbar-kbd" aria-hidden="true">
            ⌘K
          </span>
          <span>Search</span>
        </button>
        <button type="button" className="dv-navbar-cta" {...cta}>
          Launch
        </button>
      </div>
    </header>
  );
}
