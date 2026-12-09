'use client';

import type { Cc0Sample } from '@/lib/samples';

/**
 * Props for the `SampleThumbnailGrid` molecule.
 */
export interface SampleThumbnailGridProps {
  /** Built-in CC0 sample artwork descriptors. */
  samples: readonly Cc0Sample[];
  /** Currently active sample image URL or uploaded data URL. */
  activeSampleUrl: string;
  /** Callback invoked when a sample thumbnail is clicked. */
  onSelectSample: (url: string) => void;
}

/**
 * 2-column selector grid rendering CC0 sample thumbnails with active theme image filtering.
 * @param props Sample catalog entries, active URL, and selection handler.
 * @returns Thumbnail grid container.
 */
export function SampleThumbnailGrid({
  samples,
  activeSampleUrl,
  onSelectSample,
}: SampleThumbnailGridProps) {
  return (
    <div className="grid grid-cols-2 gap-2">
      {samples.map((item) => {
        const selected = activeSampleUrl === item.url;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onSelectSample(item.url)}
            className={`ds-surface-alt overflow-hidden p-1 text-left text-[10px] transition ${
              selected ? 'ring-2' : 'opacity-85'
            }`}
            style={
              selected
                ? { outline: '2px solid var(--ds-accent-primary)', outlineOffset: '1px' }
                : undefined
            }
            aria-pressed={selected}
          >
            {/* biome-ignore lint/performance/noImgElement: unoptimized CC0 thumbnails avoid next/image window.location.href crashes in opaque iframes */}
            <img
              src={item.url}
              alt={item.label}
              width={160}
              height={56}
              className="h-14 w-full object-cover"
              style={{ filter: 'var(--ds-image-filter)' }}
            />
            <span className="ds-mono mt-1 block truncate px-0.5">{item.label}</span>
          </button>
        );
      })}
    </div>
  );
}
