'use client';

import { renderSvgMarkup } from '@/lib/svg-to-react';
import { useWorkbench } from '@/store/workbench-context';

const SURFACE_SCOPED = new Set<string>([
  'hazard-stripe',
  'rack-screws',
  'torn-receipt',
  'tilted-stamp',
  'subway-tracks',
]);

/**
 * Renders the active preset's opt-in ornament CSS rules and stage SVG layer without `dangerouslySetInnerHTML`.
 * @returns Ornament stylesheet and `.dv-ornament` element, or `null` when disabled or `'none'`.
 */
export function PresetOrnamentLayer() {
  const { preset, state } = useWorkbench();
  const ornament = preset.ornament;

  if (!state.ornamentsEnabled || ornament.id === 'none' || !ornament.svgMarkup) {
    return null;
  }

  const svgNode = SURFACE_SCOPED.has(ornament.id) ? null : renderSvgMarkup(ornament.svgMarkup);

  return (
    <>
      <style>{ornament.cssRules}</style>
      {svgNode ? (
        <div
          className="dv-ornament pointer-events-none"
          data-ornament={ornament.id}
          data-placement={ornament.placement}
          aria-hidden="true"
        >
          {svgNode}
        </div>
      ) : null}
    </>
  );
}
