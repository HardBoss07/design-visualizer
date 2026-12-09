'use client';

import { renderSvgMarkup } from '@/lib/svg-to-react';
import { useWorkbench } from '@/store/workbench-context';
import type { OrnamentPlacement } from '@/types/theme';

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
 * Renders the active preset's opt-in ornament CSS rules and stage SVG layer without `dangerouslySetInnerHTML`.
 * @returns Ornament stylesheet and `.dv-ornament` element, or `null` when disabled or `'none'`.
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

  const svgNode = SURFACE_SCOPED.has(ornament.id) ? null : renderSvgMarkup(ornament.svgMarkup);
  const quadCorner = ornament.placement === 'card-corners' && QUAD_CORNER.has(ornament.id);

  return (
    <>
      <style>{ornament.cssRules}</style>
      {svgNode ? (
        <div
          className="dv-ornament pointer-events-none"
          data-ornament={ornament.id}
          data-placement={ornament.placement}
          data-quad={quadCorner ? 'true' : undefined}
          aria-hidden="true"
        >
          {svgNode}
        </div>
      ) : null}
    </>
  );
}
