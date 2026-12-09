import { CATEGORY_FULL_NAMES, type ThemePreset } from '@/types/theme';
import { iconGridSection, specimenSection } from './html-core-extras';
import { escapeHtml } from './html-escape';
import type { HtmlCompileInput } from './html-types';

const NAV_LINKS = ['Overview', 'Systems', 'Archive', 'Specs'] as const;

export function navbarSection(includeBothPolarities: boolean): string {
  const links = NAV_LINKS.map(
    (link, index) =>
      `          <button type="button" class="dv-navbar-link" data-nav-link data-active="${index === 0}">${link}</button>`,
  ).join('\n');
  const themeToggle = includeBothPolarities
    ? `          <button type="button" class="dv-navbar-search" data-theme-toggle aria-label="Toggle light and dark theme"><span aria-hidden="true">◐</span><span data-theme-toggle-label>Light / Dark</span></button>\n`
    : '';
  return `      <header class="dv-navbar" aria-label="Site navbar">
        <div class="dv-navbar-brand">
          <span class="dv-navbar-mark" aria-hidden="true">DV</span>
          <span class="dv-navbar-title">Design Visualizer</span>
        </div>
        <nav class="dv-navbar-links" aria-label="Primary navigation">
${links}
        </nav>
        <div class="dv-navbar-actions">
${themeToggle}          <button type="button" class="dv-navbar-search" title="Search tokens"><span class="dv-navbar-kbd" aria-hidden="true">⌘K</span><span>Search</span></button>
          <button type="button" class="dv-navbar-cta">Launch</button>
        </div>
      </header>`;
}

export function heroSection(preset: ThemePreset): string {
  const motifs = preset.motifs
    .map((motif) => `<span class="ds-badge ds-badge--hero">${escapeHtml(motif)}</span>`)
    .join('');
  return `      <section class="ds-surface ds-hero dv-hero" aria-label="Aesthetic hero">
        <div class="ds-hero-body">
          <div class="ds-hero-top">
            <div class="hero-copy">
              <div class="u-row hero-eyebrow-row">
                <span class="ds-kicker ds-kicker--sm">${escapeHtml(preset.kicker)}</span>
                <span class="ds-badge ds-badge--sm">${escapeHtml(preset.category)}</span>
                <span class="ds-badge ds-badge--sm u-op-85">ERA: ${escapeHtml(preset.era)}</span>
              </div>
              <h1 class="ds-headline ds-display">${escapeHtml(preset.headline)}</h1>
              <p class="ds-eyebrow u-op-75">${escapeHtml(CATEGORY_FULL_NAMES[preset.category])}</p>
              <p class="u-muted hero-subline">${escapeHtml(preset.subline)}</p>
            </div>
            <div class="u-none">
              <div class="ds-inset ds-hero-stamp">
                <div class="ds-eyebrow">Active profile</div>
                <div class="hero-number">AESTHETIC #${escapeHtml(preset.number)}</div>
                <div class="ds-eyebrow u-mt-1 u-op-70">${escapeHtml(preset.id.toUpperCase())}</div>
              </div>
            </div>
          </div>
          <div class="ds-hero-motifs"><span class="ds-eyebrow hero-motif-label">Motifs</span>${motifs}</div>
        </div>
      </section>`;
}

export function telemetrySection(): string {
  return `      <article class="ds-surface ds-panel">
        <div class="ds-card-head">
          <div class="panel-head">
            <span class="ds-eyebrow">01 / Telemetry</span>
            <span class="ds-kicker ds-badge--xs">NOMINAL</span>
          </div>
          <h2 class="ds-card-title ds-headline ds-heading">Core Output &amp; Load</h2>
          <p class="ds-card-desc u-xs u-muted">Real-time tabular readouts calibrated to the active border and contrast rules.</p>
          <div class="ds-card-widget ds-inset u-p-4">
            <div class="u-row u-between">
              <span class="ds-eyebrow u-op-75">Signal gain</span>
              <span data-telemetry-value class="telemetry-value">98.4 dB</span>
            </div>
            <div class="ds-metric-track u-mt-3"><div class="ds-metric-fill" data-telemetry-bar style="--v:82%"></div></div>
            <div class="u-grid-3 telemetry-grid">
              <div><div class="u-op-65">FREQ</div><div class="u-strong">440.0 Hz</div></div>
              <div><div class="u-op-65">TEMP</div><div class="u-strong">31.4 °C</div></div>
              <div class="u-right"><div class="u-op-65">DRIFT</div><div class="u-strong">-0.02%</div></div>
            </div>
          </div>
        </div>
        <div class="ds-card-foot card-foot--sm">
          <span class="ds-mono u-muted">CH-A // SYNC LOCKED · <span data-telemetry-pulse>0</span></span>
          <button type="button" class="ds-btn-secondary" data-telemetry-recalibrate>Recalibrate</button>
        </div>
      </article>`;
}

