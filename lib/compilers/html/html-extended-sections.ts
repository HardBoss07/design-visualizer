import { shaderLayers } from '@/lib/shaders';
import { escapeAttr, escapeHtml } from './html-escape';
import { activeSampleMeta, inlineSamples } from './html-samples';
import type { HtmlCompileInput } from './html-types';

const TABS = ['Overview', 'Telemetry', 'Archive', 'Settings'] as const;
const FILTERS = ['All', 'Active', 'Draft', 'Pinned'] as const;
const BREADCRUMBS = ['Studio', 'Systems', 'Navigation'] as const;
const LEDGER_ROWS = [
  {
    id: 'AX-104',
    label: 'Signal Array',
    status: 'Active',
    tone: 'success',
    value: 82,
    spark: [3, 5, 4, 7, 6, 9, 8],
  },
  {
    id: 'AX-219',
    label: 'Texture Mesh',
    status: 'Pending',
    tone: 'warning',
    value: 54,
    spark: [5, 4, 6, 3, 5, 4, 6],
  },
  {
    id: 'AX-388',
    label: 'Token Sync',
    status: 'Failed',
    tone: 'danger',
    value: 21,
    spark: [8, 7, 5, 4, 3, 2, 1],
  },
  {
    id: 'AX-421',
    label: 'Palette Drift',
    status: 'Active',
    tone: 'success',
    value: 96,
    spark: [2, 4, 6, 5, 7, 8, 10],
  },
] as const;
const ALERTS = [
  {
    tone: 'info',
    icon: 'i',
    title: 'Token catalog refreshed',
    body: '100 aesthetics available in the library.',
  },
  {
    tone: 'success',
    icon: '✓',
    title: 'Export complete',
    body: 'style.css, theme.css and DESIGN.md written.',
  },
  {
    tone: 'warning',
    icon: '!',
    title: 'Contrast warning',
    body: 'Muted ink is below 4.5:1 on this surface.',
  },
  {
    tone: 'danger',
    icon: '×',
    title: 'Invalid override',
    body: 'Border width must be a positive CSS length.',
  },
] as const;

function navigationSection(): string {
  const tabs = TABS.map(
    (tab, index) =>
      `<button type="button" class="ds-tab" role="tab" data-nav-tab data-state="${index === 0 ? 'on' : 'off'}" aria-selected="${index === 0}"><span class="ds-tab-dot" aria-hidden="true"></span>${tab}</button>`,
  ).join('');
  const crumb = BREADCRUMBS.map(
    (item, index) =>
      `${index > 0 ? '<span aria-hidden="true">/</span>' : ''}<span${index === BREADCRUMBS.length - 1 ? ' aria-current="page"' : ''}>${item}</span>`,
  ).join(' ');
  const pills = FILTERS.map(
    (item, index) =>
      `<button type="button" class="ds-pill" data-nav-filter aria-pressed="${index === 0}">${item}</button>`,
  ).join('');
  return `      <article class="ds-surface ds-panel">
        <nav class="ds-nav" aria-label="Preview navigation">
          <div class="ds-nav-brand"><span class="ds-nav-mark">DV</span><span class="u-xs" data-nav-brand-label>Workbench</span></div>
          <div class="ds-tab-row" role="tablist" aria-label="Sections">${tabs}</div>
        </nav>
        <div class="ds-breadcrumbs" aria-label="Breadcrumbs">${crumb}<span style="margin-left:auto;opacity:0.6">04 / Navigation</span></div>
        <div class="ds-pill-row" role="group" aria-label="Filters">${pills}</div>
        <p class="ds-mono u-muted" style="font-size:0.64rem;line-height:1.6;margin:0">SEGMENTED TABS · ON/OFF STATE TOKENS · PILL FILTERS · BREADCRUMB TRAIL</p>
      </article>`;
}

