import type { PreviewPageId } from '@/store/workbench-types';
import { CATEGORY_FULL_NAMES } from '@/types/theme';
import { iconGridSection, specimenSection } from './html-core-extras';
import {
  controlsSection,
  editorialSection,
  heroSection,
  navbarSection,
  renderCoreSections,
  telemetrySection,
} from './html-core-sections';
import { escapeAttr, escapeHtml } from './html-escape';
import {
  codeTerminalSection,
  dataLedgerSection,
  feedbackStackSection,
  formControlsSection,
  navigationSection,
  renderExtendedSections,
} from './html-extended-sections';
import { footerSection } from './html-footer';
import type { HtmlCompileInput } from './html-types';

const PAGE_LABELS: ReadonlyArray<{ id: PreviewPageId; label: string }> = [
  { id: 'specimen', label: 'Specimen' },
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'editorial', label: 'Editorial' },
  { id: 'landing', label: 'Landing' },
];

const DASHBOARD_KPIS = [
  { label: 'Throughput', value: '99.94%', delta: '+0.12% / 24h' },
  { label: 'Active Nodes', value: '1,428', delta: '14 clusters online' },
  { label: 'Median Latency', value: '14.2 ms', delta: 'p95 at 28.6 ms' },
  { label: 'Error Budget', value: '0.06%', delta: 'Nominal threshold' },
] as const;

function renderDashboardPage(input: HtmlCompileInput, multiPage: boolean): string {
  const { preset, includeBothPolarities = false } = input;
  const kpis = DASHBOARD_KPIS.map(
    (kpi) => `          <div class="ds-inset u-p-4">
            <div class="ds-eyebrow u-op-75">${kpi.label}</div>
            <div class="ds-kpi-value">${kpi.value}</div>
            <div class="ds-mono u-xs-2 u-op-70 u-mt-1">${kpi.delta}</div>
          </div>`,
  ).join('\n');

  return [
    navbarSection(includeBothPolarities),
    `      <section class="ds-surface ds-panel" aria-label="Workspace telemetry overview">
        <div class="ds-card-head-row">
          <div>
            <span class="ds-eyebrow">Workspace / ${escapeHtml(preset.name)}</span>
            <h1 class="ds-headline ds-heading u-mt-1">Operations &amp; Telemetry Console</h1>
          </div>
          <div class="u-row">
            <span class="ds-kicker ds-badge--xs">NOMINAL</span>
            <button type="button" class="ds-btn-primary">Export Snapshot</button>
          </div>
        </div>
        <div class="ds-grid-4">
${kpis}
        </div>
      </section>`,
    `      <div class="ds-grid-2">`,
    telemetrySection(),
    dataLedgerSection(),
    `      </div>`,
    `      <div class="ds-grid-2">`,
    controlsSection(multiPage ? 'dashboard' : ''),
    feedbackStackSection(),
    `      </div>`,
    codeTerminalSection(),
    footerSection(),
  ].join('\n');
}

function renderEditorialPage(input: HtmlCompileInput): string {
  const { preset, tokens, includeBothPolarities = false } = input;
  return [
    navbarSection(includeBothPolarities),
    `      <article class="ds-surface ds-hero dv-hero" aria-label="Editorial lead article">
        <div class="ds-hero-body">
          <div class="ds-hero-top">
            <div class="hero-copy">
              <div class="u-row hero-eyebrow-row">
                <span class="ds-kicker ds-kicker--sm">${escapeHtml(preset.editorial.kicker)}</span>
                <span class="ds-mono u-xs u-op-75">${escapeHtml(preset.category)} / ${escapeHtml(preset.era)} / 6 min read</span>
              </div>
              <h1 class="ds-headline ds-display">${escapeHtml(preset.editorial.title)}</h1>
              <p class="ds-eyebrow u-op-75">${escapeHtml(CATEGORY_FULL_NAMES[preset.category])}</p>
              <p class="u-muted hero-subline">${escapeHtml(preset.editorial.excerpt)}</p>
            </div>
            <div class="u-col u-gap-2">
              <div class="ds-inset ds-hero-stamp">
                <div class="ds-eyebrow">Edition</div>
                <div class="hero-number">VOL. ${escapeHtml(preset.number)}</div>
                <div class="ds-eyebrow u-mt-1 u-op-70">${escapeHtml(preset.id.toUpperCase())}</div>
              </div>
              <button type="button" class="ds-btn-secondary">Cite Reference</button>
            </div>
          </div>
        </div>
      </article>`,
    `      <div class="ds-grid-2">`,
    `      <section class="ds-surface ds-panel" aria-label="Typographic scale">
        <div class="ds-card-head-row">
          <span class="ds-eyebrow">01 / Typographic Scale</span>
          <span class="ds-mono u-xs-2 u-op-70">${escapeHtml(preset.fontsLabel)}</span>
        </div>
        <div class="u-col u-gap-3">
          <div>
            <div class="ds-mono u-xs-2 u-op-65">Display Heading</div>
            <div class="ds-headline ds-heading u-mt-1">${escapeHtml(preset.headline)}</div>
          </div>
          <div>
            <div class="ds-mono u-xs-2 u-op-65">Lead Prose</div>
            <p class="u-xs u-lh-16 u-mt-1">${escapeHtml(preset.subline)}</p>
          </div>
          <blockquote class="ds-inset u-p-4 u-m0 u-xs u-lh-16">"${escapeHtml(preset.aiDirectives.vibe)}"</blockquote>
          <div class="ds-surface-alt u-p-4">
            <div class="ds-mono u-xs-2 u-op-65">Rules Summary</div>
            <div class="ds-mono u-xs u-mt-1">${escapeHtml(preset.rulesLabel)}</div>
          </div>
        </div>
      </section>`,
    editorialSection(preset),
    `      </div>`,
    navigationSection(),
    specimenSection(preset, tokens),
    footerSection(),
  ].join('\n');
}

