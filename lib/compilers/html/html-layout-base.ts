/** Standalone layout primitives shared by the exported HTML specimen. */
export function layoutBaseCss(): string {
  return `/* --- Standalone specimen layout --- */
::selection { background-color: var(--ds-selection-bg); color: var(--ds-selection-text); }
.ds-stage { position: relative; }
.ds-canvas { display: flex; flex-direction: column; gap: 1.5rem; }
.ds-grid-3 { display: grid; gap: 1.25rem; grid-template-columns: repeat(3, minmax(0, 1fr)); }
.ds-grid-2 { display: grid; gap: 1.25rem; grid-template-columns: repeat(2, minmax(0, 1fr)); }
.ds-panel { padding: var(--card-pad, 24px); display: flex; flex-direction: column; gap: 16px; }
.ds-panel h2, .ds-panel h3, .ds-panel p { margin-block: 0; }
.ds-card-head { display: flex; flex-direction: column; gap: 8px; }
.ds-card-title, .ds-card-desc { margin: 0; }
.ds-card-widget { margin-block: 8px; }
.ds-card-foot { margin-top: auto; padding-top: 14px; display: flex; align-items: center; justify-content: space-between; gap: 12px; }
.ds-eyebrow { font-family: var(--ds-font-mono); font-size: .68rem; font-weight: 700; letter-spacing: .12em; text-transform: uppercase; opacity: .78; }
.ds-hero { overflow: hidden; }
.ds-hero-body { padding: clamp(1.05rem, 3vw, 1.75rem); display: flex; flex-direction: column; gap: 1.25rem; min-width: 0; }
.ds-hero-top { display: flex; flex-wrap: wrap; align-items: flex-start; justify-content: space-between; gap: 1.25rem; min-width: 0; }
.ds-hero-top > *, .ds-card-head-row > *, .ds-card-foot > *, .ds-hero-motifs > * { min-width: 0; }
.ds-hero-motifs { display: flex; flex-wrap: wrap; align-items: center; gap: .4rem; border-top: 1px solid color-mix(in srgb, var(--ds-border-color) 32%, transparent); padding-top: .85rem; }
.ds-hero-stamp { min-width: 10.5rem; padding: .55rem .8rem; text-align: right; }
.ds-metric-track { height: .7rem; padding: 2px; border: 1px solid color-mix(in srgb, var(--ds-border-color) 55%, transparent); }
.ds-metric-fill { height: 100%; width: var(--v, 0); background-color: var(--ds-accent-highlight); transition: width 420ms cubic-bezier(.22, 1, .36, 1); }
.ds-specimen-grid { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: .65rem; }
.ds-swatch { border: 1px solid var(--ds-border-color); border-radius: var(--ds-badge-radius, var(--ds-comp-radius)); padding: .5rem; min-height: 4.4rem; display: flex; flex-direction: column; justify-content: space-between; font-family: var(--ds-font-mono); font-size: .62rem; letter-spacing: .04em; text-transform: uppercase; }
.ds-swatch-dot { height: 1.15rem; width: 100%; background-color: var(--c); border: 1px solid color-mix(in srgb, var(--ds-border-color) 55%, transparent); }
.ds-icon-card { display: flex; flex-direction: column; align-items: center; gap: .65rem; padding: .9rem .6rem; text-align: center; }
.ds-icon-stage { display: flex; align-items: center; justify-content: center; padding: .55rem; color: var(--ds-accent-primary); }
.ds-icon-stage.has-frame { box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--ds-border-color) 50%, transparent); }
.ds-icon-stage svg { width: 2.5rem; height: 2.5rem; }
.ds-icon-stage.has-glow svg { filter: drop-shadow(0 0 6px var(--glow)); }
.ds-nav { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: .75rem; padding-bottom: .9rem; border-bottom: 1px solid color-mix(in srgb, var(--ds-border-color) 45%, transparent); }
.ds-nav-brand { display: flex; align-items: center; gap: .55rem; font-family: var(--ds-font-display); font-weight: 700; letter-spacing: .04em; }
.ds-nav-mark { display: inline-flex; align-items: center; justify-content: center; width: 1.75rem; height: 1.75rem; background-color: var(--ds-accent-primary); color: var(--ds-on-accent); border: var(--ds-comp-border); border-radius: var(--ds-badge-radius, var(--ds-comp-radius)); font-family: var(--ds-font-mono); font-size: .68rem; font-weight: 800; }
.ds-tab-dot { width: .4rem; height: .4rem; border-radius: 9999px; background-color: currentColor; opacity: .7; }
.ds-breadcrumbs { display: flex; flex-wrap: wrap; align-items: center; gap: .35rem; font-family: var(--ds-font-mono); font-size: .62rem; letter-spacing: .04em; text-transform: uppercase; opacity: .75; }
.ds-breadcrumbs [aria-current='page'] { color: var(--ds-accent-primary); opacity: 1; }
.ds-pill-row { display: flex; flex-wrap: wrap; gap: .35rem; }
.ds-pill { display: inline-flex; align-items: center; gap: .3rem; padding: .3rem .6rem; border: 1px solid color-mix(in srgb, var(--ds-border-color) 60%, transparent); border-radius: 9999px; background-color: var(--ds-bg-surface-alt); color: var(--ds-text-secondary); font-family: var(--ds-font-mono); font-size: .6rem; text-transform: uppercase; cursor: pointer; }
.ds-pill[aria-pressed='true'] { background-color: var(--ds-accent-primary); color: var(--ds-on-accent); border-color: var(--ds-accent-primary); }
.ds-table { width: 100%; border-collapse: collapse; font-family: var(--ds-font-mono); font-size: .66rem; }
.ds-table th { text-align: left; padding: .45rem .5rem; border-bottom: var(--ds-comp-border); font-size: .56rem; letter-spacing: .1em; text-transform: uppercase; opacity: .65; }
.ds-table td { padding: .5rem; border-bottom: 1px solid color-mix(in srgb, var(--ds-border-color) 30%, transparent); }
.ds-table tbody tr:hover { background-color: var(--ds-card-hover-bg); color: var(--ds-card-hover-text); }
.ds-status { display: inline-flex; padding: .12rem .4rem; border-radius: 9999px; font-size: .54rem; font-weight: 700; letter-spacing: .06em; text-transform: uppercase; }
.ds-status[data-tone='success'] { background-color: var(--ds-success); color: #fff; }
.ds-status[data-tone='warning'] { background-color: var(--ds-warning); color: #111; }
.ds-status[data-tone='danger'] { background-color: var(--ds-danger); color: #fff; }
.ds-spark { display: flex; align-items: flex-end; gap: 2px; height: 1.1rem; }
.ds-spark-bar { flex: 1; min-width: 2px; height: var(--v, 0); background-color: var(--ds-accent-primary); border-radius: 1px 1px 0 0; }
.ds-media-frame { min-height: 16rem; border: var(--ds-comp-border); border-radius: var(--ds-comp-radius); }
.ds-media-img { min-height: 16rem; }
.ds-media-note { position: absolute; left: .75rem; bottom: .75rem; z-index: 2; background-color: var(--ds-bg-surface); color: var(--ds-text-primary); border: 1px solid var(--ds-border-color); border-radius: var(--ds-badge-radius, var(--ds-comp-radius)); padding: .3rem .55rem; font-family: var(--ds-font-mono); font-size: .62rem; letter-spacing: .06em; text-transform: uppercase; }
.ds-grille { background-image: radial-gradient(var(--ds-border-color) 1.4px, transparent 1.4px); background-size: 6px 6px; border: 1px solid color-mix(in srgb, var(--ds-border-color) 55%, transparent); border-radius: var(--ds-badge-radius, var(--ds-comp-radius)); }
/* Compact markup helpers */
.u-row { display: flex; align-items: center; flex-wrap: wrap; gap: .5rem; }
.u-between { justify-content: space-between; }
.u-col { display: flex; flex-direction: column; gap: .35rem; }
.u-gap-3 { gap: .75rem; }
.u-gap-2 { gap: .5rem; }
.u-gap-4 { gap: 1rem; }
.u-grow { flex: 1; min-width: 0; }
.u-right { text-align: right; }
.u-muted { opacity: .78; }
.u-xs { font-size: .72rem; }
.u-xs-2 { font-size: .64rem; }
.u-grid-3 { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: .5rem; }
.u-grid-2 { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: .5rem; }
.u-m0 { margin: 0; }
.u-mt-1 { margin-top: .25rem; }
.u-mt-2 { margin-top: .5rem; }
.u-mt-3 { margin-top: .75rem; }
.u-lh-16 { line-height: 1.6; }
.u-p-4 { padding: 1rem; }
.u-none { flex: none; }
.u-full { width: 100%; }
.u-scroll-x { overflow-x: auto; }
.u-strong { font-weight: 700; }
.u-op-65 { opacity: .65; }
.u-op-70 { opacity: .7; }
.u-op-75 { opacity: .75; }
.u-op-80 { opacity: .8; }
.u-op-85 { opacity: .85; }
.panel-head { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px; row-gap: .5rem; min-width: 0; border-bottom: 1px solid color-mix(in srgb, var(--ds-border-color) 32%, transparent); padding-bottom: .75rem; }
.panel-head--end { align-items: flex-end; padding-bottom: 1rem; }
.panel-head > * { min-width: 0; }
.hero-copy { max-width: 48rem; min-width: 0; }
.hero-eyebrow-row { margin-bottom: .75rem; }
.hero-subline { max-width: 44rem; font-size: .92rem; line-height: 1.6; margin: 0; }
.hero-number { margin-top: .25rem; font-size: 1.1rem; font-weight: 700; }
.hero-motif-label { margin-right: .25rem; }
.ds-kicker--sm { padding: .25rem .6rem; }
.ds-badge--xs { padding: .15rem .5rem; }
.ds-badge--xxs { padding: .15rem .5rem; font-size: .62rem; }
.telemetry-value { font-size: 1.5rem; font-weight: 700; }
.telemetry-grid { margin-top: .75rem; font-size: .68rem; }
.card-foot--sm { font-size: .68rem; }
.card-foot--xs { font-size: .62rem; opacity: .65; }
.editorial-widget { padding: .85rem; }
.editorial-kicker { margin-top: .15rem; font-size: .88rem; font-weight: 700; }
.editorial-grille { height: 2.5rem; width: 3rem; flex: none; }
.switch-row { padding: .65rem .75rem; }
.switch-hint { font-size: .68rem; opacity: .75; }
.control-row { gap: .5rem; flex-wrap: nowrap; }
.glyph-code { width: 100%; text-align: left; }
.glyph-name { font-weight: 700; line-height: 1.15; }
.glyph-grid { grid-template-columns: repeat(6, minmax(0, 1fr)); margin-top: 1.25rem; }
.spec-copy { max-width: 34rem; }
.spec-title { font-size: 1.4rem; margin: .3rem 0; }
.spec-swatches { max-width: 34rem; }
.crumb-tail { margin-left: auto; opacity: .6; }
.nav-caption { font-size: .64rem; line-height: 1.6; margin: 0; }
.alert-title { display: block; font-size: .68rem; }
.modal-body { position: relative; }
.modal-note { margin: .5rem 0 0; line-height: 1.6; }
.modal-actions { justify-content: flex-end; margin-top: .75rem; }
.media-head { align-items: flex-end; border-bottom: 1px solid color-mix(in srgb, var(--ds-border-color) 32%, transparent); padding-bottom: 1rem; }
.media-badge { font-size: .62rem; }
.media-grid { grid-template-columns: 1.6fr 1fr; gap: 1rem; margin-top: 1rem; }
.ds-sample { overflow: hidden; padding: .25rem; text-align: left; font-size: .62rem; }
.ds-sample-img { display: block; height: 3.5rem; width: 100%; object-fit: cover; filter: var(--ds-image-filter); }
.ds-sample-label { display: block; margin-top: .25rem; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.ds-grid-4 { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: .75rem; }
.ds-kpi-value { margin-top: .25rem; font-size: 1.35rem; font-weight: 700; font-variant-numeric: tabular-nums; }
.ds-page-switcher { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: .75rem; padding: .65rem .9rem; background-color: var(--ds-card-bg); color: var(--ds-text-primary); border: var(--ds-card-border-width) var(--ds-card-border-style) var(--ds-card-border-color); border-radius: var(--ds-card-radius); }
.ds-page-tabs { display: flex; flex-wrap: wrap; gap: .35rem; }
.ds-page-tab { background-color: var(--ds-bg-surface-alt); color: var(--ds-text-secondary); border: 1px solid color-mix(in srgb, var(--ds-border-color) 55%, transparent); border-radius: var(--ds-badge-radius, var(--ds-comp-radius)); padding: .35rem .7rem; font-family: var(--ds-font-mono); font-size: .66rem; font-weight: 700; text-transform: uppercase; cursor: pointer; }
.ds-page-tab[data-active='true'] { background-color: var(--ds-accent-primary); color: var(--ds-on-accent); border-color: var(--ds-accent-primary); }
.ds-page-view { display: flex; flex-direction: column; gap: 1.5rem; }
.ds-page-view[hidden] { display: none; }`;
}
