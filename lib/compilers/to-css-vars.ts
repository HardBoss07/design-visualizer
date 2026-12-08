import type { CSSProperties } from 'react';
import { ensureReadableForeground } from '@/lib/color-math';
import { cornerShapeDeclarations } from '@/lib/shape-utils';
import { deriveColors, radiusCssVars } from '@/lib/token-utils';
import type { ThemeTokens } from '@/types/theme';
import { COMPONENT_KEYS } from '@/types/theme';
import type { CompactedDesignSpec } from './compactor/types';

export type CssVariableName = `--ds-${string}`;
export type ThemeCssVars = CSSProperties & Record<CssVariableName, string>;

/** Canonical palette order: authored colours win over derived aliases. */
export const PALETTE_ORDER = [
  '--ds-bg-page',
  '--ds-bg-surface',
  '--ds-bg-surface-alt',
  '--ds-bg-inset',
  '--ds-text-primary',
  '--ds-text-secondary',
  '--ds-text-inverse',
  '--ds-accent-primary',
  '--ds-accent-secondary',
  '--ds-accent-highlight',
  '--ds-border-color',
  '--ds-success',
  '--ds-warning',
  '--ds-danger',
  '--ds-on-accent',
  '--ds-on-highlight',
  '--ds-on-secondary',
  '--ds-inset-text',
  '--ds-selection-bg',
  '--ds-selection-text',
] as const;

const HEX_LITERAL = /^#(?:[0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/i;

/** Map each palette colour literal to its canonical `--ds-*` token name. */
export function paletteAliasMap(baseVars: Record<string, string>): Map<string, string> {
  const byValue = new Map<string, string>();
  for (const name of PALETTE_ORDER) {
    const value = baseVars[name];
    if (!value) continue;
    const key = value.toLowerCase();
    if (!byValue.has(key)) byValue.set(key, name);
  }
  return byValue;
}

/** Rewrite a hex literal to `var(--ds-*)` when it repeats a palette token. */
export function paletteReference(value: string, aliases: ReadonlyMap<string, string>): string {
  if (!HEX_LITERAL.test(value)) return value;
  const name = aliases.get(value.toLowerCase());
  return name ? `var(${name})` : value;
}

function componentVars(tokens: ThemeTokens): Record<string, string> {
  const vars: Record<string, string> = {};
  for (const key of COMPONENT_KEYS) {
    const component = tokens.geometry[key];
    const slug = key.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);
    const shape = cornerShapeDeclarations(component.cornerShape, component.radius);
    Object.assign(vars, radiusCssVars(slug, shape.radius));
    vars[`--ds-${slug}-shadow`] = component.shadow;
    vars[`--ds-${slug}-border-width`] = component.borderWidth;
    vars[`--ds-${slug}-border-style`] = component.borderStyle;
    vars[`--ds-${slug}-corner-shape`] = shape.cornerShape;
    vars[`--ds-${slug}-clip-path`] = shape.clipPath;

    const { defaultState, hover, active, focusRing, onState, offState } = component.states;
    vars[`--ds-${slug}-bg`] = defaultState.bg;
    vars[`--ds-${slug}-text`] = defaultState.text;
    vars[`--ds-${slug}-border-color`] = defaultState.border;
    vars[`--ds-${slug}-indicator`] = defaultState.indicator;
    vars[`--ds-${slug}-hover-bg`] = hover.bg;
    vars[`--ds-${slug}-hover-text`] = hover.text;
    vars[`--ds-${slug}-hover-border`] = hover.border;
    vars[`--ds-${slug}-hover-shadow`] = hover.shadow;
    vars[`--ds-${slug}-hover-transform`] = hover.scaleOrOffset ?? 'none';
    vars[`--ds-${slug}-active-bg`] = active.bg;
    vars[`--ds-${slug}-active-text`] = active.text;
    vars[`--ds-${slug}-active-border`] = active.border;
    vars[`--ds-${slug}-active-shadow`] = active.shadow;
    vars[`--ds-${slug}-focus-color`] = focusRing.color;
    vars[`--ds-${slug}-focus-width`] = focusRing.width;
    vars[`--ds-${slug}-focus-offset`] = focusRing.offset;
    vars[`--ds-${slug}-on-bg`] = onState.bg;
    vars[`--ds-${slug}-on-text`] = onState.text;
    vars[`--ds-${slug}-on-border`] = onState.border;
    vars[`--ds-${slug}-on-indicator`] = onState.indicator;
    vars[`--ds-${slug}-off-bg`] = offState.bg;
    vars[`--ds-${slug}-off-text`] = offState.text;
    vars[`--ds-${slug}-off-border`] = offState.border;
    vars[`--ds-${slug}-off-indicator`] = offState.indicator;
  }
  return vars;
}

