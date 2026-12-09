import type { ImageTreatment, PresetOrnament, ThemeTokens } from '@/types/theme';
import type { CompactedDesignSpec } from './compactor/types';
import { ornamentCssBlock } from './ornament-export';
import { siteChromeBaseCss } from './site-chrome-css';
import { interactiveStateRules } from './state-rules';
import {
  buildPatternRules,
  buildResponsiveCss,
  groupedGeometryRules,
  groupedMonoRules,
  toggleThumbRadius,
} from './stylesheet-rules';

/**
 * Render the CSS rule body (layout, components, interactive states, ornaments, and
 * responsive breakpoints) shared by standalone `style.css` exports.
 *
 * @param tokens Typography/display reference tokens.
 * @param baseTokens Base light/single-polarity token tree.
 * @param spec Compacted design specification.
 * @param treatment Optional media treatment shader configuration.
 * @param ornament Optional preset ornament metadata.
 * @param ornamentsEnabled Whether active ornament rules are included.
 * @returns Stylesheet CSS body excluding the `:root` declaration block.
 */
export function buildStylesheetBody(
  tokens: ThemeTokens,
  baseTokens: ThemeTokens,
  spec: CompactedDesignSpec,
  treatment?: ImageTreatment,
  ornament?: PresetOrnament,
  ornamentsEnabled = true,
): string {
  const thumbRadius = toggleThumbRadius(spec);
  const material = baseTokens.surfaceMaterial;
  const hasStageGradient = Boolean(material?.stageGradient && material.stageGradient !== 'none');
  const hasSurfaceGradient = Boolean(
    material?.surfaceGradient && material.surfaceGradient !== 'none',
  );
  const hasBackdropBlur = Boolean(material?.backdropBlur && material.backdropBlur !== 'none');
  const stageBgImage = hasStageGradient ? '\n  background-image: var(--ds-stage-gradient);' : '';
  const surfaceMaterialDecls = [
    hasSurfaceGradient ? '  background-image: var(--ds-surface-gradient);' : '',
    hasBackdropBlur
      ? '  -webkit-backdrop-filter: var(--ds-backdrop-blur);\n  backdrop-filter: var(--ds-backdrop-blur);'
      : '',
  ]
    .filter(Boolean)
    .join('\n');
  const surfaceMaterialRule = surfaceMaterialDecls
    ? `\n.ds-surface, .ds-surface-alt, .dv-navbar, .dv-footer, .ds-modal {\n${surfaceMaterialDecls}\n}`
    : '';
  return `*, *::before, *::after { box-sizing: border-box; }

::selection {
  background-color: var(--ds-selection-bg);
  color: var(--ds-selection-text);
}
body {
  margin: 0;
  min-height: 100vh;
  background-color: var(--ds-bg-page);${stageBgImage}
  color: var(--ds-text-primary);
  font-family: var(--ds-font-body);
  -webkit-font-smoothing: antialiased;
}

.ds-texture-layer {
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 0;
  opacity: var(--ds-texture-opacity);
  --ds-pattern-color: var(--ds-texture-color);
}

.ds-canvas {
  position: relative;
  z-index: 1;
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 2.5rem;
}

.ds-headline {
  margin: 0;
  font-family: var(--ds-font-display);
  text-transform: var(--ds-headline-transform);
  letter-spacing: var(--ds-headline-tracking);
  font-weight: var(--ds-headline-weight);
  line-height: 1.15;
  overflow-wrap: break-word;
}
.ds-display { font-size: clamp(1.9rem, 4.6vw, 3.5rem); line-height: ${tokens.typography.displayLineHeight ?? '1.18'}; padding-bottom: ${tokens.typography.displayPaddingBottom ?? '0.15em'}; }
.ds-heading { font-size: clamp(1.15rem, 2.2vw, 1.55rem); line-height: 1.2; }
.ds-card-title, .ds-card-desc { margin: 0; min-width: 0; overflow-wrap: break-word; }
.ds-card-title { line-height: 1.2; }
.ds-panel, .ds-card-head, .ds-card-head-row, .ds-card-foot, .panel-head, .hero-copy, .ds-hero-top, .ds-hero-motifs, .switch-row { min-width: 0; }
.ds-card-head-row, .panel-head, .ds-card-foot { flex-wrap: wrap; row-gap: 0.5rem; }
.ds-hero-top > *, .ds-card-head-row > *, .panel-head > *, .ds-card-foot > *, .ds-hero-motifs > * { min-width: 0; }
.ds-badge, .ds-kicker, .ds-eyebrow { max-width: 100%; overflow-wrap: anywhere; }
.ds-mono { font-variant-numeric: tabular-nums; }
.ds-muted { color: var(--ds-text-secondary); }

/* 2. Layout & Surfaces */
.ds-grid { display: grid; gap: 1.5rem; grid-template-columns: repeat(3, minmax(0, 1fr)); }
.ds-grid-lg { display: grid; gap: 1.5rem; grid-template-columns: repeat(2, minmax(0, 1fr)); }
.ds-tab-row { display: flex; flex-wrap: wrap; gap: 0.35rem; }

/* Shared component geometry, grouped by resolved declaration set. */
${groupedGeometryRules(spec)}

${groupedMonoRules()}

.ds-surface { background-color: var(--ds-bg-surface); }
.ds-surface-alt { background-color: var(--ds-bg-surface-alt); }${surfaceMaterialRule}

.ds-inset {
  background-color: var(--ds-bg-inset);
  color: var(--ds-inset-text);
}

/* 3. Interactive Components & States */
.ds-kicker {
  display: inline-flex;
  align-items: center;
  background-color: var(--ds-accent-primary);
  color: var(--ds-kicker-text);
  font-weight: 700;
  text-transform: uppercase;
}
.ds-badge {
  padding: 0.25rem 0.6rem;
  background-color: var(--ds-badge-bg);
  color: var(--ds-badge-text);
  font-size: 0.68rem;
}

.ds-btn-primary {
  background-color: var(--ds-button-primary-bg);
  color: var(--ds-btn-primary-text);
  font-weight: 700;
  cursor: pointer;
}
.ds-btn-secondary {
  background-color: var(--ds-button-secondary-bg);
  color: var(--ds-btn-secondary-text);
  font-weight: 600;
  cursor: pointer;
}
.ds-input {
  background-color: var(--ds-bg-surface-alt);
  color: var(--ds-text-primary);
  outline: none;
}
.ds-tab {
  padding: 0.4rem 0.7rem;
  background-color: var(--ds-tab-bg);
  color: var(--ds-tab-text);
  font-size: 0.68rem;
  cursor: pointer;
}
.ds-switch {
  width: 46px;
  height: 25px;
  padding: 2px;
  display: inline-flex;
  align-items: center;
  justify-content: flex-start;
  background-color: var(--ds-toggle-off-bg);
  cursor: pointer;
}
.ds-switch-thumb {
  width: 15px;
  height: 15px;
  flex: none;
  border-radius: ${thumbRadius};
  background-color: var(--ds-toggle-off-indicator);
  transition: background-color 160ms ease;
}
.ds-switch[data-state="on"] { justify-content: flex-end; }
.ds-switch[data-state="on"] .ds-switch-thumb { background-color: var(--ds-toggle-on-indicator); }
.ds-alert {
  padding: 0.7rem 0.85rem;
  background-color: var(--ds-alert-bg);
  color: var(--ds-alert-text);
  font-size: 0.74rem;
}
.ds-alert[data-tone="danger"] { background-color: var(--ds-danger); color: #fff; border-color: var(--ds-danger); }
.ds-alert[data-tone="success"] { background-color: var(--ds-success); color: #fff; border-color: var(--ds-success); }
.ds-alert[data-tone="warning"] { background-color: var(--ds-warning); color: #111; border-color: var(--ds-warning); }

.ds-input:focus { border-color: var(--ds-accent-primary); }
.ds-btn-primary, .ds-btn-secondary, .ds-input { transition: all var(--ds-transition-speed) ease; }

.ds-media-frame { position: relative; overflow: hidden; background-color: var(--ds-bg-inset); }
.ds-media-img { display: block; width: 100%; height: 100%; object-fit: cover; filter: var(--ds-image-filter); mix-blend-mode: var(--ds-image-blend); }
.ds-media-overlay { position: absolute; inset: 0; pointer-events: none; opacity: var(--ds-image-overlay-opacity); --ds-pattern-color: var(--ds-text-primary); }

${buildPatternRules(baseTokens, treatment)}

${interactiveStateRules(spec)}

/* 4. Site Chrome & Ornaments */
.dv-ornament {
  position: absolute;
  z-index: 1;
  pointer-events: none;
  overflow: hidden;
}

.dv-ornament svg {
  display: block;
}

.dv-ornament[data-placement="window-bar"] {
  position: sticky;
  top: var(--dv-sticky-top, 0px);
  left: 0;
  right: 0;
  z-index: 20;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.dv-hero-badge-anchor {
  position: relative;
  z-index: 1;
  display: flex;
  justify-content: flex-end;
  max-width: 100%;
  pointer-events: none;
}

.dv-hero-badge-anchor:empty {
  display: none;
}

.dv-hero-badge-anchor .dv-ornament[data-placement="hero-badge"] {
  position: relative;
  inset: auto;
  max-width: 100%;
}

.dv-ornament[data-placement="card-corners"]:not([data-quad="true"]) {
  top: auto;
  left: auto;
  right: 14px;
  bottom: 14px;
}

.dv-ornament,
.dv-ornament * {
  pointer-events: none;
}

${siteChromeBaseCss(spec)}

${ornamentCssBlock(ornament, ornamentsEnabled)}

${buildResponsiveCss(baseTokens)}
`;
}
