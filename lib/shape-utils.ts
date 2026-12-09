import type { BorderStyle, BorderWidthKey, CornerRadii, CornerShapeOption } from '@/types/theme';

/** Human-readable display labels for every corner shape preset option. */
export const CORNER_SHAPE_LABELS: Record<CornerShapeOption, string> = {
  custom: 'Custom',
  sharp: 'Sharp',
  subtle: 'Subtle',
  rounded: 'Rounded',
  pill: 'Pill',
  circle: 'Circle',
  squircle: 'Squircle',
  chamfer: 'Chamfer',
  notched: 'Notched',
};

/** Named CSS length presets for component border widths. */
export const BORDER_WIDTH_VALUES: Record<BorderWidthKey, string> = {
  none: '0px',
  hairline: '1px',
  medium: '2px',
  thick: '3px',
  heavy: '4px',
};

const SHAPE_VALUE: Record<CornerShapeOption, string> = {
  custom: '',
  sharp: '0px',
  subtle: '4px',
  rounded: '12px',
  pill: '9999px',
  circle: '50%',
  squircle: '24px',
  chamfer: '0px',
  notched: '0px',
};

/** Resolved CSS radius, corner-shape, and clip-path declarations for a component. */
export interface CornerShapeDeclarations {
  /** Explicit four-corner CSS border-radius lengths. */
  radius: CornerRadii;
  /** CSS `corner-shape` declaration value (`'round'` or `'squircle'`). */
  cornerShape: string;
  /** CSS `clip-path` polygon declaration for chamfered/notched shapes, or `'none'`. */
  clipPath: string;
}

/**
 * Resolves explicit four-corner radius, `corner-shape`, and `clip-path` values for a corner shape preset.
 * @param shape Selected corner shape option.
 * @param authored Explicit four-corner radii used when `shape === 'custom'`.
 * @returns Resolved CSS geometry declarations.
 */
export function cornerShapeDeclarations(
  shape: CornerShapeOption,
  authored: CornerRadii,
): CornerShapeDeclarations {
  if (shape === 'custom') {
    return { radius: authored, cornerShape: 'round', clipPath: 'none' };
  }
  if (shape === 'chamfer') {
    return {
      radius: { tl: '0px', tr: '0px', br: '0px', bl: '0px' },
      cornerShape: 'round',
      clipPath:
        'polygon(12px 0, calc(100% - 12px) 0, 100% 12px, 100% calc(100% - 12px), calc(100% - 12px) 100%, 12px 100%, 0 calc(100% - 12px), 0 12px)',
    };
  }
  if (shape === 'notched') {
    return {
      radius: { tl: '0px', tr: '0px', br: '0px', bl: '0px' },
      cornerShape: 'round',
      clipPath:
        'polygon(0 0, calc(100% - 14px) 0, 100% 14px, 100% 100%, 14px 100%, 0 calc(100% - 14px))',
    };
  }
  const value = SHAPE_VALUE[shape];
  return {
    radius: { tl: value, tr: value, br: value, bl: value },
    cornerShape: shape === 'squircle' ? 'squircle' : 'round',
    clipPath: 'none',
  };
}

/**
 * Checks whether a string is a valid CSS border-style value supported by the workbench.
 * @param value Candidate border style string.
 * @returns `true` when `value` matches a valid `BorderStyle`.
 */
export function isBorderStyle(value: string): value is BorderStyle {
  return [
    'solid',
    'dashed',
    'dotted',
    'double',
    'groove',
    'ridge',
    'inset',
    'outset',
    'none',
  ].includes(value);
}

/**
 * Formats a human-readable border specification summary for DESIGN.md and the workbench.
 * @param width Border width CSS length.
 * @param style Candidate border style string.
 * @returns Combined border summary string (falls back to `'solid'` when unrecognized).
 */
export function borderSummary(width: string, style: string): string {
  return `${width} ${isBorderStyle(style) ? style : 'solid'}`;
}

/**
 * Builds inline thumbnail preview styles for corner shape selector buttons.
 * @param shape Corner shape option to preview.
 * @returns React style object with `borderRadius` and optional `clipPath`.
 */
export function shapeThumbnailStyle(shape: CornerShapeOption): {
  borderRadius: string;
  clipPath?: string;
} {
  const declarations = cornerShapeDeclarations(shape, {
    tl: '8px',
    tr: '8px',
    br: '8px',
    bl: '8px',
  });
  const radius = declarations.radius.tl;
  const clipPath = declarations.clipPath === 'none' ? undefined : declarations.clipPath;
  return { borderRadius: radius, clipPath };
}
