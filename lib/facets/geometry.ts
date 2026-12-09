import type { ThemePreset } from '@/types/theme';
import type { CornerGeometry, SurfaceFinish } from './types';

function parseRadius(value: string): number | null {
  const match = value.trim().match(/^(-?\d*\.?\d+)(px|rem|em|%)?$/);
  if (!match) return null;
  const amount = Number(match[1]);
  if (!Number.isFinite(amount)) return null;
  if (match[2] === '%') return amount >= 50 ? 999 : amount;
  return amount;
}

/** Classify card corner geometry into sharp, rounded, pill, or cut silhouettes. */
export function classifyCorners(
  radius: { tl: string; tr: string; br: string; bl: string },
  cornerShape: string,
): CornerGeometry {
  if (cornerShape === 'chamfer' || cornerShape === 'notched') return 'cut';
  if (cornerShape === 'pill' || cornerShape === 'circle') return 'pill';
  const values = [radius.tl, radius.tr, radius.br, radius.bl];
  const numbers = values.map(parseRadius).filter((value): value is number => value !== null);
  if (numbers.length > 0 && numbers.every((value) => value === 0)) return 'sharp';
  if (numbers.some((value) => value >= 999) || values.some((value) => value.includes('50%'))) {
    return 'pill';
  }
  return 'rounded';
}

function isNoneValue(value: string | undefined): boolean {
  if (!value) return true;
  const normalized = value.trim().toLowerCase();
  return normalized === '' || normalized === 'none' || normalized === '0' || normalized === '0px';
}

/** Classify surface depth into flat, elevated, textured, or glass/gradient. */
export function classifySurface(tokens: ThemePreset['tokens']): SurfaceFinish {
  const material = tokens.surfaceMaterial;
  if (
    material &&
    (!isNoneValue(material.backdropBlur) ||
      !isNoneValue(material.stageGradient) ||
      !isNoneValue(material.surfaceGradient))
  ) {
    return 'glass-gradient';
  }
  if (tokens.texture.kind !== 'none' && tokens.texture.opacity > 0) return 'textured';
  if (!isNoneValue(tokens.geometry.card.shadow)) return 'elevated-shadow';
  return 'flat-clean';
}
