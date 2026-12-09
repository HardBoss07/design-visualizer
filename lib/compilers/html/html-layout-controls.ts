/** Form, feedback and terminal primitives for the standalone HTML specimen. */
export function layoutControlsCss(): string {
  return `/* --- Forms & states --- */
.ds-input, .ds-select { width: 100%; padding: .55rem .7rem; font-size: .74rem; outline: none; }
.ds-select { background-color: var(--ds-input-bg); color: var(--ds-input-text); border: var(--ds-input-border, var(--ds-comp-border)); border-radius: var(--ds-input-radius, var(--ds-comp-radius)); font-family: var(--ds-font-mono); }
.ds-select:focus-visible { outline: var(--ds-input-focus-width, var(--ds-comp-focus-width)) solid var(--ds-input-focus-color); outline-offset: var(--ds-input-focus-offset, var(--ds-comp-focus-offset)); }
.ds-input[data-tone='error'], .ds-select[data-tone='error'] { border-color: var(--ds-danger); box-shadow: 0 0 0 1px var(--ds-danger); }
.ds-input[data-tone='valid'], .ds-select[data-tone='valid'] { border-color: var(--ds-success); }
.ds-form-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: .8rem; }
.ds-field { display: flex; flex-direction: column; gap: .3rem; min-width: 0; }
.ds-label { font-family: var(--ds-font-mono); font-size: .58rem; font-weight: 700; letter-spacing: .1em; text-transform: uppercase; opacity: .72; }
.ds-check-row { display: flex; align-items: center; gap: .55rem; font-size: .72rem; cursor: pointer; }
.ds-checkbox, .ds-radio { appearance: none; width: 1.05rem; height: 1.05rem; flex: none; display: inline-grid; place-content: center; cursor: pointer; background-color: var(--ds-toggle-off-bg); border: var(--ds-toggle-border, var(--ds-comp-border)); border-radius: 3px; }
.ds-radio { border-radius: 50%; }
.ds-checkbox::before { content: ''; width: .55rem; height: .55rem; transform: scale(0); transition: transform 120ms ease; background-color: var(--ds-toggle-on-indicator); clip-path: polygon(14% 44%, 0 65%, 50% 100%, 100% 16%, 80% 0, 43% 62%); }
.ds-radio::before { content: ''; width: .5rem; height: .5rem; border-radius: 50%; transform: scale(0); transition: transform 120ms ease; background-color: var(--ds-toggle-on-indicator); }
.ds-checkbox:checked, .ds-radio:checked { background-color: var(--ds-toggle-on-bg); border-color: var(--ds-toggle-on-border); }
.ds-checkbox:checked::before, .ds-radio:checked::before { transform: scale(1); }
.ds-range { width: 100%; accent-color: var(--ds-accent-primary); cursor: pointer; }
.ds-switch[aria-checked='true'] { justify-content: flex-end; background-color: var(--ds-toggle-on-bg); border-color: var(--ds-toggle-on-border); }
.ds-switch[aria-checked='true'] .ds-switch-thumb { background-color: var(--ds-toggle-on-indicator); }
/* --- Feedback --- */
.ds-alert { display: flex; align-items: flex-start; gap: .6rem; font-size: .72rem; line-height: 1.35; }
.ds-alert-icon { display: inline-grid; place-content: center; flex: none; width: 1.25rem; height: 1.25rem; border-radius: 9999px; background-color: var(--ds-alert-indicator); color: var(--ds-alert-bg); font-family: var(--ds-font-mono); font-size: .6rem; font-weight: 800; }
.ds-alert[data-tone='info'] { border-left: 4px solid var(--ds-accent-secondary); }
.ds-toast { display: flex; align-items: center; gap: .65rem; padding: .65rem .8rem; background-color: var(--ds-alert-on-bg); color: var(--ds-alert-on-text); border: var(--ds-alert-border, var(--ds-comp-border)); border-radius: var(--ds-alert-radius, var(--ds-comp-radius)); box-shadow: 0 10px 24px rgba(0, 0, 0, .28); font-family: var(--ds-font-mono); font-size: .68rem; }
.ds-toast-dot { width: .5rem; height: .5rem; border-radius: 9999px; background-color: currentColor; }
.ds-modal { position: relative; padding: .95rem; background-color: var(--ds-bg-surface); color: var(--ds-text-primary); border: var(--ds-comp-border); border-radius: var(--ds-comp-radius); box-shadow: var(--ds-comp-shadow); }
.ds-modal-scrim { position: absolute; inset: 0; pointer-events: none; border-radius: inherit; background-color: color-mix(in srgb, var(--ds-bg-page) 55%, transparent); }
/* --- Code terminal --- */
.ds-terminal { background-color: var(--ds-bg-inset); color: var(--ds-inset-text); border: var(--ds-input-border, var(--ds-comp-border)); border-radius: var(--ds-input-radius, var(--ds-comp-radius)); font-family: var(--ds-font-mono); font-size: .68rem; overflow: hidden; }
.ds-terminal-bar { display: flex; align-items: center; justify-content: space-between; gap: .5rem; padding: .4rem .65rem; border-bottom: 1px solid color-mix(in srgb, var(--ds-border-color) 40%, transparent); background-color: color-mix(in srgb, var(--ds-bg-inset) 80%, var(--ds-border-color)); font-size: .6rem; letter-spacing: .06em; text-transform: uppercase; }
.ds-terminal-body { margin: 0; padding: .65rem .75rem; display: flex; flex-direction: column; gap: .28rem; overflow-x: auto; }
.ds-terminal-line { display: flex; gap: .65rem; white-space: pre; }
.ds-line-no { opacity: .4; user-select: none; min-width: 1.2rem; text-align: right; }
.ds-code-key { color: var(--ds-accent-highlight); }
.ds-code-string { color: var(--ds-success); }
.ds-code-comment { opacity: .55; font-style: italic; }
.ds-code-accent { color: var(--ds-accent-primary); }
.ds-copy { border: 1px solid color-mix(in srgb, var(--ds-border-color) 60%, transparent); border-radius: 3px; background-color: transparent; color: inherit; padding: .1rem .4rem; font-family: var(--ds-font-mono); font-size: .55rem; text-transform: uppercase; cursor: pointer; }
.ds-copy:hover { background-color: var(--ds-accent-primary); color: var(--ds-on-accent); }
.ds-meta-strip { display: grid; grid-template-columns: repeat(auto-fit, minmax(6rem, 1fr)); gap: .5rem; border-top: 1px solid color-mix(in srgb, var(--ds-border-color) 35%, transparent); padding-top: .55rem; font-family: var(--ds-font-mono); font-size: .58rem; }
.ds-meta-strip dt { opacity: .55; text-transform: uppercase; letter-spacing: .08em; }
.ds-meta-strip dd { margin: .1rem 0 0; font-weight: 700; }
@media (max-width: 1024px) {
  .ds-grid-4, .ds-grid-3, .ds-grid-2, .ds-form-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .ds-specimen-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .ds-panel, .ds-hero-body { padding: var(--ds-tablet-surface-padding); }
}
@media (max-width: 640px) {
  .ds-grid-4, .ds-grid-3, .ds-grid-2, .ds-form-grid, .ds-specimen-grid, .u-grid-3, .u-grid-2 { grid-template-columns: 1fr; }
  .ds-hero-top { flex-direction: column; }
  .ds-hero-stamp { width: 100%; text-align: left; }
  .ds-nav { flex-direction: column; align-items: flex-start; }
  .ds-panel, .ds-hero-body { padding: var(--ds-mobile-surface-padding); }
}`;
}
