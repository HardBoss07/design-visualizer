import { cornerShapeDeclarations } from '@/lib/shape-utils';
import { radiusShorthand } from '@/lib/token-utils';
import { shaderDeclarations } from '@/lib/shaders';
import type { PresetOrnament, ThemeTokens } from '@/types/theme';
import { COMPONENT_KEYS } from '@/types/theme';
import { ornamentCssBlock } from './ornament-export';
import { siteChromeCss } from './site-chrome-css';
import { tokensToDeclarationBlock } from './to-css-vars';

function themeColors(tokens: ThemeTokens): string {
  const { colors } = tokens;
  return [
    `  --color-ds-page: ${colors.page};`,
    `  --color-ds-surface: ${colors.surface};`,
    `  --color-ds-surface-alt: ${colors.surfaceAlt};`,
    `  --color-ds-inset: ${colors.inset};`,
    `  --color-ds-ink: ${colors.textPrimary};`,
    `  --color-ds-ink-soft: ${colors.textSecondary};`,
    `  --color-ds-inverse: ${colors.textInverse};`,
    `  --color-ds-accent: ${colors.accentPrimary};`,
    `  --color-ds-accent-2: ${colors.accentSecondary};`,
    `  --color-ds-highlight: ${colors.accentHighlight};`,
    `  --color-ds-border: ${colors.border};`,
    `  --color-ds-success: ${colors.success};`,
    `  --color-ds-warning: ${colors.warning};`,
    `  --color-ds-danger: ${colors.danger};`,
  ].join('\n');
}

function themeStates(tokens: ThemeTokens): string {
  const entries: string[] = [];
  for (const key of COMPONENT_KEYS) {
    const slug = key.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);
    const { states } = tokens.geometry[key];
    entries.push(`  --color-ds-${slug}-hover: ${states.hover.bg};`);
    entries.push(`  --color-ds-${slug}-active: ${states.active.bg};`);
    entries.push(`  --color-ds-${slug}-on: ${states.onState.bg};`);
    entries.push(`  --color-ds-${slug}-off: ${states.offState.bg};`);
    entries.push(`  --shadow-ds-${slug}-hover: ${states.hover.shadow};`);
    entries.push(`  --focus-ds-${slug}: ${states.focusRing.width} ${states.focusRing.color};`);
  }
  return entries.join('\n');
}

function themeGeometry(tokens: ThemeTokens): string {
  const entries: string[] = [];
  for (const key of COMPONENT_KEYS) {
    const slug = key.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);
    const geometry = tokens.geometry[key];
    const shape = cornerShapeDeclarations(geometry.cornerShape, geometry.radius);
    entries.push(`  --radius-${slug}: ${radiusShorthand(shape.radius)};`);
    entries.push(`  --shadow-${slug}: ${geometry.shadow};`);
    entries.push(`  --border-${slug}: ${geometry.borderWidth} ${geometry.borderStyle};`);
    if (shape.clipPath !== 'none') entries.push(`  --clip-${slug}: ${shape.clipPath};`);
  }
  return entries.join('\n');
}

function utilitySurface(tokens: ThemeTokens): string {
  return `@utility ds-surface {
  background-color: var(--color-ds-surface);
  border: ${tokens.geometry.card.borderWidth} ${tokens.geometry.card.borderStyle} var(--color-ds-border);
  border-radius: var(--radius-card);
  box-shadow: var(--shadow-card);
}`;
}

