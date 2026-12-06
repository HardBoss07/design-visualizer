/** Standalone layout primitives shared by the exported HTML specimen. */
export function layoutBaseCss(): string {
  return `/* --- Standalone specimen layout --- */
.ds-stage {
  position: relative;
  min-height: 100vh;
  background-color: var(--ds-bg-page);
  color: var(--ds-text-primary);
  font-family: var(--ds-font-body);
}
.ds-canvas {
  position: relative;
  z-index: 1;
  width: 100%;
  max-width: 1180px;
  margin: 0 auto;
  padding: 2rem 2rem 3rem;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}
.ds-grid-3 { display: grid; gap: 1.25rem; grid-template-columns: repeat(3, minmax(0, 1fr)); }
.ds-grid-2 { display: grid; gap: 1.25rem; grid-template-columns: repeat(2, minmax(0, 1fr)); }
.ds-panel { padding: var(--card-pad, 24px); display: flex; flex-direction: column; gap: 16px; }
.ds-panel h2, .ds-panel h3, .ds-panel p { margin-block: 0; }
.ds-card-head { display: flex; flex-direction: column; gap: 8px; }
.ds-card-head-row {
  display: flex; align-items: center; justify-content: space-between; gap: 8px;
  padding-bottom: 12px;
  border-bottom: 1px solid color-mix(in srgb, var(--ds-border-color) 32%, transparent);
}
.ds-card-title, .ds-card-desc { margin: 0; }
.ds-card-widget { margin-block: 8px; }
.ds-card-section { display: flex; flex-direction: column; gap: 12px; }
.ds-card-foot {
  margin-top: auto; padding-top: 14px;
  display: flex; align-items: center; justify-content: space-between; gap: 12px;
}
.ds-eyebrow {
  font-family: var(--ds-font-mono); font-size: 0.68rem; font-weight: 700;
  letter-spacing: 0.12em; text-transform: uppercase; opacity: 0.78;
}
.ds-hero { overflow: hidden; }
.ds-hero-body { padding: 1.75rem; display: flex; flex-direction: column; gap: 1.25rem; }
.ds-hero-top {
  display: flex; flex-wrap: wrap; align-items: flex-start;
  justify-content: space-between; gap: 1.25rem;
}
.ds-hero-motifs {
  display: flex; flex-wrap: wrap; align-items: center; gap: 0.4rem;
  border-top: 1px solid color-mix(in srgb, var(--ds-border-color) 32%, transparent);
  padding-top: 0.85rem;
}
.ds-hero-stamp { min-width: 10.5rem; padding: 0.55rem 0.8rem; text-align: right; }
.ds-metric-track {
  height: 0.7rem; padding: 2px;
  border: 1px solid color-mix(in srgb, var(--ds-border-color) 55%, transparent);
}
.ds-metric-fill {
  height: 100%; background-color: var(--ds-accent-highlight);
  transition: width 420ms cubic-bezier(0.22, 1, 0.36, 1);
}
.ds-specimen-grid { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 0.65rem; }
.ds-swatch {
  border: 1px solid var(--ds-border-color); border-radius: var(--ds-badge-radius);
  padding: 0.5rem; min-height: 4.4rem; display: flex; flex-direction: column;
  justify-content: space-between; font-family: var(--ds-font-mono);
  font-size: 0.62rem; letter-spacing: 0.04em; text-transform: uppercase;
}
.ds-swatch-dot {
  height: 1.15rem; width: 100%;
  border: 1px solid color-mix(in srgb, var(--ds-border-color) 55%, transparent);
}
.ds-icon-card {
  display: flex; flex-direction: column; align-items: center; gap: 0.65rem;
  padding: 0.9rem 0.6rem; text-align: center;
}
.ds-icon-stage {
  display: flex; align-items: center; justify-content: center;
  padding: 0.55rem; color: var(--ds-accent-primary);
}
.ds-icon-stage svg { width: 2.5rem; height: 2.5rem; }
.ds-nav {
  display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between;
  gap: 0.75rem; padding-bottom: 0.9rem;
  border-bottom: 1px solid color-mix(in srgb, var(--ds-border-color) 45%, transparent);
}
.ds-nav-brand {
  display: flex; align-items: center; gap: 0.55rem;
  font-family: var(--ds-font-display); font-weight: 700; letter-spacing: 0.04em;
}
.ds-nav-mark {
  display: inline-flex; align-items: center; justify-content: center;
  width: 1.75rem; height: 1.75rem;
  background-color: var(--ds-accent-primary); color: var(--ds-on-accent);
  border: var(--ds-badge-border-width) var(--ds-badge-border-style) var(--ds-button-primary-border-color);
  border-radius: var(--ds-badge-radius); font-family: var(--ds-font-mono);
  font-size: 0.68rem; font-weight: 800;
}
.ds-tab-row { display: flex; flex-wrap: wrap; gap: 0.35rem; }
.ds-tab-dot { width: 0.4rem; height: 0.4rem; border-radius: 9999px; background-color: currentColor; opacity: 0.7; }
.ds-breadcrumbs {
  display: flex; flex-wrap: wrap; align-items: center; gap: 0.35rem;
  font-family: var(--ds-font-mono); font-size: 0.62rem; letter-spacing: 0.04em;
  text-transform: uppercase; opacity: 0.75;
}
.ds-breadcrumbs [aria-current='page'] { color: var(--ds-accent-primary); opacity: 1; }
.ds-pill-row { display: flex; flex-wrap: wrap; gap: 0.35rem; }
.ds-pill {
  display: inline-flex; align-items: center; gap: 0.3rem; padding: 0.3rem 0.6rem;
  border: 1px solid color-mix(in srgb, var(--ds-border-color) 60%, transparent);
  border-radius: 9999px; background-color: var(--ds-bg-surface-alt);
  color: var(--ds-text-secondary); font-family: var(--ds-font-mono);
  font-size: 0.6rem; text-transform: uppercase; cursor: pointer;
}
.ds-pill[aria-pressed='true'] {
  background-color: var(--ds-accent-primary); color: var(--ds-on-accent);
  border-color: var(--ds-accent-primary);
}
.ds-table { width: 100%; border-collapse: collapse; font-family: var(--ds-font-mono); font-size: 0.66rem; }
.ds-table th {
  text-align: left; padding: 0.45rem 0.5rem;
  border-bottom: var(--ds-card-border-width) var(--ds-card-border-style) var(--ds-card-border-color);
  font-size: 0.56rem; letter-spacing: 0.1em; text-transform: uppercase; opacity: 0.65;
}
.ds-table td { padding: 0.5rem; border-bottom: 1px solid color-mix(in srgb, var(--ds-border-color) 30%, transparent); }
.ds-table tbody tr:hover { background-color: var(--ds-card-hover-bg); color: var(--ds-card-hover-text); }
.ds-status {
  display: inline-flex; padding: 0.12rem 0.4rem; border-radius: 9999px;
  font-size: 0.54rem; font-weight: 700; letter-spacing: 0.06em; text-transform: uppercase;
}
.ds-status[data-tone='success'] { background-color: var(--ds-success); color: #fff; }
.ds-status[data-tone='warning'] { background-color: var(--ds-warning); color: #111; }
.ds-status[data-tone='danger'] { background-color: var(--ds-danger); color: #fff; }
.ds-spark { display: flex; align-items: flex-end; gap: 2px; height: 1.1rem; }
.ds-spark-bar { flex: 1; min-width: 2px; background-color: var(--ds-accent-primary); border-radius: 1px 1px 0 0; }
.ds-media-frame {
  position: relative; overflow: hidden; min-height: 16rem;
  background-color: var(--ds-bg-inset);
  border: var(--ds-card-border-width) var(--ds-card-border-style) var(--ds-border-color);
  border-radius: var(--ds-card-radius);
}
.ds-media-note {
  position: absolute; left: 0.75rem; bottom: 0.75rem; z-index: 2;
  background-color: var(--ds-bg-surface); color: var(--ds-text-primary);
  border: 1px solid var(--ds-border-color); border-radius: var(--ds-badge-radius);
  padding: 0.3rem 0.55rem; font-family: var(--ds-font-mono);
  font-size: 0.62rem; letter-spacing: 0.06em; text-transform: uppercase;
}
.ds-grille {
  background-image: radial-gradient(var(--ds-border-color) 1.4px, transparent 1.4px);
  background-size: 6px 6px;
  border: 1px solid color-mix(in srgb, var(--ds-border-color) 55%, transparent);
  border-radius: var(--ds-badge-radius);
}
/* Small layout helpers */
.u-row { display: flex; align-items: center; flex-wrap: wrap; gap: 0.5rem; }
.u-between { justify-content: space-between; }
.u-col { display: flex; flex-direction: column; gap: 0.35rem; }
.u-gap-3 { gap: 0.75rem; }
.u-gap-4 { gap: 1rem; }
.u-grow { flex: 1; min-width: 0; }
.u-right { text-align: right; }
.u-muted { opacity: 0.78; }
.u-xs { font-size: 0.72rem; }
.u-grid-3 { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 0.5rem; }
.u-grid-2 { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0.5rem; }
.u-mt-2 { margin-top: 0.5rem; }
.u-mb-2 { margin-bottom: 0.5rem; }
.u-p-4 { padding: 1rem; }
.u-hidden { display: none; }`;
}
