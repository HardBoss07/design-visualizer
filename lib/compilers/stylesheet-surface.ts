import type { ThemeTokens } from '@/types/theme';

export interface SurfaceMaterialRules {
  stageBgImage: string;
  surfaceMaterialRule: string;
}

/**
 * Derive the surface-material CSS declarations used by the standalone stylesheet.
 *
 * @param baseTokens Base token tree carrying optional `surfaceMaterial`.
 * @returns Stage background-image declaration and shared surface material rule.
 */
export function buildSurfaceMaterialRules(baseTokens: ThemeTokens): SurfaceMaterialRules {
  const material = baseTokens.surfaceMaterial;
  const hasStageGradient = Boolean(material?.stageGradient && material.stageGradient !== 'none');
  const hasSurfaceGradient = Boolean(
    material?.surfaceGradient && material.surfaceGradient !== 'none',
  );
  const hasBackdropBlur = Boolean(material?.backdropBlur && material.backdropBlur !== 'none');
  const stageBgImage = hasStageGradient ? '\n  background-image: var(--ds-stage-gradient);' : '';
  const surfaceMaterialDecls = [
    hasSurfaceGradient ? '  background-image: var(--ds-surface-gradient);' : '',
    hasBackdropBlur
      ? '  -webkit-backdrop-filter: var(--ds-backdrop-blur);\n  backdrop-filter: var(--ds-backdrop-blur);'
      : '',
  ]
    .filter(Boolean)
    .join('\n');
  const surfaceMaterialRule = surfaceMaterialDecls
    ? `\n.ds-surface, .ds-surface-alt, .dv-navbar, .dv-footer, .ds-modal {\n${surfaceMaterialDecls}\n}`
    : '';
  return { stageBgImage, surfaceMaterialRule };
}
