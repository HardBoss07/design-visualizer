import { radiusShorthand } from '@/lib/token-utils';
import { shaderDeclarations } from '@/lib/shaders';
import type { ComponentKey, ImageTreatment, PresetOrnament, ThemeTokens } from '@/types/theme';
import { tokensToDeclarationBlock } from './to-css-vars';
import { interactiveStateRules } from './state-rules';
import { ornamentCssBlock } from './ornament-export';
import { siteChromeCss } from './site-chrome-css';

function imageVars(treatment?: ImageTreatment): string {
  if (!treatment) return '';
  return [
    `  --ds-image-filter: ${treatment.cssFilter};`,
    `  --ds-image-blend: ${treatment.mixBlendMode};`,
    `  --ds-image-overlay-opacity: ${treatment.overlayOpacity};`,
  ].join('\n');
}

function componentRule(
  selector: string,
  tokens: ThemeTokens,
  key: ComponentKey,
  extra: string,
): string {
  const geometry = tokens.geometry[key];
  return `${selector} {
  border: ${geometry.borderWidth} ${geometry.borderStyle} var(--ds-border-color);
  border-radius: ${radiusShorthand(geometry.radius)};
  box-shadow: ${geometry.shadow};
${extra}
}`;
}

/**
 * Standalone style.css: :root tokens, exact four-corner radius shorthands,
 * image treatment rules, utilities and tablet/mobile media queries.
 */
