'use client';

import { ColorField } from '@/components/shared/ColorField';
import type { InspectorColorRow } from '@/hooks/useElementInspector';
import type { PreviewState } from '@/types/theme';

/**
 * Props for `InspectorStateFields`, rendering color, shadow, and hover transform fields.
 */
export interface InspectorStateFieldsProps {
  /** Active preview state tab (`'default'`, `'hover'`, `'active'`, `'on'`, `'off'`). */
  activeState: PreviewState;
  /** Token path prefix for the active component state. */
  statePrefix: readonly string[];
  /** Editable color rows for the active state. */
  rows: readonly InspectorColorRow[];
  /** Reads a string leaf value from pre-adjustment tokens. */
  readTokenString: (path: readonly string[]) => string;
  /** Returns whether a token leaf path has an active override. */
  isLeafModified: (path: readonly string[]) => boolean;
  /** Sets a token leaf override. */
  updateLeaf: (path: readonly string[], value: string) => void;
  /** Resets a token leaf override. */
  resetTokenLeaf: (path: readonly string[]) => void;
}

/**
 * Editable color, box-shadow, and hover transform fields for a component state inside the inspector.
 * @param props Active state, token path helpers, and editable row descriptors.
 * @returns Stack of state field controls.
 */
export function InspectorStateFields({
  activeState,
  statePrefix,
  rows,
  readTokenString,
  isLeafModified,
  updateLeaf,
  resetTokenLeaf,
}: InspectorStateFieldsProps) {
  return (
    <div className="space-y-1.5">
      {rows.map((row) => {
        const path = [...statePrefix, row.field];
        return (
          <ColorField
            key={row.field}
            label={row.label}
            value={readTokenString(path)}
            onChange={(value) => updateLeaf(path, value)}
            onReset={() => resetTokenLeaf(path)}
            modified={isLeafModified(path)}
          />
        );
      })}

      {(activeState === 'hover' || activeState === 'active') && (
        <label className="block">
          <span className="mb-0.5 block font-mono text-[8px] tracking-wide text-slate-500 uppercase">
            Box shadow
          </span>
          <input
            type="text"
            value={readTokenString([...statePrefix, 'shadow'])}
            onChange={(event) => updateLeaf([...statePrefix, 'shadow'], event.target.value)}
            className="h-6 w-full rounded border border-white/10 bg-black/40 px-1 font-mono text-[9px] text-sky-200 outline-none focus:border-sky-400"
          />
        </label>
      )}

      {activeState === 'hover' ? (
        <label className="block">
          <span className="mb-0.5 block font-mono text-[8px] tracking-wide text-slate-500 uppercase">
            Hover offset / scale
          </span>
          <input
            type="text"
            value={readTokenString([...statePrefix, 'scaleOrOffset'])}
            onChange={(event) => updateLeaf([...statePrefix, 'scaleOrOffset'], event.target.value)}
            className="h-6 w-full rounded border border-white/10 bg-black/40 px-1 font-mono text-[9px] text-sky-200 outline-none focus:border-sky-400"
          />
        </label>
      ) : null}
    </div>
  );
}