function formControlsSection(): string {
  return `      <article class="ds-surface ds-panel">
        <div class="u-row u-between" style="border-bottom:1px solid color-mix(in srgb, var(--ds-border-color) 32%, transparent);padding-bottom:0.75rem">
          <span class="ds-eyebrow">07 / Form Controls</span><span class="ds-badge" style="padding:0.15rem 0.5rem;font-size:0.62rem">ON / OFF STATES</span>
        </div>
        <div class="u-col u-gap-3">
          <div class="u-row u-between"><div><div class="u-xs" style="font-weight:700">Notifications</div><div style="font-size:0.64rem;opacity:0.65">Surface state changes live</div></div><button type="button" class="ds-switch" role="switch" aria-checked="true" data-switch aria-label="Notifications"><span class="ds-switch-thumb"></span></button></div>
          <div class="u-row u-between"><div><div class="u-xs" style="font-weight:700">Background Sync</div><div style="font-size:0.64rem;opacity:0.65">Keep tokens aligned</div></div><button type="button" class="ds-switch" role="switch" aria-checked="false" data-switch aria-label="Background Sync"><span class="ds-switch-thumb"></span></button></div>
        </div>
        <div class="ds-form-grid">
          <label class="ds-check-row"><input type="checkbox" class="ds-checkbox" checked /><span>Include texture</span></label>
          <label class="ds-check-row"><input type="checkbox" class="ds-checkbox" /><span>Reduce motion</span></label>
          <label class="ds-check-row"><input type="radio" name="ds-plan" class="ds-radio" checked /><span>Compact</span></label>
          <label class="ds-check-row"><input type="radio" name="ds-plan" class="ds-radio" /><span>Comfortable</span></label>
        </div>
        <div class="ds-field">
          <div class="u-row u-between"><span class="ds-label">Density</span><span class="ds-mono" style="font-size:0.64rem" data-range-output>64%</span></div>
          <input type="range" min="0" max="100" value="64" class="ds-range" data-range aria-label="Density" />
        </div>
        <div class="ds-form-grid">
          <label class="ds-field"><span class="ds-label">Workspace plan</span><select class="ds-select"><option value="solo">Solo</option><option value="studio" selected>Studio</option><option value="agency">Agency</option></select></label>
          <label class="ds-field"><span class="ds-label">Email</span><input class="ds-input" type="email" value="operator@studio.dev" /></label>
          <label class="ds-field"><span class="ds-label">Valid state</span><input class="ds-input" type="text" data-tone="valid" value="TOKEN-OK" /></label>
          <label class="ds-field"><span class="ds-label">Error state</span><input class="ds-input" type="text" data-tone="error" value="invalid input" /></label>
        </div>
      </article>`;
}

function dataLedgerSection(): string {
  const rows = LEDGER_ROWS.map((row) => {
    const bars = row.spark
      .map((height) => `<span class="ds-spark-bar" style="height:${height * 10}%"></span>`)
      .join('');
    return `<tr><td style="font-weight:700">${row.id}</td><td>${row.label}</td><td><span class="ds-status" data-tone="${row.tone}">${row.status}</span></td><td>${row.value}%</td><td><span class="ds-spark" aria-hidden="true">${bars}</span></td></tr>`;
  }).join('');
  return `      <article class="ds-surface ds-panel">
        <div class="u-row u-between" style="border-bottom:1px solid color-mix(in srgb, var(--ds-border-color) 32%, transparent);padding-bottom:0.75rem"><span class="ds-eyebrow">08 / Data Ledger</span><span class="ds-badge" style="padding:0.15rem 0.5rem;font-size:0.62rem">SORT: VALUE ↓</span></div>
        <div style="overflow-x:auto"><table class="ds-table"><thead><tr><th scope="col">Index ⇅</th><th scope="col">Channel ⇅</th><th scope="col">Status</th><th scope="col">Load</th><th scope="col">Trend</th></tr></thead><tbody>${rows}</tbody></table></div>
        <div class="ds-card-foot ds-mono" style="font-size:0.62rem;opacity:0.65"><span>ROWS 04 // TABULAR NUMERICS</span><span>HOVER TO INSPECT ROW STATE</span></div>
      </article>`;
}

function feedbackStackSection(): string {
  const alerts = ALERTS.map(
    (item) =>
      `<div class="ds-alert" data-tone="${item.tone}"><span class="ds-alert-icon" aria-hidden="true">${item.icon}</span><span><strong style="display:block;font-size:0.68rem">${item.title}</strong><span style="opacity:0.85">${item.body}</span></span></div>`,
  ).join('');
  return `      <article class="ds-surface ds-panel">
        <div class="u-row u-between" style="border-bottom:1px solid color-mix(in srgb, var(--ds-border-color) 32%, transparent);padding-bottom:0.75rem"><span class="ds-eyebrow">09 / Feedback Stack</span><span class="ds-badge" style="padding:0.15rem 0.5rem;font-size:0.62rem">LIVE STATES</span></div>
        <div class="u-col" style="gap:0.5rem">${alerts}</div>
        <div class="ds-toast" role="status"><span class="ds-toast-dot" aria-hidden="true"></span><span class="u-grow">Autosaved local token overrides · just now</span><span style="opacity:0.7">DISMISS</span></div>
        <div class="ds-modal"><div class="ds-modal-scrim" aria-hidden="true"></div><div style="position:relative"><div class="u-row u-between"><span class="ds-eyebrow">Confirm export</span><span class="ds-mono" style="font-size:0.56rem;opacity:0.6">MODAL / DIALOG</span></div><p class="u-xs u-muted" style="margin:0.5rem 0 0;line-height:1.6">Export all compiled artifacts using the resolved token tree?</p><div class="u-row" style="justify-content:flex-end;margin-top:0.75rem"><button type="button" class="ds-btn-secondary">Cancel</button><button type="button" class="ds-btn-primary">Export all</button></div></div></div>
      </article>`;
}