/** Map a resolved token tree to inline React CSS custom properties. */
export function tokensToCssVars(tokens: ThemeTokens): ThemeCssVars {
  const { colors, typography, texture, responsive, radiusScale } = tokens;
  const derived = deriveColors(tokens);

  const vars: Record<string, string> = {
    '--ds-bg-page': colors.page,
    '--ds-bg-surface': colors.surface,
    '--ds-bg-surface-alt': colors.surfaceAlt,
    '--ds-bg-inset': colors.inset,
    '--ds-text-primary': colors.textPrimary,
    '--ds-text-secondary': colors.textSecondary,
    '--ds-text-inverse': colors.textInverse,
    '--ds-accent-primary': colors.accentPrimary,
    '--ds-accent-secondary': colors.accentSecondary,
    '--ds-accent-highlight': colors.accentHighlight,
    '--ds-border-color': colors.border,
    '--ds-success': colors.success,
    '--ds-warning': colors.warning,
    '--ds-danger': colors.danger,
    '--ds-inset-text': derived.insetText,
    '--ds-on-accent': derived.onAccent,
    '--ds-on-highlight': derived.onHighlight,
    '--ds-on-secondary': derived.onSecondary,
    '--ds-selection-bg': colors.accentPrimary,
    '--ds-selection-text': ensureReadableForeground(
      colors.accentPrimary,
      colors.textInverse,
      '#ffffff',
      '#0a0a0a',
    ),
    '--ds-font-display': typography.display,
    '--ds-font-body': typography.body,
    '--ds-font-mono': typography.mono,
    '--ds-headline-transform': typography.headlineTransform,
    '--ds-headline-tracking': typography.headlineTracking,
    ...(typography.displayLineHeight
      ? { '--ds-display-line-height': typography.displayLineHeight }
      : {}),
    ...(typography.displayPaddingBottom
      ? { '--ds-display-pb': typography.displayPaddingBottom }
      : {}),
    '--ds-headline-weight': typography.headlineWeight,
    '--ds-transition-speed': typography.transitionSpeed,
    '--ds-radius-sm': radiusScale.sm,
    '--ds-radius-md': radiusScale.md,
    '--ds-radius-lg': radiusScale.lg,
    '--ds-texture-opacity': String(texture.opacity),
    '--ds-texture-scale': texture.scale ?? '12px',
    '--ds-texture-color': texture.color ?? colors.border,
    '--ds-tablet-max': responsive.tablet.maxWidth,
    '--ds-tablet-container-max': responsive.tablet.containerMaxWidth,
    '--ds-tablet-padding': responsive.tablet.containerPadding,
    '--ds-tablet-columns': String(responsive.tablet.gridColumns),
    '--ds-tablet-display-size': responsive.tablet.displaySize,
    '--ds-tablet-heading-size': responsive.tablet.headingSize,
    '--ds-tablet-body-size': responsive.tablet.bodySize,
    '--ds-tablet-surface-padding': responsive.tablet.surfacePadding,
    '--ds-mobile-max': responsive.mobile.maxWidth,
    '--ds-mobile-container-max': responsive.mobile.containerMaxWidth,
    '--ds-mobile-padding': responsive.mobile.containerPadding,
    '--ds-mobile-columns': String(responsive.mobile.gridColumns),
    '--ds-mobile-display-size': responsive.mobile.displaySize,
    '--ds-mobile-heading-size': responsive.mobile.headingSize,
    '--ds-mobile-body-size': responsive.mobile.bodySize,
    '--ds-mobile-surface-padding': responsive.mobile.surfacePadding,
    '--ds-touch-target': responsive.mobile.touchTarget,
  };

  Object.assign(vars, componentVars(tokens));

  // Contrast guard: no badge, kicker or button may render unreadable ink.
  const accentInk = ensureReadableForeground(
    colors.accentPrimary,
    derived.onAccent,
    '#ffffff',
    '#0a0a0a',
  );
  vars['--ds-on-accent'] = accentInk;
  vars['--ds-accent-contrast'] = accentInk;
  vars['--ds-kicker-text'] = accentInk;

  vars['--ds-badge-text'] = ensureReadableForeground(
    vars['--ds-badge-bg'],
    vars['--ds-badge-text'],
    '#ffffff',
    '#0a0a0a',
  );

  const primaryInk = ensureReadableForeground(
    vars['--ds-button-primary-bg'],
    vars['--ds-button-primary-text'],
    '#ffffff',
    '#0a0a0a',
  );
  vars['--ds-button-primary-text'] = primaryInk;
  vars['--ds-btn-primary-text'] = primaryInk;

  const secondaryInk = ensureReadableForeground(
    vars['--ds-button-secondary-bg'],
    vars['--ds-button-secondary-text'],
    '#ffffff',
    '#0a0a0a',
  );
  vars['--ds-button-secondary-text'] = secondaryInk;
  vars['--ds-btn-secondary-text'] = secondaryInk;

  // Replace every repeated palette literal with a reference to its canonical token.
  const palette = paletteAliasMap(vars);
  const definitions = new Set<string>(PALETTE_ORDER);
  for (const [name, value] of Object.entries(vars)) {
    if (definitions.has(name)) continue;
    vars[name] = paletteReference(value, palette);
  }

  return vars as ThemeCssVars;
}