function renderLandingPage(input: HtmlCompileInput, multiPage: boolean): string {
  const { preset, includeBothPolarities = false } = input;
  const rules = preset.aiDirectives.layoutRules
    .slice(0, 3)
    .map(
      (rule) =>
        `          <div class="u-row"><span class="ds-mono u-strong" aria-hidden="true">+</span><span class="u-xs">${escapeHtml(rule)}</span></div>`,
    )
    .join('\n');

  return [
    navbarSection(includeBothPolarities),
    heroSection(preset),
    iconGridSection(preset),
    `      <div class="ds-grid-2">`,
    telemetrySection(),
    editorialSection(preset),
    `      </div>`,
    `      <div class="ds-grid-2">`,
    `      <section class="ds-surface ds-panel" aria-label="Product launch call to action">
        <div class="ds-card-head">
          <div class="ds-card-head-row">
            <span class="ds-eyebrow">Release / ${escapeHtml(preset.era)}</span>
            <span class="ds-kicker ds-badge--xs">READY TO SHIP</span>
          </div>
          <h2 class="ds-card-title ds-headline ds-heading">Deploy ${escapeHtml(preset.name)} Across Every Surface</h2>
          <p class="ds-card-desc u-xs u-muted u-lh-16">${escapeHtml(preset.subline)}</p>
        </div>
        <div class="ds-inset u-p-4 u-col u-gap-2">
${rules}
        </div>
        <div class="ds-card-foot">
          <button type="button" class="ds-btn-secondary">Read Spec</button>
          <button type="button" class="ds-btn-primary">Start With ${escapeHtml(preset.name)}</button>
        </div>
      </section>`,
    formControlsSection(multiPage ? 'landing' : ''),
    `      </div>`,
    footerSection(),
  ].join('\n');
}

function renderSinglePage(
  page: PreviewPageId,
  input: HtmlCompileInput,
  multiPage: boolean,
): string {
  switch (page) {
    case 'dashboard':
      return renderDashboardPage(input, multiPage);
    case 'editorial':
      return renderEditorialPage(input);
    case 'landing':
      return renderLandingPage(input, multiPage);
    default:
      return `${renderCoreSections(input)}\n${renderExtendedSections(input)}`;
  }
}

/**
 * Render either the active preview page or all four switchable pages for standalone HTML export.
 */
export function renderHtmlCanvasContent(input: HtmlCompileInput): string {
  const activePage: PreviewPageId = input.activePreviewPage ?? 'specimen';
  const scope = input.htmlScope ?? 'current';

  if (scope !== 'all') {
    return renderSinglePage(activePage, input, false);
  }

  const tabs = PAGE_LABELS.map(
    (page) =>
      `          <button type="button" class="ds-page-tab" role="tab" data-page-tab="${escapeAttr(page.id)}" data-active="${page.id === activePage}" aria-selected="${page.id === activePage}">${escapeHtml(page.label)}</button>`,
  ).join('\n');

  const switcher = `      <nav class="ds-page-switcher" aria-label="Specimen page views">
        <span class="ds-eyebrow">Preview Views</span>
        <div class="ds-page-tabs" role="tablist" aria-label="Switch page archetype">
${tabs}
        </div>
      </nav>`;

  const views = PAGE_LABELS.map((page) => {
    const isActive = page.id === activePage;
    const hiddenAttr = isActive ? '' : ' hidden';
    return `      <section class="ds-page-view" data-page-view="${escapeAttr(page.id)}" data-active="${isActive}"${hiddenAttr}>
${renderSinglePage(page.id, input, true)}
      </section>`;
  }).join('\n');

  return `${switcher}\n${views}`;
}
