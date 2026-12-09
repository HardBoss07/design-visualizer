'use client';

import { useInspectable } from '@/hooks/useInspectable';
import { PRESET_COUNT } from '@/styles/registry';

function buildAlertItems() {
  return [
    {
      tone: 'info',
      icon: 'i',
      title: 'Token catalog refreshed',
      body: `${PRESET_COUNT} aesthetics available in the library.`,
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
}

/**
 * Feedback stack specimen showcasing info/success/warning/danger alerts, toast, and modal dialog.
 * @returns Feedback stack preview card.
 */
export function FeedbackStackCard() {
  const card = useInspectable('cardSurface', 'Feedback Surface');
  const alert = useInspectable('alertBanner', 'Alert Banner');
  const toast = useInspectable('toast', 'Toast Notification');
  const modal = useInspectable('modal', 'Modal Dialog');
  const badge = useInspectable('badge', 'Feedback Badge');
  const items = buildAlertItems();

  return (
    <article className="ds-surface ds-panel flex flex-col gap-3" {...card}>
      <div className="flex min-w-0 flex-wrap items-center justify-between gap-2 border-b border-current/20 pb-3">
        <span className="ds-eyebrow">09 / Feedback Stack</span>
        <span className="ds-badge px-2 py-0.5 text-[10px]" {...badge}>
          LIVE STATES
        </span>
      </div>

      <div className="space-y-2" {...alert}>
        {items.map((item) => (
          <div key={item.tone} className="ds-alert" data-tone={item.tone}>
            <span className="ds-alert-icon" aria-hidden="true">
              {item.icon}
            </span>
            <span>
              <strong className="block text-[11px]">{item.title}</strong>
              <span className="opacity-85">{item.body}</span>
            </span>
          </div>
        ))}
      </div>

      <div className="ds-toast" role="status" {...toast}>
        <span className="ds-toast-dot" aria-hidden="true" />
        <span className="flex-1">Autosaved local token overrides · just now</span>
        <span className="opacity-70">DISMISS</span>
      </div>

      <div className="ds-modal" {...modal}>
        <div className="ds-modal-scrim" aria-hidden="true" />
        <div className="relative">
          <div className="flex items-center justify-between gap-2">
            <span className="ds-eyebrow">Confirm export</span>
            <span className="ds-mono text-[9px] opacity-60">MODAL / DIALOG</span>
          </div>
          <p className="mt-2 text-xs leading-relaxed opacity-85">
            Export all three compiled artifacts using the resolved token tree?
          </p>
          <div className="mt-3 flex justify-end gap-2">
            <button type="button" className="ds-btn-secondary">
              Cancel
            </button>
            <button type="button" className="ds-btn-primary">
              Export all
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
