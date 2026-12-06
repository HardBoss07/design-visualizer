import { hexToRgb } from '@/lib/color-math';
import type { IconStyle, ThemePreset, ThemeTokens } from '@/types/theme';
import { escapeHtml } from './html-escape';

interface Glyph {
  id: string;
  name: string;
  code: string;
  paths: string;
}

const GLYPHS: Glyph[] = [
  {
    id: 'radar',
    name: 'Signal / Radar',
    code: 'GLYPH-01',
    paths:
      '<circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><line x1="12" y1="12" x2="18.5" y2="5.5" /><circle cx="12" cy="12" r="1.5" fill="currentColor" />',
  },
  {
    id: 'power',
    name: 'Power / Core',
    code: 'GLYPH-02',
    paths: '<polygon points="13 2 4 14 11 14 11 22 20 10 13 10 13 2" />',
  },
  {
    id: 'archive',
    name: 'Archive / Grid',
    code: 'GLYPH-03',
    paths:
      '<rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" /><rect x="14" y="14" width="7" height="7" /><rect x="3" y="14" width="7" height="7" />',
  },
  {
    id: 'terminal',
    name: 'Terminal / Code',
    code: 'GLYPH-04',
    paths:
      '<rect x="2" y="4" width="20" height="16" rx="1" /><polyline points="6 9 10 12 6 15" /><line x1="12" y1="15" x2="18" y2="15" />',
  },
  {
    id: 'compass',
    name: 'Compass / Nav',
    code: 'GLYPH-05',
    paths:
      '<circle cx="12" cy="12" r="9" /><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />',
  },
  {
    id: 'hazard',
    name: 'Hazard / Alert',
    code: 'GLYPH-06',
    paths:
      '<polygon points="12 3 22 20 2 20 12 3" /><line x1="12" y1="9" x2="12" y2="14" /><circle cx="12" cy="17.5" r="0.8" fill="currentColor" />',
  },
];

function frameDecoration(frame: IconStyle['frame']): string {
  if (frame === 'reticle') {
    return '<path d="M2 6 V2 H6 M18 2 H22 V6 M22 18 V22 H18 M6 22 H2 V18" stroke="var(--ds-accent-secondary)" stroke-width="1.2" fill="none" opacity="0.85" />';
  }
  if (frame === 'circle') {
    return '<circle cx="12" cy="12" r="11" stroke="var(--ds-border-color)" stroke-width="1" stroke-dasharray="2 2" fill="none" opacity="0.45" />';
  }
  if (frame === 'dial') {
    return '<circle cx="12" cy="12" r="11" stroke="var(--ds-accent-primary)" stroke-width="1.25" fill="none" opacity="0.6" />';
  }
  if (frame === 'square') {
    return '<rect x="2" y="2" width="20" height="20" stroke="var(--ds-border-color)" stroke-width="1" fill="none" opacity="0.5" />';
  }
  if (frame === 'offset') {
    return '<rect x="3.5" y="3.5" width="17" height="17" stroke="var(--ds-accent-secondary)" stroke-width="1.2" fill="none" opacity="0.7" />';
  }
  return '';
}

