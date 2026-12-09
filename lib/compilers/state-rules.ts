import type { CompactedComponent, CompactedDesignSpec } from './compactor/types';

interface Rule {
  selector: string;
  declarations: Array<[string, string]>;
}

function declarationBody(declarations: Array<[string, string]>): string {
  return declarations.map(([property, value]) => `  ${property}: ${value};`).join('\n');
}

function valueRef(component: CompactedComponent, property: string): string | null {
  const name = `--ds-${component.slug}-${property}`;
  const value = component.vars[name];
  if (value === undefined || value === 'none') return null;
  return value.startsWith('var(') ? value : `var(${name})`;
}

function geometryRef(component: CompactedComponent, property: string): string {
  const name = `--ds-${component.slug}-${property}`;
  return component.vars[name] ?? `var(--ds-comp-${property})`;
}

function colorDeclarations(component: CompactedComponent, prefix: string): Array<[string, string]> {
  const declarations: Array<[string, string]> = [];
  const background = valueRef(component, `${prefix}-bg`);
  const text = valueRef(component, `${prefix}-text`);
  const border = valueRef(component, `${prefix}-border`);
  if (background) declarations.push(['background-color', background]);
  if (text) declarations.push(['color', text]);
  if (border) declarations.push(['border-color', border]);
  return declarations;
}

function push(ruleList: Rule[], selector: string, declarations: Array<[string, string]>): void {
  if (declarations.length > 0) ruleList.push({ selector, declarations });
}

/** Merge rules whose resolved declaration bodies are identical. */
function mergeRules(rules: Rule[]): string {
  const groups = new Map<string, string[]>();
  for (const rule of rules) {
    const body = declarationBody(rule.declarations);
    const selectors = groups.get(body);
    if (selectors) selectors.push(rule.selector);
    else groups.set(body, [rule.selector]);
  }
  return [...groups]
    .map(([body, selectors]) => `${selectors.join(',\n')} {\n${body}\n}`)
    .join('\n');
}

const SELECTORS: Record<string, string> = {
  card: '.ds-surface',
  'button-primary': '.ds-btn-primary',
  'button-secondary': '.ds-btn-secondary',
  toggle: '.ds-switch',
};

function selectorFor(slug: string): string {
  return SELECTORS[slug] ?? `.ds-${slug}`;
}

function componentStateRules(ruleList: Rule[], component: CompactedComponent): void {
  const selector = selectorFor(component.slug);

  const hover = colorDeclarations(component, 'hover');
  const hoverShadow = valueRef(component, 'hover-shadow');
  const hoverTransform = valueRef(component, 'hover-transform');
  if (hoverShadow) hover.push(['box-shadow', hoverShadow]);
  if (hoverTransform) hover.push(['transform', hoverTransform]);
  push(ruleList, `${selector}:hover`, hover);

  const active = colorDeclarations(component, 'active');
  const activeShadow = valueRef(component, 'active-shadow');
  if (activeShadow) active.push(['box-shadow', activeShadow]);
  // Only reset the transform when a hover transform actually needs cancelling.
  if (hoverTransform) active.push(['transform', 'none']);
  push(ruleList, `${selector}:active`, active);

  const focusColor = valueRef(component, 'focus-color');
  if (focusColor) {
    push(ruleList, `${selector}:focus-visible`, [
      ['outline', `${geometryRef(component, 'focus-width')} solid ${focusColor}`],
      ['outline-offset', geometryRef(component, 'focus-offset')],
    ]);
  }
}

function statefulRules(ruleList: Rule[], component: CompactedComponent): void {
  const selector = selectorFor(component.slug);
  push(ruleList, `${selector}[data-state="on"]`, colorDeclarations(component, 'on'));
  push(ruleList, `${selector}[data-state="off"]`, colorDeclarations(component, 'off'));
}

/** Shared :hover, :active, :focus-visible and [data-state] rules for style.css. */
export function interactiveStateRules(spec: CompactedDesignSpec): string {
  const rules: Rule[] = [];
  for (const component of spec.components) {
    componentStateRules(rules, component);
  }
  for (const component of spec.components) {
    if (spec.statefulSlugs.includes(component.slug)) statefulRules(rules, component);
  }
  push(rules, '.ds-switch[data-state="on"] .ds-switch-thumb', [
    ['background-color', 'var(--ds-toggle-on-indicator)'],
  ]);
  push(rules, '.ds-switch[data-state="off"] .ds-switch-thumb', [
    ['background-color', 'var(--ds-toggle-off-indicator)'],
  ]);
  return mergeRules(rules);
}
