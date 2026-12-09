'use client';

import type { OrnamentPlacement } from '@/types/theme';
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
]);

/**
 * Physical fasteners and registration marks may repeat on all four corners.
 * Every other `card-corners` ornament stays a single bottom-right stamp.
 */
const QUAD_CORNER = new Set<string>([
  'rack-screws',
  'form-tie',
  'siemens-hmi-bezel',
  'riso-reg-marks',
  'kintsugi-vein',
]);

interface PresetOrnamentLayerProps {
  /** Mount only this placement. Omit to render every stage-level placement. */
  placement?: OrnamentPlacement;
}

/**
 * Renders the active preset's authored ornament, and nothing else. The layer is
 * opt-in: it only mounts when ornaments are enabled and the preset defines an
 * ornament other than "none".
 */
export function PresetOrnamentLayer({ placement }: PresetOrnamentLayerProps = {}) {
  const { preset, state } = useWorkbench();
  const ornament = preset.ornament;

  if (!state.ornamentsEnabled || ornament.id === 'none' || !ornament.svgMarkup) {
    return null;
  }

  // Hero badges mount inside the hero, clear of the floating navbar.
  if (placement ? ornament.placement !== placement : ornament.placement === 'hero-badge') {
    return null;
  }

  const quadCorner = ornament.placement === 'card-corners' && QUAD_CORNER.has(ornament.id);

  return (
    <>
      <style>{ornament.cssRules}</style>
      {SURFACE_SCOPED.has(ornament.id) ? null : (
        <div
          className="dv-ornament"
          data-ornament={ornament.id}
          data-placement={ornament.placement}
          data-quad={quadCorner ? 'true' : undefined}
          aria-hidden="true"
          dangerouslySetInnerHTML={{ __html: ornament.svgMarkup }}
        />
      )}
    </>
  );
}