export function editorialSection(preset: ThemePreset): string {
  return `      <article class="ds-surface ds-panel">
        <div class="ds-card-head">
          <div class="panel-head">
            <span class="ds-eyebrow">02 / Monograph</span>
            <span class="ds-badge ds-badge--xs">VOL. XXIV</span>
          </div>
          <div class="ds-card-widget ds-surface-alt u-row u-between editorial-widget">
            <div>
              <div class="ds-eyebrow u-op-75">Archival dispatch</div>
              <div class="editorial-kicker">${escapeHtml(preset.editorial.kicker)}</div>
            </div>
            <div class="ds-grille editorial-grille" aria-hidden="true"></div>
          </div>
          <h2 class="ds-card-title ds-headline ds-heading">${escapeHtml(preset.editorial.title)}</h2>
          <p class="ds-card-desc u-xs u-muted u-lh-16">${escapeHtml(preset.editorial.excerpt)}</p>
        </div>
        <div class="ds-card-foot">
          <div class="ds-mono u-muted u-xs-2">
            <div>ED. ARCHIVE</div>
            <div>REF // ${escapeHtml(preset.number)}-${escapeHtml(preset.era.slice(0, 4))}</div>
          </div>
          <button type="button" class="ds-btn-primary">Inspect Spec →</button>
        </div>
      </article>`;
}

function switchRow(label: string, hint: string, checked: boolean, name: string): string {
  return `        <div class="ds-surface-alt u-row u-between switch-row">
          <div><div class="u-xs u-strong">${label}</div><div class="switch-hint">${hint}</div></div>
          <button type="button" class="ds-switch" role="switch" aria-checked="${checked}" data-switch data-switch-name="${name}" aria-label="${label}"><span class="ds-switch-thumb"></span></button>
        </div>`;
}

export function controlsSection(idSuffix = ''): string {
  const inputId = `ds-console-input${idSuffix ? `-${idSuffix}` : ''}`;
  return `      <article class="ds-surface ds-panel">
        <div class="ds-card-head">
          <div class="panel-head">
            <span class="ds-eyebrow">03 / Controls</span>
            <span class="ds-badge ds-badge--xs u-strong" data-control-badge>ARMED</span>
          </div>
          <h2 class="ds-card-title ds-headline ds-heading">Tactile Input Matrix</h2>
        </div>
        <div class="u-col u-gap-3">
${switchRow('Surface Texture Grain', 'Ambient pattern &amp; scanlines', true, 'texture')}
${switchRow('High-Alert Accent', 'Boost primary signal state', false, 'alert')}
        </div>
        <div class="u-col u-gap-3">
          <label for="${inputId}" class="ds-eyebrow u-op-80">Command / Tag Label</label>
          <div class="u-row control-row">
            <input id="${inputId}" type="text" class="ds-input" value="SECTOR-07" maxlength="18" data-control-input />
            <button type="button" class="ds-btn-primary u-none" data-control-apply>Set</button>
          </div>
        </div>
        <div class="ds-card-foot ds-mono u-op-80 card-foot--sm" data-control-feedback>READY // Awaiting operator input...</div>
      </article>`;
}

/**
 * Render the primary specimen sections (navbar, hero, core cards, icons, and token table).
 *
 * @param input Compiled HTML document input configuration.
 * @returns HTML markup for the top half of the standalone specimen.
 */
export function renderCoreSections(input: HtmlCompileInput): string {
  return [
    navbarSection(input.includeBothPolarities ?? false),
    heroSection(input.preset),
    `      <div class="ds-grid-3">`,
    telemetrySection(),
    editorialSection(input.preset),
    controlsSection(),
    `      </div>`,
    iconGridSection(input.preset),
    specimenSection(input.preset, input.tokens),
  ].join('\n');
}
