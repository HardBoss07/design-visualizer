import type { ThemePreset } from '@/types/theme';
import { escapeHtml } from './html-escape';
import { iconGridSection, specimenSection } from './html-core-extras';
import type { HtmlCompileInput } from './html-types';

const NAV_LINKS = ['Overview', 'Systems', 'Archive', 'Specs'] as const;

function navbarSection(): string {
  const links = NAV_LINKS.map(
    (link, index) =>
      `          <button type="button" class="dv-navbar-link" data-nav-link data-active="${index === 0}">${link}</button>`,
  ).join('\n');
  return `      <header class="dv-navbar" aria-label="Site navbar">
        <div class="dv-navbar-brand">
          <span class="dv-navbar-mark" aria-hidden="true">DV</span>
          <span class="dv-navbar-title">Design Visualizer</span>
        </div>
        <nav class="dv-navbar-links" aria-label="Primary navigation">
${links}
        </nav>
        <div class="dv-navbar-actions">
          <button type="button" class="dv-navbar-search" title="Search tokens"><span class="dv-navbar-kbd" aria-hidden="true">⌘K</span><span>Search</span></button>
          <button type="button" class="dv-navbar-cta">Launch</button>
        </div>
      </header>`;
}

function heroSection(preset: ThemePreset): string {
  const motifs = preset.motifs
    .map(
      (motif) =>
        `<span class="ds-badge" style="padding:0.2rem 0.5rem;font-size:0.68rem">${escapeHtml(motif)}</span>`,
    )
    .join('');
  return `      <section class="ds-surface ds-hero dv-hero" aria-label="Aesthetic hero">
        <div class="ds-hero-body">
          <div class="ds-hero-top">
            <div style="max-width:48rem">
              <div class="u-row" style="margin-bottom:0.75rem">
                <span class="ds-kicker" style="padding:0.25rem 0.6rem">${escapeHtml(preset.kicker)}</span>
                <span class="ds-badge" style="padding:0.25rem 0.6rem">${escapeHtml(preset.category)}</span>
                <span class="ds-badge" style="padding:0.25rem 0.6rem;opacity:0.85">ERA: ${escapeHtml(preset.era)}</span>
              </div>
              <h1 class="ds-headline ds-display">${escapeHtml(preset.headline)}</h1>
              <p class="u-muted" style="max-width:44rem;font-size:0.92rem;line-height:1.6">${escapeHtml(preset.subline)}</p>
            </div>
            <div style="flex:none">
              <div class="ds-inset ds-hero-stamp">
                <div class="ds-eyebrow">Active profile</div>
                <div style="margin-top:0.25rem;font-size:1.1rem;font-weight:700">AESTHETIC #${escapeHtml(preset.number)}</div>
                <div class="ds-eyebrow" style="margin-top:0.25rem;opacity:0.7">${escapeHtml(preset.id.toUpperCase())}</div>
              </div>
            </div>
          </div>
          <div class="ds-hero-motifs"><span class="ds-eyebrow" style="margin-right:0.25rem">Motifs</span>${motifs}</div>
        </div>
      </section>`;
}

function telemetrySection(): string {
  return `      <article class="ds-surface ds-panel">
        <div class="ds-card-head">
          <div class="ds-card-head-row">
            <span class="ds-eyebrow">01 / Telemetry</span>
            <span class="ds-kicker" style="padding:0.15rem 0.5rem">NOMINAL</span>
          </div>
          <h2 class="ds-card-title ds-headline ds-heading">Core Output &amp; Load</h2>
          <p class="ds-card-desc u-xs u-muted">Real-time tabular readouts calibrated to the active border and contrast rules.</p>
          <div class="ds-card-widget ds-inset u-p-4">
            <div class="u-row u-between">
              <span class="ds-eyebrow" style="opacity:0.75">Signal gain</span>
              <span data-telemetry-value style="font-size:1.5rem;font-weight:700">98.4 dB</span>
            </div>
            <div class="ds-metric-track" style="margin-top:0.75rem"><div class="ds-metric-fill" data-telemetry-bar style="width:82%"></div></div>
            <div class="u-grid-3" style="margin-top:0.75rem;font-size:0.68rem">
              <div><div style="opacity:0.65">FREQ</div><div style="font-weight:700">440.0 Hz</div></div>
              <div><div style="opacity:0.65">TEMP</div><div style="font-weight:700">31.4 °C</div></div>
              <div class="u-right"><div style="opacity:0.65">DRIFT</div><div style="font-weight:700">-0.02%</div></div>
            </div>
          </div>
        </div>
        <div class="ds-card-foot" style="font-size:0.68rem">
          <span class="ds-mono u-muted">CH-A // SYNC LOCKED · <span data-telemetry-pulse>0</span></span>
          <button type="button" class="ds-btn-secondary" data-telemetry-recalibrate>Recalibrate</button>
        </div>
      </article>`;
}

