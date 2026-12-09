import type { CSSProperties } from 'react';
import type { ShaderKind } from '@/types/theme';

/** CSS background properties produced for a named procedural shader. */
export interface ShaderLayers {
  backgroundImage?: string;
  backgroundSize?: string;
  backgroundPosition?: string;
  backgroundColor?: string;
}

const scaleOrFallback = (scale: string | undefined, fallback: string): string => scale ?? fallback;

/**
 * Build CSS background layer properties for a named procedural shader.
 * Shared by the live preview and both CSS export compilers.
 *
 * @param kind Named shader pattern.
 * @param color Pattern ink color.
 * @param scale Optional tile dimension override (e.g. `"12px"`).
 * @returns CSS background declarations for the requested shader.
 */
export function shaderLayers(kind: ShaderKind, color: string, scale?: string): ShaderLayers {
  switch (kind) {
    case 'dots':
      return {
        backgroundImage: `radial-gradient(${color} 1px, transparent 0)`,
        backgroundSize: `${scaleOrFallback(scale, '12px')} ${scaleOrFallback(scale, '12px')}`,
      };
    case 'grid':
      return {
        backgroundImage: `linear-gradient(to right, ${color} 1px, transparent 1px), linear-gradient(to bottom, ${color} 1px, transparent 1px)`,
        backgroundSize: `${scaleOrFallback(scale, '48px')} ${scaleOrFallback(scale, '48px')}`,
      };
    case 'scanlines':
      return {
        backgroundImage: `repeating-linear-gradient(0deg, ${color} 0px, ${color} 1px, transparent 1px, transparent 4px)`,
      };
    case 'halftone':
      return {
        backgroundImage: `radial-gradient(${color} 1px, transparent 1px), radial-gradient(${color} 1px, transparent 1px)`,
        backgroundSize: `${scaleOrFallback(scale, '8px')} ${scaleOrFallback(scale, '8px')}`,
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
        backgroundSize: `${scaleOrFallback(scale, '10px')} ${scaleOrFallback(scale, '14px')}`,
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
        backgroundSize: `${scaleOrFallback(scale, '8px')} ${scaleOrFallback(scale, '8px')}`,
        backgroundPosition: '0 0, 0 4px, 4px -4px, -4px 0',
      };
    case 'weave':
      return {
        backgroundImage: `linear-gradient(to right, ${color} 1px, transparent 1px), linear-gradient(to bottom, ${color} 1px, transparent 1px)`,
        backgroundSize: '6px 6px',
      };
    case 'grain':
      return {
        backgroundImage: `radial-gradient(${color} 0.5px, transparent 0.5px), radial-gradient(${color} 0.7px, transparent 0.7px), radial-gradient(${color} 0.4px, transparent 0.4px)`,
        backgroundSize: '3px 3px, 5px 5px, 7px 7px',
        backgroundPosition: '0 0, 2px 3px, 4px 1px',
      };
    case 'starfield':
      return {
        backgroundImage: `radial-gradient(${color} 1px, transparent 1px), radial-gradient(${color} 0.7px, transparent 0.7px), radial-gradient(${color} 1.4px, transparent 1.4px)`,
        backgroundSize: `${scaleOrFallback(scale, '48px')} ${scaleOrFallback(scale, '48px')}, 71px 71px, 113px 113px`,
        backgroundPosition: '0 0, 18px 27px, 44px 9px',
      };
    default:
      return {};
  }
}

/**
 * Build a React inline style object for a preview stage texture overlay.
 *
 * @param kind Named shader pattern.
 * @param color Pattern ink color.
 * @param opacity Layer opacity (`0..1`).
 * @param scale Optional tile dimension override.
 * @returns React CSSProperties object with `pointerEvents: 'none'`.
 */
export function shaderStyle(
  kind: ShaderKind,
  color: string,
  opacity: number,
  scale?: string,
): CSSProperties {
  const layers = shaderLayers(kind, color, scale);
  return { ...layers, opacity, pointerEvents: 'none' };
}

/**
 * Format CSS background declarations for `style.css` and `theme.css` exports.
 *
 * @param kind Named shader pattern.
 * @param color Pattern ink color.
 * @param scale Optional tile dimension override.
 * @returns Indented CSS declaration lines separated by newlines.
 */
export function shaderDeclarations(kind: ShaderKind, color: string, scale?: string): string {
  const layers = shaderLayers(kind, color, scale);
  const lines: string[] = [];
  if (layers.backgroundColor) lines.push(`  background-color: ${layers.backgroundColor};`);
  if (layers.backgroundImage) lines.push(`  background-image: ${layers.backgroundImage};`);
  if (layers.backgroundSize) lines.push(`  background-size: ${layers.backgroundSize};`);
  if (layers.backgroundPosition) lines.push(`  background-position: ${layers.backgroundPosition};`);
  return lines.join('\n');
}
