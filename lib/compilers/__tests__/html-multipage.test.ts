import { describe, expect, it } from 'vitest';
import { getPresetById } from '@/styles/registry';
import { compileHtmlDocument } from '../to-html';

const SWISS = getPresetById('swiss');

describe('multi-page HTML export compiler', () => {
  it('exports only the selected activePreviewPage when htmlScope is current', () => {
    const dashboardHtml = compileHtmlDocument({
      preset: SWISS,
      tokens: SWISS.tokens,
      polarity: SWISS.polarity,
      ornamentsEnabled: true,
      activeSampleUrl: '/samples/geometric-architecture.svg',
      activePreviewPage: 'dashboard',
      htmlScope: 'current',
    });

    expect(dashboardHtml).toContain('Operations &amp; Telemetry Console');
    expect(dashboardHtml).not.toContain('data-page-switcher');
    expect(dashboardHtml).not.toContain('data-page-view=');
    expect(dashboardHtml).not.toContain('06 / Creative Commons Lab');
  });

  it('exports all four switchable pages when htmlScope is all', () => {
    const allPagesHtml = compileHtmlDocument({
      preset: SWISS,
      tokens: SWISS.tokens,
      polarity: SWISS.polarity,
      ornamentsEnabled: true,
      activeSampleUrl: '/samples/geometric-architecture.svg',
      activePreviewPage: 'editorial',
      htmlScope: 'all',
    });

    expect(allPagesHtml).toContain('data-page-tab="specimen"');
    expect(allPagesHtml).toContain('data-page-tab="dashboard"');
    expect(allPagesHtml).toContain('data-page-tab="editorial"');
    expect(allPagesHtml).toContain('data-page-tab="landing"');

    expect(allPagesHtml).toContain('data-page-view="specimen" data-active="false" hidden');
    expect(allPagesHtml).toContain('data-page-view="editorial" data-active="true"');
    expect(allPagesHtml).toContain('data-page-view="dashboard" data-active="false" hidden');
    expect(allPagesHtml).toContain('data-page-view="landing" data-active="false" hidden');
  });
});
