'use client';

import { useWorkbench } from '@/store/workbench-context';

/**
 * Ornaments that are applied directly to hero/card surfaces via their
 * `cssRules` instead of a stage-level SVG. Their SVG markup stays available for
 * exports but must never be painted over the preview.
 */
const SURFACE_SCOPED = new Set<string>([
  'hazard-stripe',
  'rack-screws',
  'torn-receipt',
  'tilted-stamp',
  'subway-tracks',
]);

/**
 * Renders the active preset's authored ornament, and nothing else. The layer is
 * opt-in: it only mounts when ornaments are enabled and the preset defines an
 * ornament other than "none".
 */
export function PresetOrnamentLayer() {
  const { preset, state } = useWorkbench();
  const ornament = preset.ornament;

  if (!state.ornamentsEnabled || ornament.id === 'none' || !ornament.svgMarkup) {
    return null;
  }

  return (
    <>
      <style>{ornament.cssRules}</style>
      {SURFACE_SCOPED.has(ornament.id) ? null : (
        <div
          className="dv-ornament"
          data-ornament={ornament.id}
          data-placement={ornament.placement}
          aria-hidden="true"
          dangerouslySetInnerHTML={{ __html: ornament.svgMarkup }}
        />
      )}
    </>
  );
}
