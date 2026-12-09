'use client';

import { ResetButton } from '@/components/ui/ResetButton';
import { TinyButton } from '@/components/ui/TinyButton';
import { useShapeBorderStudio } from '@/hooks/useShapeBorderStudio';
import { CORNER_SHAPE_LABELS, shapeThumbnailStyle } from '@/lib/shape-utils';
import { COMPONENT_LABELS } from '@/lib/token-utils';
import {
  BORDER_STYLES,
  BORDER_WIDTHS,
  CORNER_KEYS,
  type ComponentKey,
  type CornerKey,
  type CornerShapeOption,
} from '@/types/theme';

const SHAPE_OPTIONS: readonly CornerShapeOption[] = [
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

/**
 * Props for the `ShapeBorderStudio` geometry editor organism.
 */
export interface ShapeBorderStudioProps {
  /** Component family whose shape, corner radii, and border tokens are edited. */
  componentKey: ComponentKey;
}

/**
 * Per-component corner shape preset grid, four-corner radius inputs, and border controls.
 * @param props Target component key.
 * @returns Corner and border studio panel.
 */
export function ShapeBorderStudio({ componentKey }: ShapeBorderStudioProps) {
  const {
    geometry,
    modified,
    selectShape,
    updateCornerRadius,
    selectBorderStyle,
    updateBorderWidth,
    updateShadow,
    resetGeometry,
  } = useShapeBorderStudio(componentKey);

  return (
    <div className="space-y-2 rounded-lg border border-white/10 bg-slate-950/40 p-2">
      <div className="flex items-center justify-between gap-2">
        <span className="text-[10px] font-bold tracking-[0.14em] text-slate-400 uppercase">
          Corner &amp; Border Studio
        </span>
        <ResetButton
          visible={modified}
          onClick={resetGeometry}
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
              onClick={() => selectShape(shape)}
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
              onChange={(event) => updateCornerRadius(corner, event.target.value)}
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
              onClick={() => selectBorderStyle(style)}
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
              onClick={() => updateBorderWidth(width.value)}
            >
              {width.label}
            </TinyButton>
          ))}
          <input
            type="text"
            value={geometry.borderWidth}
            aria-label="Custom border width"
            onChange={(event) => updateBorderWidth(event.target.value)}
            className="h-6 w-14 rounded border border-white/10 bg-black/40 px-1 text-center font-mono text-[9px] text-sky-200 outline-none focus:border-sky-400"
          />
        </div>
      </div>

      <label className="block">
        <span className="mb-1 block text-[9px] font-bold tracking-[0.12em] text-slate-500 uppercase">
          Box shadow
        </span>
        <input
          type="text"
          value={geometry.shadow}
          aria-label={`${COMPONENT_LABELS[componentKey]} box shadow`}
          onChange={(event) => updateShadow(event.target.value)}
          className="h-6 w-full rounded border border-white/10 bg-black/40 px-1 font-mono text-[9px] text-sky-200 outline-none focus:border-sky-400"
        />
      </label>
    </div>
  );
}
