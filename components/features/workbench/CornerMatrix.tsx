'use client';

import { PanelSection } from '@/components/ui/PanelSection';
import { ResetButton } from '@/components/ui/ResetButton';
import { TinyButton } from '@/components/ui/TinyButton';
import { useCornerMatrix } from '@/hooks/useCornerMatrix';
import { COMPONENT_LABELS } from '@/lib/token-utils';
import { COMPONENT_KEYS, CORNER_KEYS, type CornerKey } from '@/types/theme';

const SHORT: Record<CornerKey, string> = { tl: 'TL', tr: 'TR', br: 'BR', bl: 'BL' };

/**
 * Linked/unlinked four-corner radius editor across all eight component token families.
 * @returns Corner Geometry workbench panel.
 */
export function CornerMatrix() {
  const {
    baseTokens,
    unlinked,
    isComponentModified,
    toggleComponentLink,
    resetComponentCorners,
    updateSingleCorner,
    updateAllCorners,
  } = useCornerMatrix();

  return (
    <PanelSection
      title="Corner Geometry"
      hint="Linked applies one value to all four corners. Unlink to tune TL, TR, BR and BL independently."
    >
      <div className="space-y-2">
        {COMPONENT_KEYS.map((component) => {
          const radius = baseTokens.geometry[component].radius;
          const isUnlinked = unlinked[component];
          const modified = isComponentModified(component);

          return (
            <div key={component} className="rounded-lg border border-white/10 bg-slate-950/40 p-2">
              <div className="mb-1.5 flex items-center justify-between gap-2">
                <span className="text-[10px] font-semibold text-slate-300">
                  {COMPONENT_LABELS[component]}
                </span>
                <div className="flex items-center gap-1">
                  <ResetButton
                    visible={modified}
                    onClick={() => resetComponentCorners(component)}
                    label={`Reset ${COMPONENT_LABELS[component]}`}
                  />
                  <TinyButton
                    active={isUnlinked}
                    onClick={() => toggleComponentLink(component)}
                    title={isUnlinked ? 'Link all four corners' : 'Unlink corners'}
                  >
                    {isUnlinked ? 'Unlinked' : 'Linked'}
                  </TinyButton>
                </div>
              </div>

              {isUnlinked ? (
                <div className="grid grid-cols-4 gap-1">
                  {CORNER_KEYS.map((corner) => (
                    <label key={corner} className="space-y-0.5">
                      <span className="block text-center font-mono text-[8px] text-slate-500">
                        {SHORT[corner]}
                      </span>
                      <input
                        type="text"
                        value={radius[corner]}
                        aria-label={`${COMPONENT_LABELS[component]} ${SHORT[corner]} radius`}
                        onChange={(event) =>
                          updateSingleCorner(component, corner, event.target.value)
                        }
                        className="h-6 w-full rounded border border-white/10 bg-black/40 px-1 text-center font-mono text-[9px] text-sky-200 outline-none focus:border-sky-400"
                      />
                    </label>
                  ))}
                </div>
              ) : (
                <input
                  type="text"
                  value={radius.tl}
                  aria-label={`${COMPONENT_LABELS[component]} radius (all corners)`}
                  onChange={(event) => updateAllCorners(component, event.target.value)}
                  className="h-6 w-full rounded border border-white/10 bg-black/40 px-2 font-mono text-[9px] text-sky-200 outline-none focus:border-sky-400"
                />
              )}
            </div>
          );
        })}
      </div>
    </PanelSection>
  );
}
