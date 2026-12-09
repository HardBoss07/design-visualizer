'use client';

import { ResetButton } from '@/components/ui/ResetButton';
import { type RgbChannelKey, useColorField } from '@/hooks/useColorField';

const CHANNELS: ReadonlyArray<{ key: RgbChannelKey; label: string }> = [
  { key: 'r', label: 'R' },
  { key: 'g', label: 'G' },
  { key: 'b', label: 'B' },
];

/**
 * Props for the `ColorField` HEX/RGB/Alpha token editor molecule.
 */
export interface ColorFieldProps {
  /** Human-readable token label. */
  label: string;
  /** Current CSS color value. */
  value: string;
  /** Callback invoked with the updated CSS color string. */
  onChange: (value: string) => void;
  /** Optional reset handler restoring the authored color. */
  onReset?: () => void;
  /** Displays the reset button when true. */
  modified?: boolean;
  /** Expands the RGB channel sliders initially when true. */
  defaultOpen?: boolean;
}

function noopReset(): void {
  // Intentionally empty when no reset handler is provided.
}

/**
 * Interactive color field with native picker, HEX input, alpha slider, and expandable RGB channels.
 * @param props Color label, value, change/reset callbacks, and state flags.
 * @returns Color editing control group.
 */
export function ColorField({
  label,
  value,
  onChange,
  onReset,
  modified = false,
  defaultOpen = false,
}: ColorFieldProps) {
  const {
    open,
    draft,
    pickerHex,
    rgb,
    alphaPercent,
    toggleChannels,
    applyPickerColor,
    applyHexDraft,
    applyAlphaPercent,
    applyRgbChannel,
  } = useColorField(value, onChange, defaultOpen);

  return (
    <div className="rounded-md border border-white/10 bg-slate-950/40 p-1.5">
      <div className="flex items-center gap-2">
        <input
          type="color"
          value={pickerHex}
          onChange={(event) => applyPickerColor(event.target.value)}
          aria-label={`${label} color wheel`}
          className="h-7 w-8 shrink-0 cursor-pointer rounded border border-white/20 bg-transparent p-0"
        />
        <span className="min-w-0 flex-1 truncate text-[10px] font-semibold text-slate-300">
          {label}
        </span>
        <span className="font-mono text-[9px] text-slate-500">{alphaPercent}%</span>
        <ResetButton onClick={onReset ?? noopReset} visible={modified} label={`Reset ${label}`} />
        <button
          type="button"
          onClick={toggleChannels}
          aria-expanded={open}
          className="rounded border border-white/10 bg-white/5 px-1.5 py-0.5 font-mono text-[9px] text-slate-300 hover:bg-white/10"
        >
          {open ? 'RGB ▲' : 'RGB ▼'}
        </button>
      </div>

      <div className="mt-1.5 flex items-center gap-1.5">
        <input
          type="text"
          value={draft}
          aria-label={`${label} hex value`}
          onChange={(event) => applyHexDraft(event.target.value)}
          className="h-6 w-20 rounded border border-white/10 bg-black/40 px-1 font-mono text-[9px] text-sky-200 outline-none focus:border-sky-400"
        />
        <input
          type="range"
          min={0}
          max={100}
          value={alphaPercent}
          aria-label={`${label} opacity`}
          onChange={(event) => applyAlphaPercent(Number(event.target.value))}
          className="min-w-0 flex-1 accent-sky-400"
        />
      </div>

      {open ? (
        <div className="mt-1.5 space-y-1">
          {CHANNELS.map((channel) => (
            <div key={channel.key} className="flex items-center gap-1.5">
              <span className="w-3 font-mono text-[9px] text-slate-500">{channel.label}</span>
              <input
                type="range"
                min={0}
                max={255}
                value={rgb[channel.key]}
                aria-label={`${label} ${channel.label} channel`}
                onChange={(event) => applyRgbChannel(channel.key, Number(event.target.value))}
                className="min-w-0 flex-1 accent-sky-400"
              />
              <input
                type="number"
                min={0}
                max={255}
                value={rgb[channel.key]}
                aria-label={`${label} ${channel.label} value`}
                onChange={(event) => applyRgbChannel(channel.key, Number(event.target.value))}
                className="h-6 w-12 rounded border border-white/10 bg-black/40 px-1 text-center font-mono text-[9px] text-slate-200 outline-none focus:border-sky-400"
              />
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
}
