'use client';

import type { ComponentKey, CornerKey, CornerShapeOption } from '@/types/theme';
import { BORDER_STYLES, BORDER_WIDTHS, CORNER_KEYS } from '@/types/theme';
import { CORNER_SHAPE_LABELS, shapeThumbnailStyle } from '@/lib/shape-utils';
import { COMPONENT_LABELS } from '@/lib/token-utils';
import { useWorkbench } from '@/store/workbench-context';
import { ResetButton, TinyButton } from './ui';

const SHAPE_OPTIONS: CornerShapeOption[] = [
  'custom',
  'sharp',
  'subtle',
  'rounded',
  'pill',
  'circle',
  'squircle',
  'chamfer',
  'notched',
];

const SHORT: Record<CornerKey, string> = { tl: 'TL', tr: 'TR', br: 'BR', bl: 'BL' };

export function ShapeBorderStudio({ componentKey }: { componentKey: ComponentKey }) {
  const { baseTokens, setOverride, resetLeaf, hasOverride } = useWorkbench();
  const geometry = baseTokens.geometry[componentKey];
  const prefix = ['geometry', componentKey] as const;
  const modified = hasOverride(prefix);

  return (
    <div className="space-y-2 rounded-lg border border-white/10 bg-slate-950/40 p-2">
      <div className="flex items-center justify-between gap-2">
        <span className="text-[10px] font-bold tracking-[0.14em] text-slate-400 uppercase">
          Corner &amp; Border Studio
        </span>
        <ResetButton
          visible={modified}
          onClick={() => resetLeaf(prefix)}
          label={`Reset ${COMPONENT_LABELS[componentKey]}`}
        />
      </div>

      <div className="grid grid-cols-5 gap-1">
        {SHAPE_OPTIONS.map((shape) => {
          const active = geometry.cornerShape === shape;
          return (
            <button
              key={shape}
              type="button"
              title={CORNER_SHAPE_LABELS[shape]}
              aria-pressed={active}
              onClick={() => setOverride([...prefix, 'cornerShape'], shape)}
              className={`flex flex-col items-center gap-1 rounded border px-1 py-1 text-[8px] font-semibold transition ${
                active
                  ? 'border-sky-400 bg-sky-400/15 text-sky-200'
                  : 'border-white/10 bg-white/5 text-slate-400 hover:bg-white/10'
              }`}
            >
              <span
                className="block h-4 w-6 border border-current"
                style={shapeThumbnailStyle(shape)}
                aria-hidden="true"
              />
              {CORNER_SHAPE_LABELS[shape]}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-4 gap-1">
        {CORNER_KEYS.map((corner) => (
          <label key={corner} className="space-y-0.5">
            <span className="block text-center font-mono text-[8px] text-slate-500">
              {SHORT[corner]}
            </span>
            <input
              type="text"
              value={geometry.radius[corner]}
              aria-label={`${COMPONENT_LABELS[componentKey]} ${SHORT[corner]} radius`}
              onChange={(event) => {
                setOverride([...prefix, 'cornerShape'], 'custom');
                setOverride([...prefix, 'radius', corner], event.target.value);
              }}
              className="h-6 w-full rounded border border-white/10 bg-black/40 px-1 text-center font-mono text-[9px] text-sky-200 outline-none focus:border-sky-400"
            />
          </label>
        ))}
      </div>
      <p className="font-mono text-[8px] leading-relaxed text-slate-500">
        Editing a radius keeps the shape preset until you pick Custom.
      </p>

      <div>
        <span className="mb-1 block text-[9px] font-bold tracking-[0.12em] text-slate-500 uppercase">
          Border style
        </span>
        <div className="flex flex-wrap gap-1">
          {BORDER_STYLES.map((style) => (
            <TinyButton
              key={style}
              active={geometry.borderStyle === style}
              onClick={() => setOverride([...prefix, 'borderStyle'], style)}
            >
              {style}
            </TinyButton>
          ))}
        </div>
      </div>

      <div>
        <span className="mb-1 block text-[9px] font-bold tracking-[0.12em] text-slate-500 uppercase">
          Border width
        </span>
        <div className="flex flex-wrap items-center gap-1">
          {BORDER_WIDTHS.map((width) => (
            <TinyButton
              key={width.key}
              active={geometry.borderWidth === width.value}
              onClick={() => setOverride([...prefix, 'borderWidth'], width.value)}
            >
              {width.label}
            </TinyButton>
          ))}
          <input
            type="text"
            value={geometry.borderWidth}
            aria-label="Custom border width"
            onChange={(event) => setOverride([...prefix, 'borderWidth'], event.target.value)}
            className="h-6 w-14 rounded border border-white/10 bg-black/40 px-1 text-center font-mono text-[9px] text-sky-200 outline-none focus:border-sky-400"
          />
        </div>
      </div>
    </div>
  );
}