export function compileStylesheet(
  tokens: ThemeTokens,
  treatment?: ImageTreatment,
  ornament?: PresetOrnament,
  trinketsEnabled = true,
): string {
  const { colors, typography, texture, responsive } = tokens;
  const shader = shaderDeclarations(texture.kind, texture.color ?? colors.border, texture.scale);

  return `/* Design Visualizer - generated style.css */
${tokensToDeclarationBlock(tokens)}${imageVars(treatment) ? `\n:root {\n${imageVars(treatment)}\n}` : ''}

*, *::before, *::after { box-sizing: border-box; }

body {
  margin: 0;
  min-height: 100vh;
  background-color: var(--ds-bg-page);
  color: var(--ds-text-primary);
  font-family: var(--ds-font-body);
  -webkit-font-smoothing: antialiased;
}

.ds-texture-layer {
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 0;
  opacity: var(--ds-texture-opacity);
${shader}
}

.ds-canvas {
  position: relative;
  z-index: 1;
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 2.5rem;
}

.ds-grid { display: grid; gap: 1.5rem; grid-template-columns: repeat(3, minmax(0, 1fr)); }
.ds-grid-lg { display: grid; gap: 1.5rem; grid-template-columns: repeat(2, minmax(0, 1fr)); }

${componentRule('.ds-surface', tokens, 'card', `  background-color: var(--ds-bg-surface);`)}
${componentRule('.ds-surface-alt', tokens, 'card', `  background-color: var(--ds-bg-surface-alt);`)}
${componentRule(
  '.ds-inset',
  tokens,
  'input',
  `  background-color: var(--ds-bg-inset);
  color: var(--ds-inset-text);
  font-family: var(--ds-font-mono);`,
)}

.ds-headline {
  margin: 0;
  font-family: var(--ds-font-display);
  text-transform: var(--ds-headline-transform);
  letter-spacing: var(--ds-headline-tracking);
  font-weight: var(--ds-headline-weight);
  line-height: 1;
}
.ds-display { font-size: clamp(2.75rem, 6vw, 4.5rem); }
.ds-heading { font-size: 1.75rem; }

${componentRule(
  '.ds-kicker',
  tokens,
  'badge',
  `  display: inline-flex;
  align-items: center;
  background-color: var(--ds-accent-primary);
  color: var(--ds-kicker-text);
  font-family: var(--ds-font-mono);
  font-weight: 700;
  text-transform: uppercase;`,
)}

${componentRule(
  '.ds-badge',
  tokens,
  'badge',
  `  background-color: var(--ds-badge-bg);
  color: var(--ds-badge-text);
  font-family: var(--ds-font-mono);`,
)}

${componentRule(
  '.ds-btn-primary',
  tokens,
  'buttonPrimary',
  `  background-color: var(--ds-button-primary-bg);
  color: var(--ds-btn-primary-text);
  font-family: var(--ds-font-mono);
  font-weight: 700;
  cursor: pointer;`,
)}

${componentRule(
  '.ds-btn-secondary',
  tokens,
  'buttonSecondary',
  `  background-color: var(--ds-button-secondary-bg);
  color: var(--ds-btn-secondary-text);
  font-family: var(--ds-font-mono);
  font-weight: 600;
  cursor: pointer;`,
)}

${componentRule(
  '.ds-input',
  tokens,
  'input',
  `  background-color: var(--ds-bg-surface-alt);
  color: var(--ds-text-primary);
  font-family: var(--ds-font-mono);
  outline: none;`,
)}

.ds-input:focus { border-color: var(--ds-accent-primary); }
.ds-btn-primary:active, .ds-btn-secondary:active { transform: translateY(2px); }
.ds-btn-primary, .ds-btn-secondary, .ds-input { transition: all var(--ds-transition-speed) ease; }
.ds-mono { font-family: var(--ds-font-mono); font-variant-numeric: tabular-nums; }
.ds-muted { color: var(--ds-text-secondary); }

.ds-media-frame { position: relative; overflow: hidden; background-color: var(--ds-bg-inset); }
.ds-media-img { display: block; width: 100%; height: 100%; object-fit: cover; filter: var(--ds-image-filter); mix-blend-mode: var(--ds-image-blend); }
.ds-media-overlay { position: absolute; inset: 0; pointer-events: none; opacity: var(--ds-image-overlay-opacity); }

/* Interactive states, corner shapes and border rules */
${interactiveStateRules(tokens)}

.ds-grid-4 { display: grid; gap: 1.25rem; grid-template-columns: repeat(2, minmax(0, 1fr)); }
.ds-tab-row { display: flex; flex-wrap: wrap; gap: 0.35rem; }
${componentRule(
  '.ds-tab',
  tokens,
  'tab',
  `  padding: 0.4rem 0.7rem;
  background-color: var(--ds-tab-bg);
  color: var(--ds-tab-text);
  font-family: var(--ds-font-mono);
  font-size: 0.68rem;
  cursor: pointer;`,
)}
${componentRule(
  '.ds-switch',
  tokens,
  'toggle',
  `  width: 46px;
  height: 25px;
  padding: 2px;
  display: inline-flex;
  align-items: center;
  background-color: var(--ds-toggle-off-bg);
  cursor: pointer;`,
)}
.ds-switch-thumb {
  width: 15px;
  height: 15px;
  border-radius: var(--ds-toggle-radius);
  background-color: var(--ds-toggle-off-indicator);
  transition: transform 160ms ease;
}
.ds-switch[data-state="on"] .ds-switch-thumb { transform: translateX(19px); }
${componentRule(
  '.ds-alert',
  tokens,
  'alert',
  `  padding: 0.7rem 0.85rem;
  background-color: var(--ds-alert-bg);
  color: var(--ds-alert-text);
  font-size: 0.74rem;`,
)}
.ds-alert[data-tone="danger"] { background-color: var(--ds-danger); color: #fff; border-color: var(--ds-danger); }
.ds-alert[data-tone="success"] { background-color: var(--ds-success); color: #fff; border-color: var(--ds-success); }
.ds-alert[data-tone="warning"] { background-color: var(--ds-warning); color: #111; border-color: var(--ds-warning); }

@media (max-width: ${responsive.tablet.maxWidth}) {
  .ds-canvas { max-width: ${responsive.tablet.containerMaxWidth}; padding: ${responsive.tablet.containerPadding}; }
  .ds-grid, .ds-grid-lg { grid-template-columns: repeat(${responsive.tablet.gridColumns}, minmax(0, 1fr)); }
  .ds-display { font-size: ${responsive.tablet.displaySize}; }
  .ds-heading { font-size: ${responsive.tablet.headingSize}; }
  body { font-size: ${responsive.tablet.bodySize}; }
  .ds-surface, .ds-surface-alt { padding: ${responsive.tablet.surfacePadding}; }
}

@media (max-width: ${responsive.mobile.maxWidth}) {
  .ds-canvas { max-width: ${responsive.mobile.containerMaxWidth}; padding: ${responsive.mobile.containerPadding}; }
  .ds-grid, .ds-grid-lg { grid-template-columns: repeat(${responsive.mobile.gridColumns}, minmax(0, 1fr)); }
  .ds-display { font-size: ${responsive.mobile.displaySize}; }
  .ds-heading { font-size: ${responsive.mobile.headingSize}; }
  body { font-size: ${responsive.mobile.bodySize}; }
  .ds-surface, .ds-surface-alt { padding: ${responsive.mobile.surfacePadding}; }
  .ds-btn-primary, .ds-btn-secondary, .ds-input { min-height: ${responsive.mobile.touchTarget}; }
  .ds-stack { flex-direction: column; align-items: stretch; }
}

/* Opt-in signature trinket */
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
