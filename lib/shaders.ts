import type { CSSProperties } from 'react';
import type { ShaderKind } from '@/types/theme';

export interface ShaderLayers {
  backgroundImage?: string;
  backgroundSize?: string;
  backgroundPosition?: string;
  backgroundColor?: string;
}

const s = (scale: string | undefined, fallback: string): string => scale ?? fallback;

/**
 * The single source of truth for every named shader. Used by the live preview
 * (React style object) and by both CSS compilers (declaration string).
 */
export function shaderLayers(kind: ShaderKind, color: string, scale?: string): ShaderLayers {
  switch (kind) {
    case 'dots':
      return {
        backgroundImage: `radial-gradient(${color} 1px, transparent 0)`,
        backgroundSize: `${s(scale, '12px')} ${s(scale, '12px')}`,
      };
    case 'grid':
      return {
        backgroundImage: `linear-gradient(to right, ${color} 1px, transparent 1px), linear-gradient(to bottom, ${color} 1px, transparent 1px)`,
        backgroundSize: `${s(scale, '48px')} ${s(scale, '48px')}`,
      };
    case 'scanlines':
      return {
        backgroundImage: `repeating-linear-gradient(0deg, ${color} 0px, ${color} 1px, transparent 1px, transparent 4px)`,
      };
    case 'halftone':
      return {
        backgroundImage: `radial-gradient(${color} 1px, transparent 1px), radial-gradient(${color} 1px, transparent 1px)`,
        backgroundSize: `${s(scale, '8px')} ${s(scale, '8px')}`,
        backgroundPosition: '0 0, 4px 4px',
      };
    case 'diagonal':
      return {
        backgroundImage: `repeating-linear-gradient(45deg, ${color} 0 1px, transparent 1px 8px)`,
      };
    case 'radial':
      return {
        backgroundImage: `radial-gradient(circle at 60% 35%, ${color}, transparent 70%)`,
      };
    case 'paper':
      return {
        backgroundImage: `radial-gradient(${color} 0.6px, transparent 0.6px), radial-gradient(${color} 0.9px, transparent 0.9px)`,
        backgroundSize: '3px 3px, 7px 7px',
        backgroundPosition: '0 0, 4px 5px',
      };
    case 'stripes':
      return {
        backgroundImage: `repeating-linear-gradient(90deg, ${color} 0 1px, transparent 1px 7px)`,
      };
    case 'rings':
      return {
        backgroundImage: `repeating-radial-gradient(circle at 50% 45%, transparent 0 28px, ${color} 29px, transparent 30px)`,
      };
    case 'crosshatch':
      return {
        backgroundImage: `repeating-linear-gradient(45deg, ${color} 0 1px, transparent 1px 8px), repeating-linear-gradient(-45deg, ${color} 0 1px, transparent 1px 8px)`,
      };
    case 'stipple':
      return {
        backgroundImage: `radial-gradient(${color} 1.5px, transparent 1.5px)`,
        backgroundSize: `${s(scale, '10px')} ${s(scale, '14px')}`,
      };
    case 'hazard':
      return {
        backgroundImage: `repeating-linear-gradient(-45deg, ${color} 0 8px, transparent 8px 16px)`,
      };
    case 'conic':
      return {
        backgroundImage: `repeating-conic-gradient(from -15deg at 30% 30%, ${color} 0deg 12deg, transparent 12deg 24deg)`,
      };
    case 'checker':
      return {
        backgroundImage: `linear-gradient(45deg, ${color} 25%, transparent 25%), linear-gradient(-45deg, ${color} 25%, transparent 25%), linear-gradient(45deg, transparent 75%, ${color} 75%), linear-gradient(-45deg, transparent 75%, ${color} 75%)`,
        backgroundSize: `${s(scale, '8px')} ${s(scale, '8px')}`,
        backgroundPosition: '0 0, 0 4px, 4px -4px, -4px 0',
      };
    case 'weave':
      return {
        backgroundImage: `linear-gradient(to right, ${color} 1px, transparent 1px), linear-gradient(to bottom, ${color} 1px, transparent 1px)`,
        backgroundSize: '6px 6px',
      };
    case 'none':
    default:
      return {};
  }
}

export function shaderStyle(
  kind: ShaderKind,
  color: string,
  opacity: number,
  scale?: string,
): CSSProperties {
  const layers = shaderLayers(kind, color, scale);
  return { ...layers, opacity, pointerEvents: 'none' };
}

/** Emit shader declarations for style.css / theme.css. */
export function shaderDeclarations(kind: ShaderKind, color: string, scale?: string): string {
  const layers = shaderLayers(kind, color, scale);
  const lines: string[] = [];
  if (layers.backgroundColor) lines.push(`  background-color: ${layers.backgroundColor};`);
  if (layers.backgroundImage) lines.push(`  background-image: ${layers.backgroundImage};`);
  if (layers.backgroundSize) lines.push(`  background-size: ${layers.backgroundSize};`);
  if (layers.backgroundPosition) lines.push(`  background-position: ${layers.backgroundPosition};`);
  return lines.join('\n');
}
