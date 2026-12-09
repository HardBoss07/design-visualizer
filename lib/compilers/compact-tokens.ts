import { ensureReadableForeground } from '@/lib/color-math';
import type { ComponentKey, ThemeTokens } from '@/types/theme';
import { COMPONENT_KEYS } from '@/types/theme';
import { buildComponentBase, isNoopGeometryValue, resolveGeometry } from './compactor/geometry';
import {
  COMPONENT_SLUGS,
  type CompactedComponent,
  type CompactedDesignSpec,
  type CompactedGeometry,
  type CompactedGeometryKey,
  type ExportOptions,
  GEOMETRY_CSS_PROP,
  STATEFUL_COMPONENTS,
} from './compactor/types';
import { paletteAliasMap, paletteReference, tokensToCssVars } from './to-css-vars';

const ALIAS_KEYS = new Set([
  '--ds-kicker-text',
  '--ds-btn-primary-text',
  '--ds-btn-secondary-text',
  '--ds-accent-contrast',
]);

const COMPONENT_PREFIXES = COMPONENT_KEYS.map((key) => `--ds-${COMPONENT_SLUGS[key]}-`);

function isComponentVar(name: string): boolean {
  return ALIAS_KEYS.has(name) || COMPONENT_PREFIXES.some((prefix) => name.startsWith(prefix));
}

function globalVars(tokens: ThemeTokens): Record<string, string> {
  const full = tokensToCssVars(tokens) as unknown as Record<string, string>;
  const base: Record<string, string> = {};
  for (const [name, value] of Object.entries(full)) {
    if (!isComponentVar(name)) base[name] = value;
  }
  return base;
}

function imageVars(options: ExportOptions): Record<string, string> {
  const treatment = options.imageTreatment;
  if (!treatment) return {};
  return {
    '--ds-image-filter': treatment.cssFilter,
    '--ds-image-blend': treatment.mixBlendMode,
    '--ds-image-overlay-opacity': String(treatment.overlayOpacity),
  };
}

function aliases(): Record<string, string> {
  return {
    '--ds-kicker-text': 'var(--ds-on-accent)',
    '--ds-accent-contrast': 'var(--ds-on-accent)',
    '--ds-btn-primary-text': 'var(--ds-button-primary-text)',
    '--ds-btn-secondary-text': 'var(--ds-button-secondary-text)',
    '--ds-pattern-color': 'var(--ds-texture-color)',
  };
}

/** Geometry properties that the compilers actually consume. */
const EMITTED_GEOMETRY_KEYS = [
  'radius',
  'shadow',
  'cornerShape',
  'clipPath',
  'focusWidth',
  'focusOffset',
] as const satisfies ReadonlyArray<Exclude<CompactedGeometryKey, 'border'>>;

function geometryVars(
  slug: string,
  geometry: CompactedGeometry,
  base: CompactedGeometry,
): { vars: Record<string, string>; deltas: CompactedGeometryKey[] } {
  const vars: Record<string, string> = {};
  const deltas: CompactedGeometryKey[] = [];
  for (const key of EMITTED_GEOMETRY_KEYS) {
    if (geometry[key] === base[key]) continue;
    vars[`--ds-${slug}-${GEOMETRY_CSS_PROP[key]}`] = geometry[key];
    deltas.push(key);
  }
  if (geometry.border !== base.border) {
    vars[`--ds-${slug}-border`] = geometry.border;
    deltas.push('border');
  }
  return { vars, deltas };
}

function guardText(key: ComponentKey, bg: string, text: string): string {
  if (key !== 'buttonPrimary' && key !== 'buttonSecondary' && key !== 'badge') return text;
  return ensureReadableForeground(bg, text, '#ffffff', '#0a0a0a');
}