function codeTerminalSection(): string {
  const command = 'npx design-visualizer export --preset swiss --format all';
  return `      <article class="ds-surface ds-panel">
        <div class="u-row u-between" style="border-bottom:1px solid color-mix(in srgb, var(--ds-border-color) 32%, transparent);padding-bottom:0.75rem"><span class="ds-eyebrow">10 / Code Terminal</span><span class="ds-badge" style="padding:0.15rem 0.5rem;font-size:0.62rem">TOKENS v4</span></div>
        <div class="ds-terminal"><div class="ds-terminal-bar"><span>design-visualizer - zsh</span><button type="button" class="ds-copy" data-copy-text="${escapeAttr(command)}" data-copy-label="Copy">Copy</button></div>
          <pre class="ds-terminal-body"><span class="ds-terminal-line"><span class="ds-line-no">1</span><span class="ds-code-comment">/* Generated tokens */</span></span><span class="ds-terminal-line"><span class="ds-line-no">2</span><span><span class="ds-code-key">export const </span><span class="ds-code-accent">theme</span> = {</span></span><span class="ds-terminal-line"><span class="ds-line-no">3</span><span>  <span class="ds-code-key">accent: </span><span class="ds-code-string">'#E32219'</span>,</span></span><span class="ds-terminal-line"><span class="ds-line-no">4</span><span>  <span class="ds-code-key">surface: </span><span class="ds-code-string">'#FFFFFF'</span>,</span></span><span class="ds-terminal-line"><span class="ds-line-no">5</span><span>  <span class="ds-code-key">radius: </span><span class="ds-code-string">'0px'</span>,</span></span><span class="ds-terminal-line"><span class="ds-line-no">6</span><span>  <span class="ds-code-key">states: </span><span class="ds-code-string">'hover active focus'</span></span></span><span class="ds-terminal-line"><span class="ds-line-no">7</span><span>};</span></span></pre>
        </div>
        <dl class="ds-meta-strip"><div><dt>Shell</dt><dd>zsh 5.9</dd></div><div><dt>Preset</dt><dd>swiss</dd></div><div><dt>Format</dt><dd>css / md / html</dd></div><div><dt>Exit</dt><dd>0</dd></div></dl>
      </article>`;
}

function overlayStyle(input: HtmlCompileInput): string | null {
  const { imageTreatment } = input.preset;
  if (imageTreatment.overlays === false) return null;
  const layers = shaderLayers(imageTreatment.overlay, 'var(--ds-text-primary)');
  const parts: string[] = [];
  if (layers.backgroundColor) parts.push(`background-color:${layers.backgroundColor}`);
  if (layers.backgroundImage) parts.push(`background-image:${layers.backgroundImage}`);
  if (layers.backgroundSize) parts.push(`background-size:${layers.backgroundSize}`);
  if (layers.backgroundPosition) parts.push(`background-position:${layers.backgroundPosition}`);
  parts.push(`opacity:${imageTreatment.overlayOpacity}`);
  return parts.join(';');
}

