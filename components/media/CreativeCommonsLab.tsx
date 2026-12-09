'use client';

import { useRef, useState } from 'react';
import type { DragEvent, ChangeEvent } from 'react';
import { CC0_SAMPLES, sampleByUrl } from '@/lib/samples';
import { shaderStyle } from '@/lib/shaders';
import type { ImageTreatment } from '@/types/theme';
import { useInspectable } from '@/components/preview/use-inspectable';

interface CreativeCommonsLabProps {
  activeSampleUrl: string;
  onSelectSample: (url: string) => void;
  treatment: ImageTreatment;
}

export function CreativeCommonsLab({
  activeSampleUrl,
  onSelectSample,
  treatment,
}: CreativeCommonsLabProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const [uploadName, setUploadName] = useState('');
  const card = useInspectable('cardSurface', 'Media Lab Surface');
  const media = useInspectable('mediaFrame', 'Media Frame');
  const button = useInspectable('buttonPrimary', 'Upload Button');
  const badge = useInspectable('badge', 'Treatment Badge');

  const readFile = (file: File) => {
    if (!file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setUploadName(file.name);
        onSelectSample(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setDragging(false);
    const file = event.dataTransfer.files[0];
    if (file) readFile(file);
  };

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) readFile(file);
  };

  const sample = sampleByUrl(activeSampleUrl);
  const overlay = treatment.overlays === false ? undefined : treatment.overlay;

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
        <div
          className="ds-media-frame"
          {...media}
          onDragOver={(event) => {
            event.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={handleDrop}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            key={activeSampleUrl}
            src={activeSampleUrl}
            alt={sample?.label ?? (uploadName || 'Uploaded reference')}
            className="ds-media-img"
          />
          {overlay ? (
            <div
              className="ds-media-overlay"
              style={shaderStyle(overlay, 'var(--ds-text-primary)', treatment.overlayOpacity)}
              aria-hidden="true"
            />
          ) : null}
          <div className="ds-media-note">
            {dragging ? 'DROP TO REPLACE' : (sample?.credit ?? `UPLOAD // ${uploadName}`)}
          </div>
        </div>

        <div className="space-y-3">
          <button
            type="button"
            className="ds-btn-primary w-full"
            onClick={() => inputRef.current?.click()}
            {...button}
          >
            Upload reference image
          </button>
          <input
            ref={inputRef}
            type="file"
            accept="image/*"
            onChange={handleChange}
            className="hidden"
            aria-label="Upload reference image"
          />
          <p className="ds-mono text-[10px] leading-relaxed opacity-70">
            Files stay in your browser. Nothing is uploaded to a server. Drop a PNG, JPG, WEBP or
            SVG anywhere on the frame.
          </p>

          <div className="grid grid-cols-2 gap-2">
            {CC0_SAMPLES.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectSample(item.url)}
                className={`ds-surface-alt overflow-hidden p-1 text-left text-[10px] transition ${
                  activeSampleUrl === item.url ? 'ring-2' : 'opacity-85'
                }`}
                style={
                  activeSampleUrl === item.url
                    ? { outline: '2px solid var(--ds-accent-primary)', outlineOffset: '1px' }
                    : undefined
                }
                aria-pressed={activeSampleUrl === item.url}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.url}
                  alt={item.label}
                  className="h-14 w-full object-cover"
                  style={{ filter: 'var(--ds-image-filter)' }}
                />
                <span className="ds-mono mt-1 block truncate px-0.5">{item.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