function compactComponent(
  tokens: ThemeTokens,
  key: ComponentKey,
  geometry: CompactedGeometry,
  base: CompactedGeometry,
): CompactedComponent {
  const slug = COMPONENT_SLUGS[key];
  const { states } = tokens.geometry[key];
  const { defaultState, hover, active, focusRing, onState, offState } = states;
  const { vars, deltas } = geometryVars(slug, geometry, base);

  vars[`--ds-${slug}-bg`] = defaultState.bg;
  vars[`--ds-${slug}-text`] = guardText(key, defaultState.bg, defaultState.text);
  vars[`--ds-${slug}-indicator`] = defaultState.indicator;
  vars[`--ds-${slug}-hover-bg`] = hover.bg;
  vars[`--ds-${slug}-hover-text`] = hover.text;
  vars[`--ds-${slug}-hover-border`] = hover.border;
  if (hover.shadow !== 'none') vars[`--ds-${slug}-hover-shadow`] = hover.shadow;
  const hoverTransform = hover.scaleOrOffset ?? 'none';
  if (hoverTransform !== 'none') vars[`--ds-${slug}-hover-transform`] = hoverTransform;
  vars[`--ds-${slug}-active-bg`] = active.bg;
  vars[`--ds-${slug}-active-text`] = active.text;
  vars[`--ds-${slug}-active-border`] = active.border;
  if (active.shadow !== 'none') vars[`--ds-${slug}-active-shadow`] = active.shadow;
  vars[`--ds-${slug}-focus-color`] = focusRing.color;

  if ((STATEFUL_COMPONENTS as readonly string[]).includes(key)) {
    vars[`--ds-${slug}-on-bg`] = onState.bg;
    vars[`--ds-${slug}-on-text`] = onState.text;
    vars[`--ds-${slug}-on-border`] = onState.border;
    vars[`--ds-${slug}-on-indicator`] = onState.indicator;
    vars[`--ds-${slug}-off-bg`] = offState.bg;
    vars[`--ds-${slug}-off-text`] = offState.text;
    vars[`--ds-${slug}-off-border`] = offState.border;
    vars[`--ds-${slug}-off-indicator`] = offState.indicator;
  }

  return { key, slug, geometry, vars, deltas };
}

function componentBaseVars(base: CompactedGeometry): Record<string, string> {
  const vars: Record<string, string> = {
    '--ds-comp-radius': base.radius,
    '--ds-comp-border': base.border,
    '--ds-comp-focus-width': base.focusWidth,
    '--ds-comp-focus-offset': base.focusOffset,
  };
  if (!isNoopGeometryValue('shadow', base.shadow)) vars['--ds-comp-shadow'] = base.shadow;
  if (!isNoopGeometryValue('cornerShape', base.cornerShape)) {
    vars['--ds-comp-corner-shape'] = base.cornerShape;
  }
  if (!isNoopGeometryValue('clipPath', base.clipPath)) {
    vars['--ds-comp-clip-path'] = base.clipPath;
  }
  return vars;
}

/**
 * Lossless compaction pass. The modal geometry becomes one shared base token
 * set; every component only emits variables that genuinely diverge. Palette
 * colours are also aliased to the canonical `--ds-*` token.
 */
export function compactDesignSpec(
  tokens: ThemeTokens,
  options: ExportOptions = {},
): CompactedDesignSpec {
  const geometries = COMPONENT_KEYS.map((key) => resolveGeometry(tokens.geometry[key]));
  const base = buildComponentBase(geometries);
  const baseVars = globalVars(tokens);
  const palette = paletteAliasMap(baseVars);
  const components = COMPONENT_KEYS.map((key, index) =>
    compactComponent(tokens, key, geometries[index], base),
  );

  for (const component of components) {
    for (const [name, value] of Object.entries(component.vars)) {
      component.vars[name] = paletteReference(value, palette);
    }
  }

  return {
    tokens,
    baseVars,
    componentBaseVars: componentBaseVars(base),
    components,
    statefulSlugs: STATEFUL_COMPONENTS.map((key) => COMPONENT_SLUGS[key]),
    aliases: aliases(),
    imageVars: imageVars(options),
  };
}
