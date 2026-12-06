/** Form, feedback and terminal primitives for the standalone HTML specimen. */
export function layoutControlsCss(): string {
  return `/* --- Forms & states --- */
.ds-input, .ds-select {
  width: 100%;
  padding: 0.55rem 0.7rem;
  font-size: 0.74rem;
  outline: none;
}
.ds-select {
  background-color: var(--ds-input-bg);
  color: var(--ds-input-text);
  border: var(--ds-input-border-width) var(--ds-input-border-style) var(--ds-input-border-color);
  border-radius: var(--ds-input-radius);
  font-family: var(--ds-font-mono);
}
.ds-select:focus-visible {
  outline: var(--ds-input-focus-width) solid var(--ds-input-focus-color);
  outline-offset: var(--ds-input-focus-offset);
}
.ds-input[data-tone='error'], .ds-select[data-tone='error'] {
  border-color: var(--ds-danger); box-shadow: 0 0 0 1px var(--ds-danger);
}
.ds-input[data-tone='valid'], .ds-select[data-tone='valid'] { border-color: var(--ds-success); }
.ds-form-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0.8rem; }
.ds-field { display: flex; flex-direction: column; gap: 0.3rem; min-width: 0; }
.ds-label {
  font-family: var(--ds-font-mono); font-size: 0.58rem; font-weight: 700;
  letter-spacing: 0.1em; text-transform: uppercase; opacity: 0.72;
}
.ds-check-row {
  display: flex; align-items: center; gap: 0.55rem; font-size: 0.72rem; cursor: pointer;
}
.ds-checkbox, .ds-radio {
  appearance: none; width: 1.05rem; height: 1.05rem; flex: none;
  display: inline-grid; place-content: center; cursor: pointer;
  background-color: var(--ds-toggle-off-bg);
  border: var(--ds-toggle-border-width) var(--ds-toggle-border-style) var(--ds-toggle-border-color);
  border-radius: 3px;
}
.ds-radio { border-radius: 50%; }
.ds-checkbox::before {
  content: ''; width: 0.55rem; height: 0.55rem; transform: scale(0);
  transition: transform 120ms ease; background-color: var(--ds-toggle-on-indicator);
  clip-path: polygon(14% 44%, 0 65%, 50% 100%, 100% 16%, 80% 0, 43% 62%);
}
.ds-radio::before {
  content: ''; width: 0.5rem; height: 0.5rem; border-radius: 50%; transform: scale(0);
  transition: transform 120ms ease; background-color: var(--ds-toggle-on-indicator);
}
.ds-checkbox:checked, .ds-radio:checked {
  background-color: var(--ds-toggle-on-bg); border-color: var(--ds-toggle-on-border);
}
.ds-checkbox:checked::before, .ds-radio:checked::before { transform: scale(1); }
.ds-range { width: 100%; accent-color: var(--ds-accent-primary); cursor: pointer; }
.ds-switch { cursor: pointer; }
.ds-switch[aria-checked='true'] .ds-switch-thumb {
  transform: translateX(19px); background-color: var(--ds-toggle-on-indicator);
}
.ds-switch[aria-checked='true'] {
  background-color: var(--ds-toggle-on-bg); border-color: var(--ds-toggle-on-border);
}
/* --- Feedback --- */
.ds-alert {
  display: flex; align-items: flex-start; gap: 0.6rem;
  font-size: 0.72rem; line-height: 1.35;
}
.ds-alert-icon {
  display: inline-grid; place-content: center; flex: none;
  width: 1.25rem; height: 1.25rem; border-radius: 9999px;
  background-color: var(--ds-alert-indicator); color: var(--ds-alert-bg);
  font-family: var(--ds-font-mono); font-size: 0.6rem; font-weight: 800;
}
.ds-alert[data-tone='info'] { border-left: 4px solid var(--ds-accent-secondary); }
.ds-alert[data-tone='success'] { border-left: 4px solid var(--ds-success); }
.ds-alert[data-tone='warning'] { border-left: 4px solid var(--ds-warning); }
.ds-alert[data-tone='danger'] { border-left: 4px solid var(--ds-danger); }
.ds-toast {
  display: flex; align-items: center; gap: 0.65rem; padding: 0.65rem 0.8rem;
  background-color: var(--ds-alert-on-bg); color: var(--ds-alert-on-text);
  border: var(--ds-alert-border-width) var(--ds-alert-border-style) var(--ds-alert-on-border);
  border-radius: var(--ds-alert-radius);
  box-shadow: 0 10px 24px rgba(0, 0, 0, 0.28);
  font-family: var(--ds-font-mono); font-size: 0.68rem;
}
.ds-toast-dot { width: 0.5rem; height: 0.5rem; border-radius: 9999px; background-color: currentColor; }
.ds-modal {
  position: relative; padding: 0.95rem;
  background-color: var(--ds-bg-surface); color: var(--ds-text-primary);
  border: var(--ds-card-border-width) var(--ds-card-border-style) var(--ds-card-border-color);
  border-radius: var(--ds-card-radius); box-shadow: var(--ds-card-shadow);
}
.ds-modal-scrim {
  position: absolute; inset: 0; pointer-events: none; border-radius: inherit;
  background-color: color-mix(in srgb, var(--ds-bg-page) 55%, transparent);
}
/* --- Code terminal --- */
.ds-terminal {
  background-color: var(--ds-bg-inset); color: var(--ds-inset-text);
  border: var(--ds-input-border-width) var(--ds-input-border-style) var(--ds-input-border-color);
  border-radius: var(--ds-input-radius);
  font-family: var(--ds-font-mono); font-size: 0.68rem; overflow: hidden;
}
.ds-terminal-bar {
  display: flex; align-items: center; justify-content: space-between; gap: 0.5rem;
  padding: 0.4rem 0.65rem;
  border-bottom: 1px solid color-mix(in srgb, var(--ds-border-color) 40%, transparent);
  background-color: color-mix(in srgb, var(--ds-bg-inset) 80%, var(--ds-border-color));
  font-size: 0.6rem; letter-spacing: 0.06em; text-transform: uppercase;
}
.ds-terminal-body {
  margin: 0; padding: 0.65rem 0.75rem; display: flex; flex-direction: column;
  gap: 0.28rem; overflow-x: auto;
}
.ds-terminal-line { display: flex; gap: 0.65rem; white-space: pre; }
.ds-line-no { opacity: 0.4; user-select: none; min-width: 1.2rem; text-align: right; }
.ds-code-key { color: var(--ds-accent-highlight); }
.ds-code-string { color: var(--ds-success); }
.ds-code-comment { opacity: 0.55; font-style: italic; }
.ds-code-accent { color: var(--ds-accent-primary); }
.ds-copy {
  border: 1px solid color-mix(in srgb, var(--ds-border-color) 60%, transparent);
  border-radius: 3px; background-color: transparent; color: inherit;
  padding: 0.1rem 0.4rem; font-family: var(--ds-font-mono);
  font-size: 0.55rem; text-transform: uppercase; cursor: pointer;
}
.ds-copy:hover { background-color: var(--ds-accent-primary); color: var(--ds-on-accent); }
.ds-meta-strip {
  display: grid; grid-template-columns: repeat(auto-fit, minmax(6rem, 1fr));
  gap: 0.5rem;
  border-top: 1px solid color-mix(in srgb, var(--ds-border-color) 35%, transparent);
  padding-top: 0.55rem; font-family: var(--ds-font-mono); font-size: 0.58rem;
}
.ds-meta-strip dt { opacity: 0.55; text-transform: uppercase; letter-spacing: 0.08em; }
.ds-meta-strip dd { margin: 0.1rem 0 0; font-weight: 700; }
@media (max-width: 1024px) {
  .ds-grid-3, .ds-grid-2, .ds-form-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .ds-specimen-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .ds-panel, .ds-hero-body { padding: var(--ds-tablet-surface-padding); }
}
@media (max-width: 640px) {
  .ds-grid-3, .ds-grid-2, .ds-form-grid, .ds-specimen-grid, .u-grid-3, .u-grid-2 {
    grid-template-columns: 1fr;
  }
  .ds-hero-top { flex-direction: column; }
  .ds-hero-stamp { width: 100%; text-align: left; }
  .ds-nav { flex-direction: column; align-items: flex-start; }
  .ds-panel, .ds-hero-body { padding: var(--ds-mobile-surface-padding); }
}`;
}
