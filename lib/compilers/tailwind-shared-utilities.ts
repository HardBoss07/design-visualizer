import type { ThemeTokens } from '@/types/theme';

/**
 * Emit Tailwind CSS v4 `@utility` blocks for shapes, borders, layout grids,
 * texture overlays, and responsive typography scales.
 *
 * @param tokens Base theme tokens.
 * @param shader CSS declaration lines for the stage background texture.
 * @returns Concatenated shared utility definitions.
 */
export function buildSharedTailwindUtilities(tokens: ThemeTokens, shader: string): string {
  const { typography, responsive, surfaceMaterial } = tokens;
  const stageUtil =
    surfaceMaterial?.stageGradient && surfaceMaterial.stageGradient !== 'none'
      ? `@utility ds-stage {\n  background-image: var(--ds-stage-gradient);\n}\n`
      : '';
  return `${stageUtil}@utility ds-touch-target {
  min-height: var(--spacing-touch);
  min-width: var(--spacing-touch);
}
@utility ds-shape-squircle {
  border-radius: 24px;
  corner-shape: squircle;
}
@utility ds-shape-chamfer {
  clip-path: var(--clip-chamfer, polygon(12px 0, calc(100% - 12px) 0, 100% 12px, 100% calc(100% - 12px), calc(100% - 12px) 100%, 12px 100%, 0 calc(100% - 12px), 0 12px));
}
@utility ds-shape-notched {
  clip-path: var(--clip-notched, polygon(0 0, calc(100% - 14px) 0, 100% 14px, 100% 100%, 14px 100%, 0 calc(100% - 14px)));
}
@utility ds-border-hairline { border-width: 1px; }
@utility ds-border-medium { border-width: 2px; }
@utility ds-border-thick { border-width: 3px; }
@utility ds-border-heavy { border-width: 4px; }
@utility ds-border-dashed { border-style: dashed; }
@utility ds-border-dotted { border-style: dotted; }
@utility ds-border-double { border-style: double; }
@utility ds-border-groove { border-style: groove; }
@utility ds-border-ridge { border-style: ridge; }
@utility ds-btn-primary-hover { background-color: var(--color-ds-button-primary-hover); }
@utility ds-btn-secondary-hover { background-color: var(--color-ds-button-secondary-hover); }
@utility ds-state-on { background-color: var(--color-ds-tab-on); }
@utility ds-state-off { background-color: var(--color-ds-tab-off); }
@utility ds-responsive-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: var(--spacing-gutter);
  @media (max-width: ${responsive.tablet.maxWidth}) {
    grid-template-columns: repeat(${responsive.tablet.gridColumns}, minmax(0, 1fr));
  }
  @media (max-width: ${responsive.mobile.maxWidth}) {
    grid-template-columns: repeat(${responsive.mobile.gridColumns}, minmax(0, 1fr));
  }
}
@utility ds-container {
  width: 100%;
  max-width: ${responsive.tablet.containerMaxWidth};
  margin-inline: auto;
  padding-inline: ${responsive.tablet.containerPadding};
  @media (max-width: ${responsive.mobile.maxWidth}) {
    max-width: ${responsive.mobile.containerMaxWidth};
    padding-inline: ${responsive.mobile.containerPadding};
  }
}
@utility ds-texture-layer {
  position: absolute;
  inset: 0;
  pointer-events: none;
  opacity: var(--ds-texture-opacity);
${shader}
}
@utility ds-headline {
  font-family: var(--font-display);
  text-transform: ${typography.headlineTransform};
  letter-spacing: ${typography.headlineTracking};
  font-weight: ${typography.headlineWeight};
  line-height: 1.15;
  overflow-wrap: break-word;
}
@utility ds-display {
  font-size: clamp(1.9rem, 4.6vw, 3.5rem);
  line-height: 1.08;
  @media (max-width: ${responsive.tablet.maxWidth}) {
    font-size: clamp(1.5rem, ${responsive.tablet.displaySize}, 2.75rem);
  }
  @media (max-width: ${responsive.mobile.maxWidth}) {
    font-size: clamp(1.35rem, ${responsive.mobile.displaySize}, 2.2rem);
  }
}
@utility ds-heading {
  font-size: clamp(1.15rem, 2.2vw, 1.55rem);
  line-height: 1.2;
  @media (max-width: ${responsive.tablet.maxWidth}) {
    font-size: clamp(1rem, ${responsive.tablet.headingSize}, 1.6rem);
  }
  @media (max-width: ${responsive.mobile.maxWidth}) {
    font-size: clamp(0.95rem, ${responsive.mobile.headingSize}, 1.35rem);
  }
}
@utility ds-card-title {
  line-height: 1.2;
  min-width: 0;
  overflow-wrap: break-word;
}`;
}