function mediaLabSection(input: HtmlCompileInput): string {
  const active = activeSampleMeta(input.activeSampleUrl);
  const overlay = overlayStyle(input);
  const overlayMarkup = overlay
    ? `<div class="ds-media-overlay" style="${escapeAttr(overlay)}" aria-hidden="true"></div>`
    : '';
  const thumbs = inlineSamples()
    .map(
      (sample) =>
        `<button type="button" class="ds-surface-alt" data-sample data-sample-src="${escapeAttr(sample.dataUri)}" data-sample-label="${escapeAttr(sample.label)}" data-sample-credit="${escapeAttr(sample.credit)}" style="overflow:hidden;padding:0.25rem;text-align:left;font-size:0.62rem"><img src="${escapeAttr(sample.dataUri)}" alt="${escapeAttr(sample.label)}" style="display:block;height:3.5rem;width:100%;object-fit:cover;filter:var(--ds-image-filter)" /><span class="ds-mono" style="display:block;margin-top:0.25rem;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${escapeHtml(sample.label)}</span></button>`,
    )
    .join('');
  return `      <section class="ds-surface ds-panel" aria-label="Creative Commons media lab">
        <div class="u-row u-between" style="align-items:flex-end;border-bottom:1px solid color-mix(in srgb, var(--ds-border-color) 32%, transparent);padding-bottom:1rem">
          <div><span class="ds-eyebrow">06 / Creative Commons Lab</span><h2 class="ds-headline ds-heading" style="margin-top:0.25rem">Image Treatment Studio</h2><p class="u-xs u-muted" style="margin:0.25rem 0 0">CC0 imagery with live ${escapeHtml(input.preset.imageTreatment.overlay)} overlay, ${escapeHtml(input.preset.imageTreatment.mixBlendMode)} blend and filter.</p></div>
          <div class="ds-badge" style="padding:0.25rem 0.6rem;font-size:0.62rem">${escapeHtml(input.preset.imageTreatment.cssFilter)}</div>
        </div>
        <div class="u-grid-2" style="grid-template-columns:1.6fr 1fr;gap:1rem;margin-top:1rem">
          <div class="ds-media-frame">
            <img class="ds-media-img" data-media-img src="${escapeAttr(active.dataUri)}" alt="${escapeAttr(active.label)}" style="display:block;width:100%;height:100%;min-height:16rem;object-fit:cover;filter:var(--ds-image-filter);mix-blend-mode:var(--ds-image-blend)" />
            ${overlayMarkup}
            <div class="ds-media-note" data-media-note>${escapeHtml(active.credit)}</div>
          </div>
          <div class="u-col u-gap-3"><button type="button" class="ds-btn-primary" style="width:100%">Upload reference image</button><p class="ds-mono u-muted" style="font-size:0.62rem;line-height:1.6;margin:0">CC0 samples are inlined into this file. Your own uploads stay in the browser; export again with a local file selected to embed it.</p><div class="u-grid-2" style="gap:0.5rem">${thumbs}</div></div>
        </div>
      </section>`;
}

function footerSection(): string {
  const columns = [
    { title: 'Architecture', links: ['Token Engine', 'Primitives', 'Compilers', 'Changelog'] },
    { title: 'Resources', links: ['Documentation', 'API Reference', 'Examples', 'License'] },
    { title: 'Governance', links: ['Roadmap', 'Contributing', 'Security', 'Contact'] },
  ];
  const cols = columns
    .map(
      (column) =>
        `<div class="dv-footer-col"><h4 class="dv-footer-col-title">${column.title}</h4>${column.links.map((link) => `<button type="button" class="dv-footer-link">${link}</button>`).join('')}</div>`,
    )
    .join('');
  return `      <footer class="dv-footer" aria-label="Site footer">
        <div class="dv-footer-top"><div class="dv-footer-brand"><div class="dv-footer-title">Design Visualizer</div><p class="dv-footer-colophon">A client-side workbench for 100 aesthetic systems, compiled from one resolved token tree.</p><span class="dv-footer-status"><span class="dv-footer-status-dot" aria-hidden="true"></span>ALL SYSTEMS NOMINAL</span></div>${cols}</div>
        <div class="dv-footer-legal"><span>v2.4 // TOKEN SPEC</span><div class="dv-footer-social"><button type="button" class="dv-footer-chip">GitHub</button><button type="button" class="dv-footer-chip">Status</button><button type="button" class="dv-footer-chip">RSS</button></div></div>
      </footer>`;
}

const SURFACE_SCOPED = new Set([
  'hazard-stripe',
  'rack-screws',
  'torn-receipt',
  'tilted-stamp',
  'subway-tracks',
]);

function ornamentSection(input: HtmlCompileInput): string {
  const { ornament } = input.preset;
  if (!input.trinketsEnabled || ornament.id === 'none' || !ornament.svgMarkup) return '';
  if (SURFACE_SCOPED.has(ornament.id)) return `      <style>${ornament.cssRules}</style>`;
  return `      <style>${ornament.cssRules}</style>\n      <div class="dv-ornament" data-ornament="${escapeAttr(ornament.id)}" data-placement="${escapeAttr(ornament.placement)}" aria-hidden="true">${ornament.svgMarkup}</div>`;
}

export function renderExtendedSections(input: HtmlCompileInput): string {
  return [
    `      <div class="ds-grid-2">`,
    navigationSection(),
    formControlsSection(),
    `      </div>`,
    `      <div class="ds-grid-2">`,
    dataLedgerSection(),
    feedbackStackSection(),
    `      </div>`,
    codeTerminalSection(),
    mediaLabSection(input),
    footerSection(),
  ].join('\n');
}

/** Stage-level opt-in trinket, mirroring <PresetOrnamentLayer />. */
export function renderOrnamentLayer(input: HtmlCompileInput): string {
  return ornamentSection(input);
}
