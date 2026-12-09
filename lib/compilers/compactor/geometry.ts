import { cornerShapeDeclarations } from '@/lib/shape-utils';
import type { ComponentGeometry, CornerRadii } from '@/types/theme';
import type { CompactedGeometry, CompactedGeometryKey } from './types';

/** Collapse `6px 6px 6px 6px` to `6px`; keep asymmetric corners verbatim. */
export function normalizeRadius(radius: CornerRadii): string {
  const values = [radius.tl, radius.tr, radius.br, radius.bl];
  return values.every((value) => value === values[0]) ? values[0] : values.join(' ');
}

/** Stable modal value: most frequent, ties resolved by first appearance. */
export function modalValue(values: readonly string[]): string {
  const counts = new Map<string, number>();
  let best = values[0] ?? '';
  let bestCount = 0;
  for (const value of values) {
    const next = (counts.get(value) ?? 0) + 1;
    counts.set(value, next);
    if (next > bestCount) {
      best = value;
      bestCount = next;
    }
  }
  return best;
}

/** Resolve the authored geometry into the exact values a compiler must emit. */
export function resolveGeometry(geometry: ComponentGeometry): CompactedGeometry {
  const shape = cornerShapeDeclarations(geometry.cornerShape, geometry.radius);
  const { border } = geometry.states.defaultState;
  return {
    radius: normalizeRadius(shape.radius),
    border: `${geometry.borderWidth} ${geometry.borderStyle} ${border}`,
    borderWidth: geometry.borderWidth,
    borderStyle: geometry.borderStyle,
    borderColor: border,
    shadow: geometry.shadow,
    cornerShape: shape.cornerShape,
    clipPath: shape.clipPath,
    focusWidth: geometry.states.focusRing.width,
    focusOffset: geometry.states.focusRing.offset,
  };
}

/**
 * Compute the shared modal base geometry across all component groups.
 *
 * @param geometries Resolved geometry list for every component.
 * @returns Modal baseline geometry used for `--ds-comp-*` tokens.
 */
export function buildComponentBase(geometries: readonly CompactedGeometry[]): CompactedGeometry {
  const pick = (key: keyof CompactedGeometry): string => modalValue(geometries.map((g) => g[key]));
  const borderWidth = pick('borderWidth');
  const borderStyle = pick('borderStyle');
  const borderColor = pick('borderColor');
  return {
    radius: pick('radius'),
    border: `${borderWidth} ${borderStyle} ${borderColor}`,
    borderWidth,
    borderStyle,
    borderColor,
    shadow: pick('shadow'),
    cornerShape: pick('cornerShape'),
    clipPath: pick('clipPath'),
    focusWidth: pick('focusWidth'),
    focusOffset: pick('focusOffset'),
  };
}

/** Properties whose tabular description is shared when identical. */
export function geometryTuple(geometry: CompactedGeometry): string {
  return [
    geometry.cornerShape,
    geometry.radius,
    `${geometry.borderWidth} ${geometry.borderStyle}`,
    geometry.shadow,
  ].join('|');
}

/**
 * True when a geometry value is already the browser default and therefore does
 * not need an emitted declaration. `corner-shape: round`, `clip-path: none`
 * and `box-shadow: none` are all initial values.
 */
export function isNoopGeometryValue(key: CompactedGeometryKey, value: string): boolean {
  const normalized = value.trim().toLowerCase();
  if (!normalized) return true;
  if (key === 'cornerShape') return normalized === 'round';
  if (key === 'clipPath') return normalized === 'none';
  if (key === 'shadow') return normalized === 'none';
  return false;
}
