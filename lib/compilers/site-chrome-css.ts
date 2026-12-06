/**
 * Standalone site-chrome CSS shared by the style.css and theme.css exports.
 * Everything reads the resolved --ds-* custom properties, so the navbar and
 * footer stay token-driven in exported artifacts as well as in the preview.
 */
export function siteChromeCss(): string {
  return `/* Site navbar */
.dv-navbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 12px 16px;
  background-color: var(--ds-card-bg);
  color: var(--ds-text-primary);
  border: var(--ds-card-border-width) var(--ds-card-border-style) var(--ds-card-border-color);
  border-radius: var(--ds-card-radius);
  box-shadow: var(--ds-card-shadow);
}
.dv-navbar-brand { display: flex; align-items: center; gap: 10px; font-family: var(--ds-font-display); font-weight: 700; letter-spacing: 0.04em; }
.dv-navbar-mark {
  display: inline-flex; align-items: center; justify-content: center;
  width: 28px; height: 28px;
  background-color: var(--ds-accent-primary);
  color: var(--ds-kicker-text, var(--ds-on-accent));
  border-radius: var(--ds-badge-radius);
  font-family: var(--ds-font-mono); font-size: 11px; font-weight: 800;
}
.dv-navbar-title { font-size: 0.92rem; white-space: nowrap; }
.dv-navbar-links { display: flex; align-items: center; flex-wrap: wrap; gap: 4px; }
.dv-navbar-link {
  background-color: transparent; color: var(--ds-text-secondary);
  border: 1px solid transparent; border-radius: var(--ds-badge-radius);
  padding: 0.4rem 0.65rem;
  font-family: var(--ds-font-mono); font-size: 0.68rem; font-weight: 700;
  letter-spacing: 0.05em; text-transform: uppercase; cursor: pointer;
}
.dv-navbar-link[data-active="true"] {
  background-color: var(--ds-accent-primary);
  color: var(--ds-kicker-text, var(--ds-on-accent));
  border-color: var(--ds-accent-primary);
}
.dv-navbar-link[data-active="true"]::after {
  content: ""; display: block; height: 2px; margin-top: 3px;
  background-color: currentColor; opacity: 0.65;
}
.dv-navbar-actions { display: flex; align-items: center; gap: 8px; }
.dv-navbar-search {
  display: inline-flex; align-items: center; gap: 8px;
  padding: 0.4rem 0.6rem;
  background-color: var(--ds-bg-surface-alt); color: var(--ds-text-secondary);
  border: 1px solid color-mix(in srgb, var(--ds-border-color) 55%, transparent);
  border-radius: var(--ds-badge-radius);
  font-family: var(--ds-font-mono); font-size: 0.66rem; cursor: pointer;
}
.dv-navbar-kbd { font-weight: 800; letter-spacing: 0.04em; }
.dv-navbar-cta {
  background-color: var(--ds-button-primary-bg);
  color: var(--ds-btn-primary-text, var(--ds-button-primary-text));
  border: var(--ds-button-primary-border-width) var(--ds-button-primary-border-style) var(--ds-button-primary-border-color);
  border-radius: var(--ds-button-primary-radius);
  box-shadow: var(--ds-button-primary-shadow);
  padding: 0.5rem 0.85rem;
  font-family: var(--ds-font-mono); font-size: 0.7rem; font-weight: 700; cursor: pointer;
}

/* Site footer */
.dv-footer {
  display: flex; flex-direction: column; gap: 16px;
  padding: var(--card-pad, 24px);
  background-color: var(--ds-card-bg); color: var(--ds-text-primary);
  border: var(--ds-card-border-width) var(--ds-card-border-style) var(--ds-card-border-color);
  border-radius: var(--ds-card-radius);
  box-shadow: var(--ds-card-shadow);
}
.dv-footer-top { display: grid; grid-template-columns: 1.5fr 1fr 1fr 1fr; gap: 20px; }
.dv-footer-brand { display: flex; flex-direction: column; gap: 8px; }
.dv-footer-title { font-family: var(--ds-font-display); font-size: 1.1rem; font-weight: 700; letter-spacing: 0.03em; }
.dv-footer-colophon { margin: 0; max-width: 26ch; font-size: 0.72rem; line-height: 1.55; color: var(--ds-text-secondary); }
.dv-footer-status {
  display: inline-flex; align-items: center; gap: 6px; align-self: flex-start;
  padding: 0.25rem 0.55rem;
  background-color: var(--ds-badge-bg); color: var(--ds-badge-text);
  border: var(--ds-badge-border-width) var(--ds-badge-border-style) var(--ds-badge-border-color);
  border-radius: var(--ds-badge-radius);
  font-family: var(--ds-font-mono); font-size: 0.58rem; font-weight: 700; letter-spacing: 0.06em;
}
.dv-footer-status-dot { width: 6px; height: 6px; border-radius: 9999px; background-color: var(--ds-success); }
.dv-footer-col { display: flex; flex-direction: column; gap: 6px; }
.dv-footer-col-title { margin: 0 0 2px; font-family: var(--ds-font-mono); font-size: 0.6rem; font-weight: 800; letter-spacing: 0.1em; text-transform: uppercase; opacity: 0.65; }
.dv-footer-link {
  align-self: flex-start; background: none; border: 0; padding: 0;
  color: var(--ds-text-secondary); font-family: var(--ds-font-mono); font-size: 0.7rem;
  text-align: left; cursor: pointer;
}
.dv-footer-link:hover { color: var(--ds-accent-primary); }
.dv-footer-legal {
  display: flex; align-items: center; justify-content: space-between; gap: 12px;
  padding-top: 14px;
  border-top: 1px dashed color-mix(in srgb, var(--ds-border-color) 45%, transparent);
  font-family: var(--ds-font-mono); font-size: 0.62rem; color: var(--ds-text-secondary);
}
.dv-footer-social { display: flex; flex-wrap: wrap; gap: 6px; }
.dv-footer-chip {
  padding: 0.25rem 0.55rem;
  background-color: var(--ds-bg-surface-alt); color: var(--ds-text-primary);
  border: 1px solid color-mix(in srgb, var(--ds-border-color) 55%, transparent);
  border-radius: var(--ds-badge-radius);
  font-family: var(--ds-font-mono); font-size: 0.6rem; cursor: pointer;
}

@media (max-width: 1024px) {
  .dv-navbar-links { display: none; }
  .dv-footer-top { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
@media (max-width: 640px) {
  .dv-navbar { flex-wrap: wrap; }
  .dv-navbar-actions { width: 100%; justify-content: space-between; }
  .dv-footer-top { grid-template-columns: 1fr; }
  .dv-footer-legal { flex-direction: column; align-items: flex-start; }
}`;
}