export function iconGridSection(preset: ThemePreset): string {
  const { stroke, cap, join, frame, fillAccent, glow } = preset.iconStyle;
  const filter = glow !== 'none' ? ` style="filter: drop-shadow(0 0 6px ${escapeHtml(glow)})"` : '';
  const stageStyle = fillAccent ? ' style="color: var(--ds-accent-primary)"' : '';
  const cards = GLYPHS.map(
    (glyph) => `        <div class="ds-surface-alt ds-icon-card">
          <div class="ds-mono u-xs u-muted" style="width:100%;text-align:left">${glyph.code}</div>
          <div class="ds-icon-stage"${stageStyle}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${stroke}" stroke-linecap="${cap}" stroke-linejoin="${join}"${filter} aria-hidden="true">${frameDecoration(frame)}${glyph.paths}</svg>
          </div>
          <div class="u-xs" style="font-weight:700;line-height:1.15">${glyph.name}</div>
        </div>`,
  ).join('\n');

  return `      <section class="ds-surface ds-panel" aria-label="Adaptive iconography">
        <div class="u-row u-between" style="align-items:flex-end;border-bottom:1px solid color-mix(in srgb, var(--ds-border-color) 32%, transparent);padding-bottom:1rem">
          <div>
            <span class="ds-eyebrow">04 / Vector &amp; Bitmap Glyphs</span>
            <h2 class="ds-headline ds-heading" style="margin-top:0.25rem">Adaptive Iconography Set</h2>
          </div>
          <div class="ds-badge" style="padding:0.25rem 0.75rem;font-size:0.62rem">STROKE: ${stroke}px // CAPS: ${cap.toUpperCase()} // FRAME: ${frame.toUpperCase()}</div>
        </div>
        <div class="u-grid-3" style="grid-template-columns:repeat(6,minmax(0,1fr));margin-top:1.25rem">
${cards}
        </div>
      </section>`;
}

const SWATCHES: ReadonlyArray<{ label: string; variable: string }> = [
  { label: 'Canvas', variable: '--ds-bg-page' },
  { label: 'Surface', variable: '--ds-bg-surface' },
  { label: 'Ink', variable: '--ds-text-primary' },
  { label: 'Primary', variable: '--ds-accent-primary' },
  { label: 'Highlight', variable: '--ds-accent-highlight' },
];

function colorRows(tokens: ThemeTokens): string {
  return Object.entries(tokens.colors)
    .map(([name, value]) => {
      const rgb = hexToRgb(value);
      return `            <tr><td>${escapeHtml(name)}</td><td>${escapeHtml(value)}</td><td>rgb(${rgb.r}, ${rgb.g}, ${rgb.b})</td><td>${rgb.a.toFixed(2)}</td></tr>`;
    })
    .join('\n');
}

export function specimenSection(preset: ThemePreset, tokens: ThemeTokens): string {
  const swatches = SWATCHES.map(
    (swatch) => `          <div class="ds-swatch">
            <div class="ds-swatch-dot" style="background-color: var(${swatch.variable})"></div>
            <span style="margin-top:0.5rem;opacity:0.7">${swatch.label}</span>
          </div>`,
  ).join('\n');

  return `      <section class="ds-surface ds-panel" aria-label="Typography and palette specimen">
        <div class="u-row u-between u-gap-4" style="align-items:center">
          <div style="max-width:34rem">
            <span class="ds-eyebrow">05 / Design Tokens &amp; Palette</span>
            <h3 class="ds-headline" style="font-size:1.4rem;margin:0.3rem 0">${escapeHtml(preset.fontsLabel)}</h3>
            <p class="u-xs u-muted" style="margin:0">${escapeHtml(preset.rulesLabel)}</p>
            <p class="ds-mono u-xs u-muted" style="margin:0.4rem 0 0">DISPLAY: ${escapeHtml(tokens.typography.display)}</p>
            <p class="ds-mono u-xs u-muted" style="margin:0.15rem 0 0">BODY: ${escapeHtml(tokens.typography.body)}</p>
            <p class="ds-mono u-xs u-muted" style="margin:0.15rem 0 0">MONO: ${escapeHtml(tokens.typography.mono)} · ${escapeHtml(tokens.typography.headlineTransform)} / ${escapeHtml(tokens.typography.headlineTracking)} / ${escapeHtml(tokens.typography.headlineWeight)}</p>
          </div>
          <div class="ds-specimen-grid u-grow" style="max-width:34rem">
${swatches}
          </div>
        </div>
        <div style="overflow-x:auto">
          <table class="ds-table" aria-label="Resolved palette HEX and RGB values">
            <thead><tr><th scope="col">Token</th><th scope="col">HEX</th><th scope="col">RGB</th><th scope="col">Alpha</th></tr></thead>
            <tbody>
${colorRows(tokens)}
            </tbody>
          </table>
        </div>
      </section>`;
}
