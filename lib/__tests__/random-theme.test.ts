import { describe, expect, it } from 'vitest';
import { compileDesignMd } from '@/lib/compilers/to-design-md';
import { compileHtmlDocument } from '@/lib/compilers/to-html';
import { compileStylesheet } from '@/lib/compilers/to-stylesheet';
import { compileTailwind } from '@/lib/compilers/to-tailwind';
import { flattenTokens } from '@/lib/merge-tokens';
import { generateRandomTheme, parseRandomSeed } from '@/lib/random-theme';
import { DEFAULT_SAMPLE_URL } from '@/lib/samples';
import { PRESETS } from '@/styles/registry';
import type { ThemePreset } from '@/types/theme';
import { CATEGORIES, COMPONENT_KEYS, CORNER_SHAPE_KEYS } from '@/types/theme';

function assertFilled(value: string, label: string): void {
  expect(typeof value, `${label} must be a string`).toBe('string');
  expect(value.trim().length, `${label} must not be empty`).toBeGreaterThan(0);
}

function assertGeometryComponent(preset: ThemePreset, key: (typeof COMPONENT_KEYS)[number]): void {
  const component = preset.tokens.geometry[key];
  expect(component, `${preset.id}: missing ${key} geometry`).toBeTruthy();
  for (const corner of ['tl', 'tr', 'br', 'bl'] as const) {
    assertFilled(component.radius[corner], `${preset.id}: ${key}.radius.${corner}`);
  }
  assertFilled(component.shadow, `${preset.id}: ${key}.shadow`);
  assertFilled(component.borderWidth, `${preset.id}: ${key}.borderWidth`);
  assertFilled(component.borderStyle, `${preset.id}: ${key}.borderStyle`);
  expect(
    component.cornerShape === 'custom' ||
      (CORNER_SHAPE_KEYS as readonly string[]).includes(component.cornerShape),
    `${preset.id}: ${key}.cornerShape invalid (${component.cornerShape})`,
  ).toBe(true);

  const { states } = component;
  for (const fill of [states.defaultState, states.onState, states.offState]) {
    assertFilled(fill.bg, `${preset.id}: ${key} state bg`);
    assertFilled(fill.text, `${preset.id}: ${key} state text`);
    assertFilled(fill.border, `${preset.id}: ${key} state border`);
    assertFilled(fill.indicator, `${preset.id}: ${key} state indicator`);
  }
  for (const state of [states.hover, states.active]) {
    assertFilled(
      state.bg,
      `${preset.id}: ${key} ${state === states.hover ? 'hover' : 'active'} bg`,
    );
    assertFilled(state.text, `${preset.id}: ${key} state text`);
    assertFilled(state.border, `${preset.id}: ${key} state border`);
    assertFilled(state.shadow, `${preset.id}: ${key} state shadow`);
  }
  assertFilled(states.focusRing.color, `${preset.id}: ${key} focus color`);
  assertFilled(states.focusRing.width, `${preset.id}: ${key} focus width`);
  assertFilled(states.focusRing.offset, `${preset.id}: ${key} focus offset`);
}