export const tokensToStyle = tokensToCssVars;

/** Serialise all custom properties for the standalone style.css export. */
export function tokensToDeclarationBlock(tokens: ThemeTokens, selector = ':root'): string {
  const vars = tokensToCssVars(tokens) as unknown as Record<string, string>;
  const lines = Object.entries(vars).map(([name, value]) => `  ${name}: ${value};`);
  return `${selector} {\n${lines.join('\n')}\n}`;
}

/** Resolved variable map for the compacted token set, optionally pruned. */
export function compactedVariableMap(
  spec: CompactedDesignSpec,
  referencedCss?: string,
): Record<string, string> {
  const vars: Record<string, string> = {};
  Object.assign(vars, spec.baseVars, spec.componentBaseVars);
  for (const component of spec.components) Object.assign(vars, component.vars);
  Object.assign(vars, spec.aliases, spec.imageVars);

  if (referencedCss !== undefined) {
    // Keep only variables the emitted rules actually resolve, then walk their
    // values so aliases such as `--ds-card-bg: var(--ds-bg-surface)` survive.
    const defined = new Set(Object.keys(vars));
    const referenced = new Set<string>();
    const collect = (text: string): void => {
      for (const match of text.matchAll(/var\((--[\w-]+)/g)) {
        if (defined.has(match[1])) referenced.add(match[1]);
      }
    };
    collect(referencedCss);
    const queue = [...referenced];
    while (queue.length > 0) {
      const name = queue.pop();
      if (name === undefined) continue;
      const value = vars[name];
      if (!value) continue;
      const before = referenced.size;
      collect(value);
      if (referenced.size > before) {
        for (const next of referenced) if (!queue.includes(next)) queue.push(next);
      }
    }
    for (const name of Object.keys(vars)) {
      if (!referenced.has(name)) delete vars[name];
    }
  }

  return vars;
}

/** Serialise a variable map into a deterministic CSS declaration block. */
export function serializeDeclarationBlock(
  vars: Record<string, string>,
  selector = ':root',
  extraDeclarations: readonly string[] = [],
): string {
  const lines = [
    ...extraDeclarations.map((line) => `  ${line}`),
    ...Object.entries(vars).map(([name, value]) => `  ${name}: ${value};`),
  ];
  return `${selector} {\n${lines.join('\n')}\n}`;
}

/**
 * Serialise the compacted token set into a single `:root` block: global base
 * variables, shared component base, per-component deltas, aliases and image
 * treatment variables. No duplicate root blocks are ever emitted.
 */
export function compactedDeclarationBlock(
  spec: CompactedDesignSpec,
  selector = ':root',
  referencedCss?: string,
): string {
  return serializeDeclarationBlock(compactedVariableMap(spec, referencedCss), selector);
}
