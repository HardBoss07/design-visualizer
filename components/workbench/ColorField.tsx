'use client';

import { useEffect, useState } from 'react';
import { alphaOf, colorToHex, hexToRgb, isHexColor, rgbToHex, withAlpha } from '@/lib/color-math';
import type { RgbColor } from '@/lib/color-math';
import { ResetButton } from './ui';

type Channel = 'r' | 'g' | 'b';

const CHANNELS: Array<{ key: Channel; label: string }> = [
  { key: 'r', label: 'R' },
  { key: 'g', label: 'G' },
  { key: 'b', label: 'B' },
];

interface ColorFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  onReset?: () => void;
  modified?: boolean;
  defaultOpen?: boolean;
}

/** Native wheel + HEX + full RGB 0-255 + alpha for any token. */
export function ColorField({
  label,
  value,
  onChange,
  onReset,
  modified = false,
  defaultOpen = false,
}: ColorFieldProps) {
  const [open, setOpen] = useState(defaultOpen);
  const [draft, setDraft] = useState(colorToHex(value));
  const rgb = hexToRgb(value);
  const alpha = Math.round(alphaOf(value) * 100);

  useEffect(() => {
    setDraft(colorToHex(value));
  }, [value]);

  const setChannel = (channel: Channel, next: number) => {
    if (!Number.isFinite(next)) return;
    onChange(rgbToHex({ ...rgb, [channel]: next } as RgbColor));
  };

  const commitHex = (text: string) => {
    setDraft(text);
    if (isHexColor(text)) onChange(withAlpha(text, alphaOf(value)));
  };

  return (
    <div className="rounded-md border border-white/10 bg-slate-950/40 p-1.5">
      <div className="flex items-center gap-2">
        <input
          type="color"
          value={colorToHex(value)}
          onChange={(event) => onChange(withAlpha(event.target.value, alphaOf(value)))}
          aria-label={`${label} color wheel`}
          className="h-7 w-8 shrink-0 cursor-pointer rounded border border-white/20 bg-transparent p-0"
        />
        <span className="min-w-0 flex-1 truncate text-[10px] font-semibold text-slate-300">
          {label}
        </span>
        <span className="font-mono text-[9px] text-slate-500">{alpha}%</span>
        <ResetButton
          onClick={onReset ?? (() => undefined)}
          visible={modified}
          label={`Reset ${label}`}
        />
        <button
          type="button"
          onClick={() => setOpen((current) => !current)}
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
          onChange={(event) => commitHex(event.target.value)}
          className="h-6 w-20 rounded border border-white/10 bg-black/40 px-1 font-mono text-[9px] text-sky-200 outline-none focus:border-sky-400"
        />
        <input
          type="range"
          min={0}
          max={100}
          value={alpha}
          aria-label={`${label} opacity`}
          onChange={(event) => onChange(withAlpha(value, Number(event.target.value) / 100))}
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
                onChange={(event) => setChannel(channel.key, Number(event.target.value))}
                className="min-w-0 flex-1 accent-sky-400"
              />
              <input
                type="number"
                min={0}
                max={255}
                value={rgb[channel.key]}
                aria-label={`${label} ${channel.label} value`}
                onChange={(event) => setChannel(channel.key, Number(event.target.value))}
                className="h-6 w-12 rounded border border-white/10 bg-black/40 px-1 text-center font-mono text-[9px] text-slate-200 outline-none focus:border-sky-400"
              />
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
}