/** Tailwind CSS v4 theme.css with @theme tokens, breakpoints and utilities. */
export function compileTailwind(
  tokens: ThemeTokens,
  ornament?: PresetOrnament,
  trinketsEnabled = true,
): string {
  const { typography, radiusScale, responsive, texture } = tokens;
  const shader = shaderDeclarations(
    texture.kind,
    texture.color ?? tokens.colors.border,
    texture.scale,
  );

  return `/* Design Visualizer - generated Tailwind v4 theme.css */
@import 'tailwindcss';

@theme {
${themeColors(tokens)}
${themeGeometry(tokens)}
${themeStates(tokens)}
  --font-display: ${typography.display};
  --font-body: ${typography.body};
  --font-mono: ${typography.mono};
  --radius-sm: ${radiusScale.sm};
  --radius-md: ${radiusScale.md};
  --radius-lg: ${radiusScale.lg};

  --breakpoint-sm: 640px;
  --breakpoint-md: 768px;
  --breakpoint-lg: 1024px;
  --breakpoint-mobile: ${responsive.mobile.maxWidth};
  --breakpoint-tablet: ${responsive.tablet.maxWidth};

  --spacing-gutter: 1.5rem;
  --spacing-touch: ${responsive.mobile.touchTarget};
}

${utilitySurface(tokens)}
@utility ds-surface-alt {
  background-color: var(--color-ds-surface-alt);
  border-radius: ${radiusShorthand(tokens.geometry.card.radius)};
}
@utility ds-inset {
  background-color: var(--color-ds-inset);
  color: var(--ds-inset-text);
  border-radius: ${radiusShorthand(tokens.geometry.input.radius)};
  font-family: var(--font-mono);
}
@utility ds-btn-primary {
  background-color: var(--color-ds-accent);
  color: var(--ds-on-accent);
  border-radius: ${radiusShorthand(tokens.geometry.buttonPrimary.radius)};
  box-shadow: var(--shadow-button-primary);
  padding: 0.625rem 1rem;
  font-family: var(--font-mono);
  font-weight: 700;
}
@utility ds-btn-secondary {
  background-color: var(--color-ds-surface-alt);
  color: var(--color-ds-ink);
  border-radius: ${radiusShorthand(tokens.geometry.buttonSecondary.radius)};
  box-shadow: var(--shadow-button-secondary);
  padding: 0.625rem 1rem;
  font-family: var(--font-mono);
  font-weight: 600;
}
@utility ds-tab {
  background-color: var(--ds-tab-bg);
  color: var(--ds-tab-text);
  border: ${tokens.geometry.tab.borderWidth} ${tokens.geometry.tab.borderStyle} var(--ds-tab-border-color);
  border-radius: ${radiusShorthand(tokens.geometry.tab.radius)};
  padding: 0.4rem 0.7rem;
  font-family: var(--font-mono);
  font-size: 0.68rem;
}
@utility ds-switch {
  background-color: var(--ds-toggle-off-bg);
  border: ${tokens.geometry.toggle.borderWidth} ${tokens.geometry.toggle.borderStyle} var(--ds-toggle-border-color);
  border-radius: ${radiusShorthand(tokens.geometry.toggle.radius)};
  width: 46px;
  height: 25px;
  padding: 2px;
}
@utility ds-alert {
  background-color: var(--ds-alert-bg);
  color: var(--ds-alert-text);
  border: ${tokens.geometry.alert.borderWidth} ${tokens.geometry.alert.borderStyle} var(--ds-alert-border-color);
  border-radius: ${radiusShorthand(tokens.geometry.alert.radius)};
  padding: 0.7rem 0.85rem;
  font-size: 0.74rem;
}
@utility ds-touch-target {
  min-height: var(--spacing-touch);
  min-width: var(--spacing-touch);
}
@utility ds-shape-squircle {
  border-radius: 24px;
  corner-shape: squircle;
}
@utility ds-shape-chamfer {
  border-radius: 0;
  clip-path: polygon(12px 0, calc(100% - 12px) 0, 100% 12px, 100% calc(100% - 12px), calc(100% - 12px) 100%, 12px 100%, 0 calc(100% - 12px), 0 12px);
}
@utility ds-shape-notched {
  border-radius: 0;
  clip-path: polygon(0 0, calc(100% - 14px) 0, 100% 14px, 100% 100%, 14px 100%, 0 calc(100% - 14px));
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
@utility ds-btn-primary-hover {
  background-color: var(--color-ds-button-primary-hover);
}
@utility ds-btn-secondary-hover {
  background-color: var(--color-ds-button-secondary-hover);
}
@utility ds-state-on {
  background-color: var(--color-ds-tab-on);
}
@utility ds-state-off {
  background-color: var(--color-ds-tab-off);
}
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
  line-height: 1;
}

/* Opt-in signature trinket layer */
.dv-ornament {
  position: absolute;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  overflow: hidden;
}

${siteChromeCss()}

${ornamentCssBlock(ornament, trinketsEnabled)}
`;
}
