import type { ComponentKey, ThemeTokens } from '@/types/theme';

const SLUG: Record<ComponentKey, string> = {
  card: 'card',
  buttonPrimary: 'button-primary',
  buttonSecondary: 'button-secondary',
  badge: 'badge',
  input: 'input',
  toggle: 'toggle',
  tab: 'tab',
  alert: 'alert',
};

function stateVars(key: ComponentKey): {
  slug: string;
  bg: string;
  text: string;
  border: string;
  indicator: string;
} {
  const slug = SLUG[key];
  return {
    slug,
    bg: `var(--ds-${slug}-bg)`,
    text: `var(--ds-${slug}-text)`,
    border: `var(--ds-${slug}-border-color)`,
    indicator: `var(--ds-${slug}-indicator)`,
  };
}

/** Shared corner-shape / clip-path declarations for exported components. */
export function shapeRules(): string {
  return `.ds-surface, .ds-surface-alt, .ds-inset, .ds-badge, .ds-kicker, .ds-btn-primary,
.ds-btn-secondary, .ds-input, .ds-switch, .ds-tab, .ds-alert {
  corner-shape: var(--ds-corner-shape, round);
  clip-path: var(--ds-card-clip-path, none);
}`;
}

function componentStateRule(key: ComponentKey, selector: string): string {
  const v = stateVars(key);
  return `${selector} {
  background-color: ${v.bg};
  color: ${v.text};
  border-color: ${v.border};
  border-radius: var(--ds-${v.slug}-radius);
  corner-shape: var(--ds-${v.slug}-corner-shape);
  clip-path: var(--ds-${v.slug}-clip-path);
}
${selector}:hover {
  background-color: var(--ds-${v.slug}-hover-bg);
  color: var(--ds-${v.slug}-hover-text);
  border-color: var(--ds-${v.slug}-hover-border);
  box-shadow: var(--ds-${v.slug}-hover-shadow);
  transform: var(--ds-${v.slug}-hover-transform);
}
${selector}:active {
  background-color: var(--ds-${v.slug}-active-bg);
  color: var(--ds-${v.slug}-active-text);
  border-color: var(--ds-${v.slug}-active-border);
  box-shadow: var(--ds-${v.slug}-active-shadow);
  transform: none;
}
${selector}:focus-visible {
  outline: var(--ds-${v.slug}-focus-width) solid var(--ds-${v.slug}-focus-color);
  outline-offset: var(--ds-${v.slug}-focus-offset);
}`;
}

function toggleRule(key: 'toggle' | 'tab' | 'alert', selector: string): string {
  const slug = SLUG[key];
  return `${selector} {
  border-radius: var(--ds-${slug}-radius);
  corner-shape: var(--ds-${slug}-corner-shape);
  clip-path: var(--ds-${slug}-clip-path);
}
${selector}[data-state="on"] {
  background-color: var(--ds-${slug}-on-bg);
  color: var(--ds-${slug}-on-text);
  border-color: var(--ds-${slug}-on-border);
}
${selector}[data-state="off"] {
  background-color: var(--ds-${slug}-off-bg);
  color: var(--ds-${slug}-off-text);
  border-color: var(--ds-${slug}-off-border);
}`;
}

/**
 * Standalone :hover, :active, :focus-visible and [data-state] rules shared by
 * style.css. Values come exclusively from the generated custom properties.
 */
export function interactiveStateRules(tokens: ThemeTokens): string {
  const g = tokens.geometry;
  return [
    shapeRules(),
    componentStateRule('buttonPrimary', '.ds-btn-primary'),
    componentStateRule('buttonSecondary', '.ds-btn-secondary'),
    componentStateRule('input', '.ds-input'),
    componentStateRule('badge', '.ds-badge'),
    componentStateRule('card', '.ds-surface'),
    componentStateRule('tab', '.ds-tab'),
    componentStateRule('alert', '.ds-alert'),
    toggleRule('toggle', '.ds-switch'),
    toggleRule('tab', '.ds-tab'),
    toggleRule('alert', '.ds-alert'),
    `.ds-switch-indicator {
  background-color: var(--ds-toggle-off-indicator);
}
.ds-switch[data-state="on"] .ds-switch-indicator {
  background-color: var(--ds-toggle-on-indicator);
}
.ds-switch[data-state="on"] {
  border-radius: ${g.toggle.radius.tl};
}`,
  ].join('\n\n');
}
