import type { BorderStyle, BorderWidthKey, CornerRadii, CornerShapeOption } from '@/types/theme';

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

export interface CornerShapeDeclarations {
  radius: CornerRadii;
  cornerShape: string;
  clipPath: string;
}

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

/** Human readable border summary used by DESIGN.md and the workbench. */
export function borderSummary(width: string, style: string): string {
  return `${width} ${isBorderStyle(style) ? style : 'solid'}`;
}

/** Return a human-readable preview thumbnail style for shape selectors. */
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
