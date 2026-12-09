import type { CSSProperties } from 'react';
import { cornerShapeDeclarations } from '@/lib/shape-utils';
import { radiusCssVars } from '@/lib/token-utils';
import type { ComponentKey, ThemeTokens } from '@/types/theme';
import { COMPONENT_KEYS } from '@/types/theme';
import { applyReadableInkGuards, buildBaseTokenVars } from './css-vars-base';

export {
  compactedDeclarationBlock,
  compactedVariableMap,
  serializeDeclarationBlock,
} from './css-vars-serialize';

/** Custom property identifier prefixed with `--ds-`. */
export type CssVariableName = `--ds-${string}`;

/** React CSSProperties augmented with `--ds-*` design tokens. */
export type ThemeCssVars = CSSProperties & Record<CssVariableName, string>;

/** Canonical palette order: authored colors take precedence over derived aliases. */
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

/**
 * Map each palette color literal to its canonical `--ds-*` token name.
 *
 * @param baseVars Base custom property dictionary.
 * @returns Lowercase literal-to-variable lookup map.
 */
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

/**
 * Rewrite a hex literal to `var(--ds-*)` when it repeats a canonical palette token.
 *
 * @param value Raw token value.
 * @param aliases Palette literal lookup map.
 * @returns CSS variable reference or original value.
 */
export function paletteReference(value: string, aliases: ReadonlyMap<string, string>): string {
  if (!HEX_LITERAL.test(value)) return value;
  const name = aliases.get(value.toLowerCase());
  return name ? `var(${name})` : value;
}

function buildSingleComponentVars(tokens: ThemeTokens, key: ComponentKey): Record<string, string> {
  const component = tokens.geometry[key];
  const slug = key.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);
  const shape = cornerShapeDeclarations(component.cornerShape, component.radius);
  const { defaultState, hover, active, focusRing, onState, offState } = component.states;
  return {
    ...radiusCssVars(slug, shape.radius),
    [`--ds-${slug}-shadow`]: component.shadow,
    [`--ds-${slug}-border-width`]: component.borderWidth,
    [`--ds-${slug}-border-style`]: component.borderStyle,
    [`--ds-${slug}-corner-shape`]: shape.cornerShape,
    [`--ds-${slug}-clip-path`]: shape.clipPath,
    [`--ds-${slug}-bg`]: defaultState.bg,
    [`--ds-${slug}-text`]: defaultState.text,
    [`--ds-${slug}-border-color`]: defaultState.border,
    [`--ds-${slug}-indicator`]: defaultState.indicator,
    [`--ds-${slug}-hover-bg`]: hover.bg,
    [`--ds-${slug}-hover-text`]: hover.text,
    [`--ds-${slug}-hover-border`]: hover.border,
    [`--ds-${slug}-hover-shadow`]: hover.shadow,
    [`--ds-${slug}-hover-transform`]: hover.scaleOrOffset ?? 'none',
    [`--ds-${slug}-active-bg`]: active.bg,
    [`--ds-${slug}-active-text`]: active.text,
    [`--ds-${slug}-active-border`]: active.border,
    [`--ds-${slug}-active-shadow`]: active.shadow,
    [`--ds-${slug}-focus-color`]: focusRing.color,
    [`--ds-${slug}-focus-width`]: focusRing.width,
    [`--ds-${slug}-focus-offset`]: focusRing.offset,
    [`--ds-${slug}-on-bg`]: onState.bg,
    [`--ds-${slug}-on-text`]: onState.text,
    [`--ds-${slug}-on-border`]: onState.border,
    [`--ds-${slug}-on-indicator`]: onState.indicator,
    [`--ds-${slug}-off-bg`]: offState.bg,
    [`--ds-${slug}-off-text`]: offState.text,
    [`--ds-${slug}-off-border`]: offState.border,
    [`--ds-${slug}-off-indicator`]: offState.indicator,
  };
}

/**
 * Map a resolved token tree to inline React CSS custom properties.
 *
 * @param tokens Resolved theme tokens.
 * @returns Inline style object keyed by `--ds-*` custom properties.
 */
export function tokensToCssVars(tokens: ThemeTokens): ThemeCssVars {
  const vars = buildBaseTokenVars(tokens);
  for (const key of COMPONENT_KEYS) {
    Object.assign(vars, buildSingleComponentVars(tokens, key));
  }
  applyReadableInkGuards(vars, tokens);

  const palette = paletteAliasMap(vars);
  const definitions = new Set<string>(PALETTE_ORDER);
  for (const [name, value] of Object.entries(vars)) {
    if (!definitions.has(name)) vars[name] = paletteReference(value, palette);
  }
  return vars as ThemeCssVars;
}

/** Alias of {@link tokensToCssVars} retained for compatibility. */
export const tokensToStyle = tokensToCssVars;

/**
 * Serialize all resolved custom properties for a standalone CSS declaration block.
 *
 * @param tokens Resolved theme tokens.
 * @param selector Target CSS selector (defaults to `:root`).
 * @returns Formatted CSS declaration block.
 */
export function tokensToDeclarationBlock(tokens: ThemeTokens, selector = ':root'): string {
  const vars = tokensToCssVars(tokens) as unknown as Record<string, string>;
  const lines = Object.entries(vars).map(([name, value]) => `  ${name}: ${value};`);
  return `${selector} {\n${lines.join('\n')}\n}`;
}