function editorialSection(preset: ThemePreset): string {
  return `      <article class="ds-surface ds-panel">
        <div class="ds-card-head">
          <div class="ds-card-head-row">
            <span class="ds-eyebrow">02 / Monograph</span>
            <span class="ds-badge" style="padding:0.15rem 0.5rem;font-size:0.68rem">VOL. XXIV</span>
          </div>
          <div class="ds-card-widget ds-surface-alt u-row u-between" style="padding:0.85rem">
            <div>
              <div class="ds-eyebrow" style="opacity:0.75">Archival dispatch</div>
              <div style="margin-top:0.15rem;font-size:0.88rem;font-weight:700">${escapeHtml(preset.editorial.kicker)}</div>
            </div>
            <div class="ds-grille" style="height:2.5rem;width:3rem;flex:none" aria-hidden="true"></div>
          </div>
          <h2 class="ds-card-title ds-headline ds-heading">${escapeHtml(preset.editorial.title)}</h2>
          <p class="ds-card-desc u-xs u-muted" style="line-height:1.6">${escapeHtml(preset.editorial.excerpt)}</p>
        </div>
        <div class="ds-card-foot">
          <div class="ds-mono u-muted" style="font-size:0.64rem">
            <div>ED. ARCHIVE</div>
            <div>REF // ${escapeHtml(preset.number)}-${escapeHtml(preset.era.slice(0, 4))}</div>
          </div>
          <button type="button" class="ds-btn-primary">Inspect Spec →</button>
        </div>
      </article>`;
}

function switchRow(label: string, hint: string, checked: boolean, name: string): string {
  return `        <div class="ds-surface-alt u-row u-between" style="padding:0.65rem 0.75rem">
          <div><div class="u-xs" style="font-weight:700">${label}</div><div style="font-size:0.68rem;opacity:0.75">${hint}</div></div>
          <button type="button" class="ds-switch" role="switch" aria-checked="${checked}" data-switch data-switch-name="${name}" aria-label="${label}"><span class="ds-switch-thumb"></span></button>
        </div>`;
}

function controlsSection(): string {
  return `      <article class="ds-surface ds-panel">
        <div class="ds-card-head">
          <div class="ds-card-head-row">
            <span class="ds-eyebrow">03 / Controls</span>
            <span class="ds-badge" style="padding:0.15rem 0.5rem;font-size:0.68rem;font-weight:700" data-control-badge>ARMED</span>
          </div>
          <h2 class="ds-card-title ds-headline ds-heading">Tactile Input Matrix</h2>
        </div>
        <div class="ds-card-section">
${switchRow('Surface Texture Grain', 'Ambient pattern &amp; scanlines', true, 'texture')}
${switchRow('High-Alert Accent', 'Boost primary signal state', false, 'alert')}
        </div>
        <div class="ds-card-section">
          <label for="ds-console-input" class="ds-eyebrow" style="opacity:0.8">Command / Tag Label</label>
          <div class="u-row" style="gap:0.5rem;flex-wrap:nowrap">
            <input id="ds-console-input" type="text" class="ds-input" value="SECTOR-07" maxlength="18" data-control-input />
            <button type="button" class="ds-btn-primary" style="flex:none" data-control-apply>Set</button>
          </div>
        </div>
        <div class="ds-card-foot ds-mono" style="font-size:0.68rem;opacity:0.8" data-control-feedback>READY // Awaiting operator input...</div>
      </article>`;
}

export function renderCoreSections(input: HtmlCompileInput): string {
  return [
    navbarSection(),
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
