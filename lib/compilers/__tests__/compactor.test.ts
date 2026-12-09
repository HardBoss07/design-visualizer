import { describe, expect, it } from 'vitest';
import { deepMerge } from '@/lib/merge-tokens';
import { getPresetById } from '@/styles/registry';
import type { ThemeTokens } from '@/types/theme';
import { compactDesignSpec } from '../compact-tokens';
import { tokensToCssVars } from '../to-css-vars';
import { compileStylesheet } from '../to-stylesheet';
import {
  cloneTokens,
  definedVars,
  effectiveComponentVar,
  normalizeRadius,
  referencedVars,
  rootBlock,
} from './compiler-test-utils';

const GEOMETRY_PROPS = [
  ['shadow', 'shadow'],
  ['cornerShape', 'corner-shape'],
  ['clipPath', 'clip-path'],
  ['focusWidth', 'focus-width'],
  ['focusOffset', 'focus-offset'],
] as const;

const COLOR_PROPS = [
  'bg',
  'text',
  'indicator',
  'hover-bg',
  'hover-text',
  'hover-border',
  'hover-shadow',
  'hover-transform',
  'active-bg',
  'active-text',
  'active-border',
  'active-shadow',
  'focus-color',
] as const;

const STATEFUL = new Set(['toggle', 'tab', 'alert']);

function assertLossless(tokens: ThemeTokens, label: string): void {
  const spec = compactDesignSpec(tokens, {});
  const full = tokensToCssVars(tokens) as unknown as Record<string, string>;

  expect(
    Object.keys(spec.componentBaseVars).some((name) =>
      /--ds-comp-border-(width|style|color)$/.test(name),
    ),
    `${label}: unused border base tokens emitted`,
  ).toBe(false);

  for (const component of spec.components) {
    const { slug } = component;
    expect(
      effectiveComponentVar(component, 'radius', spec.componentBaseVars['--ds-comp-radius']),
      `${label}: ${slug} radius drifted`,
    ).toBe(normalizeRadius(full[`--ds-${slug}-radius`]));

    const rawBorderColor = full[`--ds-${slug}-border-color`];
    const aliasMatch = rawBorderColor?.match(/^var\((--ds-[\w-]+)\)$/);
    const borderColor = aliasMatch ? (full[aliasMatch[1]] ?? rawBorderColor) : rawBorderColor;
    expect(
      effectiveComponentVar(component, 'border', spec.componentBaseVars['--ds-comp-border']),
      `${label}: ${slug} border drifted`,
    ).toBe(
      `${full[`--ds-${slug}-border-width`]} ${full[`--ds-${slug}-border-style`]} ${borderColor}`,
    );

    for (const [key, cssProp] of GEOMETRY_PROPS) {
      const fallback =
        key === 'cornerShape'
          ? (spec.componentBaseVars['--ds-comp-corner-shape'] ?? 'round')
          : key === 'clipPath'
            ? (spec.componentBaseVars['--ds-comp-clip-path'] ?? 'none')
            : key === 'shadow'
              ? (spec.componentBaseVars['--ds-comp-shadow'] ?? 'none')
              : spec.componentBaseVars[`--ds-comp-${cssProp}`];
      const expected = full[`--ds-${slug}-${cssProp}`] ?? 'none';
      expect(
        effectiveComponentVar(component, cssProp, fallback),
        `${label}: ${slug} ${key} drifted`,
      ).toBe(expected);
    }

    for (const prop of COLOR_PROPS) {
      const optional = prop === 'hover-transform' || prop.endsWith('-shadow');
      const expected = full[`--ds-${slug}-${prop}`] ?? (optional ? 'none' : undefined);
      const actual = component.vars[`--ds-${slug}-${prop}`] ?? (optional ? 'none' : undefined);
      expect(actual, `${label}: ${slug} ${prop} drifted`).toBe(expected);
    }

    for (const prop of [
      'on-bg',
      'on-text',
      'on-border',
      'on-indicator',
      'off-bg',
      'off-text',
      'off-border',
      'off-indicator',
    ]) {
      const name = `--ds-${slug}-${prop}`;
      if (STATEFUL.has(component.key)) {
        expect(component.vars[name], `${label}: ${slug} ${prop} drifted`).toBe(full[name]);
      } else {
        expect(component.vars[name], `${label}: ${slug} emitted ${prop}`).toBeUndefined();
      }
    }
  }

  expect(spec.baseVars['--ds-on-accent'], `${label}: on-accent`).toBe(full['--ds-on-accent']);
  expect(spec.aliases['--ds-kicker-text']).toBe('var(--ds-on-accent)');
  expect(spec.aliases['--ds-accent-contrast']).toBe('var(--ds-on-accent)');
  expect(spec.aliases['--ds-btn-primary-text']).toMatch(/--ds-button-primary-text/);
  expect(spec.aliases['--ds-btn-secondary-text']).toMatch(/--ds-button-secondary-text/);
}

