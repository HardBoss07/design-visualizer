'use client';

import { SampleThumbnailGrid } from '@/components/shared/SampleThumbnailGrid';
import { useInspectable } from '@/hooks/useInspectable';
import { useMediaUpload } from '@/hooks/useMediaUpload';
import { CC0_SAMPLES, sampleByUrl } from '@/lib/samples';
import { shaderStyle } from '@/lib/shaders';
import type { ImageTreatment } from '@/types/theme';

/**
 * Props for the `CreativeCommonsLab` image treatment studio organism.
 */
export interface CreativeCommonsLabProps {
  /** Currently displayed sample URL or uploaded browser data URL. */
  activeSampleUrl: string;
  /** Callback invoked when selecting a sample or uploading an image. */
  onSelectSample: (url: string) => void;
  /** Active preset image filter, blend mode, and pattern overlay configuration. */
  treatment: ImageTreatment;
}

/**
 * Interactive CC0 image studio applying live CSS filters, blend modes, and SVG/CSS pattern overlays.
 * @param props Active sample URL, sample selection handler, and image treatment tokens.
 * @returns Media lab preview section.
 */
export function CreativeCommonsLab({
  activeSampleUrl,
  onSelectSample,
  treatment,
}: CreativeCommonsLabProps) {
  const {
    inputRef,
    dragging,
    uploadName,
    openFilePicker,
    handleDragOver,
    handleDragLeave,
    handleDrop,
    handleFileChange,
  } = useMediaUpload(onSelectSample);

  const card = useInspectable('cardSurface', 'Media Lab Surface');
  const media = useInspectable('mediaFrame', 'Media Frame');
  const button = useInspectable('buttonPrimary', 'Upload Button');
  const badge = useInspectable('badge', 'Treatment Badge');

  const sample = sampleByUrl(activeSampleUrl);
  const overlay = treatment.overlays === false ? undefined : treatment.overlay;
  const noteLabel = dragging ? 'DROP TO REPLACE' : (sample?.credit ?? `UPLOAD // ${uploadName}`);

  return (
    <section className="ds-surface ds-panel" aria-label="Creative Commons media lab" {...card}>
      <div className="flex flex-col justify-between gap-3 border-b border-current/20 pb-4 sm:flex-row sm:items-end">
        <div>
          <span className="ds-eyebrow">06 / Creative Commons Lab</span>
          <h2 className="ds-headline ds-heading mt-1">Image Treatment Studio</h2>
          <p className="mt-1 text-xs opacity-80">
            CC0 imagery with live {treatment.overlay} overlay, {treatment.mixBlendMode} blend and
            filter.
          </p>
        </div>
        <div className="ds-badge px-2.5 py-1 text-[10px]" {...badge}>
          {treatment.cssFilter}
        </div>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-[1.6fr_1fr]">
        <section
          className="ds-media-frame"
          aria-label="Reference image preview frame"
          {...media}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
        >
          {/* biome-ignore lint/performance/noImgElement: unoptimized CC0/blob URLs avoid next/image window.location.href crashes in opaque iframes */}
          <img
            key={activeSampleUrl}
            src={activeSampleUrl}
            alt={sample?.label ?? (uploadName || 'Uploaded reference')}
            width={800}
            height={600}
            className="ds-media-img"
          />
          {overlay ? (
            <div
              className="ds-media-overlay"
              style={shaderStyle(overlay, 'var(--ds-text-primary)', treatment.overlayOpacity)}
              aria-hidden="true"
            />
          ) : null}
          <div className="ds-media-note">{noteLabel}</div>
        </section>

        <div className="space-y-3">
          <button
            type="button"
            className="ds-btn-primary w-full"
            onClick={openFilePicker}
            {...button}
          >
            Upload reference image
          </button>
          <input
            ref={inputRef}
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
            aria-label="Upload reference image"
          />
          <p className="ds-mono text-[10px] leading-relaxed opacity-70">
            Files stay in your browser. Nothing is uploaded to a server. Drop a PNG, JPG, WEBP or
            SVG anywhere on the frame.
          </p>

          <SampleThumbnailGrid
            samples={CC0_SAMPLES}
            activeSampleUrl={activeSampleUrl}
            onSelectSample={onSelectSample}
          />
        </div>
      </div>
    </section>
  );
}