function assertCompleteTheme(preset: ThemePreset): void {
  assertFilled(preset.id, 'id');
  expect(preset.id).toMatch(/^random-/);
  assertFilled(preset.number, 'number');
  assertFilled(preset.name, 'name');
  expect(CATEGORIES).toContain(preset.category);
  assertFilled(preset.era, 'era');
  assertFilled(preset.kicker, 'kicker');
  assertFilled(preset.headline, 'headline');
  assertFilled(preset.subline, 'subline');
  expect(preset.motifs).toHaveLength(4);
  for (const [index, motif] of preset.motifs.entries()) {
    assertFilled(motif, `motifs[${index}]`);
  }
  assertFilled(preset.editorial.kicker, 'editorial.kicker');
  assertFilled(preset.editorial.title, 'editorial.title');
  assertFilled(preset.editorial.excerpt, 'editorial.excerpt');
  assertFilled(preset.fontsLabel, 'fontsLabel');
  assertFilled(preset.rulesLabel, 'rulesLabel');
  assertFilled(preset.aiDirectives.vibe, 'aiDirectives.vibe');
  assertFilled(preset.aiDirectives.iconography, 'aiDirectives.iconography');
  for (const group of [
    preset.aiDirectives.layoutRules,
    preset.aiDirectives.doRules,
    preset.aiDirectives.dontRules,
  ]) {
    expect(group.length).toBeGreaterThan(0);
    for (const [index, rule] of group.entries()) {
      assertFilled(rule, `AI directive rule ${index}`);
    }
  }

  for (const [name, value] of Object.entries(preset.tokens.colors)) {
    assertFilled(value, `colors.${name}`);
  }
  assertFilled(preset.tokens.typography.display, 'typography.display');
  assertFilled(preset.tokens.typography.body, 'typography.body');
  assertFilled(preset.tokens.typography.mono, 'typography.mono');
  assertFilled(preset.tokens.typography.headlineTracking, 'typography.headlineTracking');
  assertFilled(preset.tokens.typography.headlineWeight, 'typography.headlineWeight');
  assertFilled(preset.tokens.typography.transitionSpeed, 'typography.transitionSpeed');
  assertFilled(preset.tokens.radiusScale.sm, 'radiusScale.sm');
  assertFilled(preset.tokens.radiusScale.md, 'radiusScale.md');
  assertFilled(preset.tokens.radiusScale.lg, 'radiusScale.lg');
  expect(Number.isFinite(preset.tokens.texture.opacity)).toBe(true);
  expect(Object.keys(preset.tokens.responsive).sort()).toEqual(['mobile', 'tablet']);
  for (const breakpoint of [preset.tokens.responsive.tablet, preset.tokens.responsive.mobile]) {
    assertFilled(breakpoint.maxWidth, 'responsive.maxWidth');
    assertFilled(breakpoint.containerMaxWidth, 'responsive.containerMaxWidth');
    assertFilled(breakpoint.containerPadding, 'responsive.containerPadding');
    assertFilled(breakpoint.displaySize, 'responsive.displaySize');
    assertFilled(breakpoint.headingSize, 'responsive.headingSize');
    assertFilled(breakpoint.bodySize, 'responsive.bodySize');
    assertFilled(breakpoint.surfacePadding, 'responsive.surfacePadding');
    assertFilled(breakpoint.touchTarget, 'responsive.touchTarget');
  }
  for (const key of COMPONENT_KEYS) assertGeometryComponent(preset, key);

  expect(Number.isFinite(preset.iconStyle.stroke)).toBe(true);
  assertFilled(preset.iconStyle.glow, 'iconStyle.glow');
  assertFilled(preset.imageTreatment.cssFilter, 'imageTreatment.cssFilter');
  assertFilled(preset.imageTreatment.mixBlendMode, 'imageTreatment.mixBlendMode');
  expect(Number.isFinite(preset.imageTreatment.overlayOpacity)).toBe(true);
  assertFilled(preset.ornament.id, 'ornament.id');
  assertFilled(preset.ornament.name, 'ornament.name');
  assertFilled(preset.ornament.placement, 'ornament.placement');
  assertFilled(preset.ornament.description, 'ornament.description');

  for (const [path, value] of flattenTokens(preset.tokens)) {
    expect(value, `token ${path} is ${value}`).not.toBe('undefined');
    expect(value, `token ${path} is ${value}`).not.toBe('NaN');
  }
}

describe('hybrid random theme synthesizer', () => {
  it('returns complete, valid hybrid themes', () => {
    for (let index = 0; index < 12; index += 1) {
      const preset = generateRandomTheme(PRESETS);
      assertCompleteTheme(preset);
      const seed = parseRandomSeed(preset.id);
      expect(seed).toBeTruthy();
      expect(seed).toMatch(/^[a-z0-9]{10}$/);
    }
  });

  it('is deterministic for the same 10-char seed', () => {
    const seed = 'k9x4m2p7q1';
    const first = generateRandomTheme(PRESETS, undefined, seed);
    const second = generateRandomTheme(PRESETS, 'random-other', seed);
    expect(first).toEqual(second);
    expect(first.id).toBe('random-k9x4m2p7q1');
    expect(parseRandomSeed(first.id)).toBe(seed);
  });

  it('never repeats the id or source combination on consecutive generations', () => {
    const ids = new Set<string>();
    let previousId: string | undefined;
    let previousSignature = '';
    for (let index = 0; index < 40; index += 1) {
      const preset = generateRandomTheme(PRESETS, previousId);
      expect(ids.has(preset.id), `duplicate id ${preset.id}`).toBe(false);
      expect(preset.id).not.toBe(previousId);
      assertCompleteTheme(preset);
      const signature = JSON.stringify({
        name: preset.name,
        era: preset.era,
        kicker: preset.kicker,
        headline: preset.headline,
        motifs: preset.motifs,
        colors: preset.tokens.colors,
        typography: preset.tokens.typography,
        geometry: preset.tokens.geometry,
        texture: preset.tokens.texture,
      });
      expect(signature).not.toBe(previousSignature);
      ids.add(preset.id);
      previousId = preset.id;
      previousSignature = signature;
    }
    expect(ids.size).toBe(40);
  });

  it('compiles generated themes through all four exporters without gaps', () => {
    for (let index = 0; index < 5; index += 1) {
      const preset = generateRandomTheme(PRESETS);
      const tokens = preset.tokens;

      const design = compileDesignMd({ preset, tokens });
      const stylesheet = compileStylesheet(tokens, preset.imageTreatment, preset.ornament, true);
      const tailwind = compileTailwind(tokens, preset.ornament, true);
      const html = compileHtmlDocument({
        preset,
        tokens,
        polarity: preset.polarity,
        ornamentsEnabled: true,
        activeSampleUrl: DEFAULT_SAMPLE_URL,
      });

      for (const [name, output] of [
        ['DESIGN.md', design],
        ['style.css', stylesheet],
        ['theme.css', tailwind],
        ['specimen.html', html],
      ] as const) {
        expect(output.length, `${name} is empty`).toBeGreaterThan(0);
        expect(output, `${name} contains undefined`).not.toContain('undefined');
        expect(output, `${name} contains NaN`).not.toContain('NaN');
      }
      expect(design).toContain(preset.headline);
      expect(html).toContain(preset.id);
    }
  });
});