const ZX = getPresetById('zx-spectrum');
const WABI = getPresetById('wabisabi');

const CHAMFER_TOKENS = cloneTokens(getPresetById('y2k').tokens);
CHAMFER_TOKENS.geometry.card.cornerShape = 'squircle';
CHAMFER_TOKENS.geometry.badge.cornerShape = 'chamfer';
CHAMFER_TOKENS.geometry.input.cornerShape = 'notched';

const OVERRIDDEN_TOKENS = deepMerge(ZX.tokens, {
  colors: {
    accentPrimary: '#3B82F6',
    surface: '#F8FAFC',
    textPrimary: '#0F172A',
  },
  geometry: {
    buttonSecondary: {
      radius: { tl: '2px', tr: '10px', br: '4px', bl: '14px' },
    },
  },
});

describe('token compactor and CSS compilers', () => {
  it('preserves lossless compaction across four preset shapes', () => {
    assertLossless(ZX.tokens, 'zx-spectrum');
    assertLossless(WABI.tokens, 'wabisabi');
    assertLossless(CHAMFER_TOKENS, 'chamfer-lab');
    assertLossless(OVERRIDDEN_TOKENS, 'runtime-overrides');
  });

  it('compiles deduplicated and literal-free style.css', () => {
    const css = compileStylesheet(WABI.tokens, WABI.imageTreatment, WABI.ornament, true);

    expect(css.match(/:root\s*\{/g) ?? []).toHaveLength(1);
    expect(css.match(/@media \(max-width:/g) ?? []).toHaveLength(2);
    expect(css).not.toContain('0px 0px 0px 0px');
    expect(css).not.toContain('.ds-grid-4');
    expect(css).not.toContain('.ds-stack');

    const root = rootBlock(css);
    const defined = definedVars(root);
    for (const name of referencedVars(css)) {
      expect(defined.has(name), `${name} referenced but missing from :root`).toBe(true);
    }

    const indicators = [...defined].filter((name) => name.includes('indicator'));
    for (const name of indicators) {
      expect([
        '--ds-toggle-off-indicator',
        '--ds-toggle-on-indicator',
        '--ds-alert-indicator',
      ]).toContain(name);
    }

    const bodyAfterRoot = css.replace(/:root\s*\{[\s\S]*?\n\}/, '');
    for (const name of defined) {
      if (!/-(hover|active|focus)-/.test(name)) continue;
      expect(bodyAfterRoot, `orphaned state variable ${name}`).toContain(`var(${name})`);
    }

    expect(css).toMatch(/\.ds-switch:hover/);
    expect(css).toMatch(/\.ds-switch:focus-visible/);
    expect(css).toMatch(/\.ds-switch\[data-state="on"\]/);
    expect(css).toMatch(/\.ds-switch\[data-state="off"\]/);
    expect(css).toMatch(/\.ds-switch-thumb/);
    expect(css).not.toContain('.ds-switch-indicator');
    expect(css).not.toContain('.ds-toggle:hover');

    expect(css).not.toMatch(/--ds-(card|button-primary|button-secondary|badge|input)-(on|off)-/);
    expect(css).toMatch(/\.ds-btn-primary:hover/);
    expect(css).toMatch(/\.ds-alert:focus-visible/);
    expect(css).not.toContain('translateY(2px)');
    expect(css).not.toMatch(/corner-shape:\s*round/);
    expect(css).not.toMatch(/clip-path:\s*none/);
    expect(css).not.toContain('--ds-comp-border-width');
    expect(css).toMatch(/--ds-card-bg:\s*var\(--ds-bg-surface\)/);
    expect(css).toMatch(/:focus-visible,\n\.ds-/);
  });
});
