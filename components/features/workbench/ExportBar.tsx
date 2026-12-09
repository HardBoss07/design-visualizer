'use client';

import { ExportOptionCard } from '@/components/shared/ExportOptionCard';
import { ActionToggleBanner } from '@/components/ui/ActionPillButton';
import { PanelSection } from '@/components/ui/PanelSection';
import { TinyButton } from '@/components/ui/TinyButton';
import { useExportActions } from '@/hooks/useExportActions';

function SegmentedSwitch<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T;
  options: ReadonlyArray<{ id: T; text: string }>;
  onChange: (next: T) => void;
}) {
  return (
    <fieldset
      aria-label={label}
      className="m-0 flex min-w-0 items-center gap-1 rounded-md border border-white/10 bg-slate-900/90 p-0.5"
    >
      {options.map((item) => {
        const active = item.id === value;
        return (
          <button
            key={item.id}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(item.id)}
            className={`flex-1 rounded px-2 py-1 font-mono text-[9px] font-bold whitespace-nowrap transition ${
              active
                ? 'bg-sky-400 text-slate-950'
                : 'text-slate-300 hover:bg-white/10 hover:text-white'
            }`}
          >
            {item.text}
          </button>
        );
      })}
    </fieldset>
  );
}

/**
 * Export workbench panel providing dual-polarity toggles, ornament export flags, share links, and ZIP downloads.
 * @returns Export workbench panel.
 */
export function ExportBar() {
  const {
    presetId,
    ornamentName,
    polarity,
    overrideCount,
    ornamentsEnabled,
    includeBothPolarities,
    htmlScope,
    setHtmlScope,
    agentPromptFormat,
    setAgentPromptFormat,
    summary,
    options,
    copiedId,
    linkCopied,
    status,
    toggleIncludeBothPolarities,
    toggleOrnaments,
    downloadOption,
    copyOption,
    downloadAllArchive,
    copyShareableLink,
    shareWarning,
    dismissShareWarning,
  } = useExportActions();

  return (
    <PanelSection
      title="Export"
      hint={`${presetId} · ${overrideCount} override${overrideCount === 1 ? '' : 's'} · ${polarity}`}
      action={
        <div className="flex items-center gap-1">
          <TinyButton
            onClick={() => void copyShareableLink()}
            title="Copy shareable URL for the current preset and toggles"
          >
            {linkCopied ? 'Copied' : 'Share'}
          </TinyButton>
          <TinyButton
            onClick={() => void downloadAllArchive()}
            title="Download all export artifacts"
          >
            All ↓
          </TinyButton>
        </div>
      }
    >
      <ActionToggleBanner
        active={includeBothPolarities}
        onClick={toggleIncludeBothPolarities}
        tone="sky"
      >
        Polarity:{' '}
        {includeBothPolarities ? 'BOTH (LIGHT + DARK)' : `ACTIVE ONLY (${polarity.toUpperCase()})`}
      </ActionToggleBanner>

      <ActionToggleBanner active={ornamentsEnabled} onClick={toggleOrnaments} tone="emerald">
        Ornaments: {ornamentsEnabled ? 'ON' : 'OFF'} · {ornamentName}
      </ActionToggleBanner>

      <div className="space-y-1.5">
        {options.map((option) => {
          const controls =
            option.id === 'html' ? (
              <SegmentedSwitch
                label="HTML export scope"
                value={htmlScope}
                options={[
                  { id: 'current', text: 'Current Page' },
                  { id: 'all', text: 'All Pages' },
                ]}
                onChange={setHtmlScope}
              />
            ) : option.id === 'agent-prompt' ? (
              <SegmentedSwitch
                label="Agent prompt token format"
                value={agentPromptFormat}
                options={[
                  { id: 'css', text: 'CSS' },
                  { id: 'tailwind', text: 'Tailwind v4' },
                ]}
                onChange={setAgentPromptFormat}
              />
            ) : undefined;

          return (
            <ExportOptionCard
              key={option.id}
              option={option}
              summary={summary}
              copied={copiedId === option.id}
              controls={controls}
              onDownload={() => downloadOption(option)}
              onCopy={() => void copyOption(option)}
            />
          );
        })}
      </div>

      {shareWarning ? (
        <div
          role="status"
          className="flex items-start justify-between gap-2 rounded border border-amber-400/40 bg-amber-950/40 px-2 py-1.5 text-[10px] leading-snug text-amber-200"
        >
          <span>{shareWarning}</span>
          <button
            type="button"
            onClick={dismissShareWarning}
            className="shrink-0 rounded px-1 font-mono text-[9px] font-bold text-amber-200 hover:bg-amber-400/20"
            aria-label="Dismiss share URL warning"
          >
            Dismiss
          </button>
        </div>
      ) : null}

      <p className="mt-2 min-h-3 font-mono text-[9px] text-sky-300">{status}</p>
    </PanelSection>
  );
}
