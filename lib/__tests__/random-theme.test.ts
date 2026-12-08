import assert from 'node:assert/strict';
import test from 'node:test';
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
  assert.equal(typeof value, 'string', `${label} must be a string`);
  assert.ok(value.trim().length > 0, `${label} must not be empty`);
}

function assertGeometryComponent(preset: ThemePreset, key: (typeof COMPONENT_KEYS)[number]): void {
  const component = preset.tokens.geometry[key];
  assert.ok(component, `${preset.id}: missing ${key} geometry`);
  for (const corner of ['tl', 'tr', 'br', 'bl'] as const) {
    assertFilled(component.radius[corner], `${preset.id}: ${key}.radius.${corner}`);
  }
  assertFilled(component.shadow, `${preset.id}: ${key}.shadow`);
  assertFilled(component.borderWidth, `${preset.id}: ${key}.borderWidth`);
  assertFilled(component.borderStyle, `${preset.id}: ${key}.borderStyle`);
  assert.ok(
    component.cornerShape === 'custom' ||
      (CORNER_SHAPE_KEYS as readonly string[]).includes(component.cornerShape),
    `${preset.id}: ${key}.cornerShape invalid (${component.cornerShape})`,
  );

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
  assert.match(preset.id, /^random-/, 'generated id should use the random- prefix');
  assertFilled(preset.number, 'number');
  assertFilled(preset.name, 'name');
  assert.ok(CATEGORIES.includes(preset.category), `invalid category ${preset.category}`);
  assertFilled(preset.era, 'era');
  assertFilled(preset.kicker, 'kicker');
  assertFilled(preset.headline, 'headline');
  assertFilled(preset.subline, 'subline');
  assert.equal(preset.motifs.length, 4, 'expected exactly four motif tags');
  preset.motifs.forEach((motif, index) => assertFilled(motif, `motifs[${index}]`));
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
    assert.ok(group.length > 0, 'AI directive lists must not be empty');
    group.forEach((rule, index) => assertFilled(rule, `AI directive rule ${index}`));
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
  assert.ok(Number.isFinite(preset.tokens.texture.opacity), 'texture.opacity must be finite');
  assert.deepEqual(
    Object.keys(preset.tokens.responsive).sort(),
    ['mobile', 'tablet'],
    'responsive tokens missing',
  );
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

  assert.ok(Number.isFinite(preset.iconStyle.stroke), 'iconStyle.stroke must be finite');
  assertFilled(preset.iconStyle.glow, 'iconStyle.glow');
  assertFilled(preset.imageTreatment.cssFilter, 'imageTreatment.cssFilter');
  assertFilled(preset.imageTreatment.mixBlendMode, 'imageTreatment.mixBlendMode');
  assert.ok(Number.isFinite(preset.imageTreatment.overlayOpacity), 'overlay opacity');
  assertFilled(preset.ornament.id, 'ornament.id');
  assertFilled(preset.ornament.name, 'ornament.name');
  assertFilled(preset.ornament.placement, 'ornament.placement');
  assertFilled(preset.ornament.description, 'ornament.description');

  for (const [path, value] of flattenTokens(preset.tokens)) {
    assert.ok(value !== 'undefined' && value !== 'NaN', `token ${path} is ${value}`);
  }
}

test('generateRandomTheme returns complete, valid hybrid themes', () => {
  for (let index = 0; index < 12; index += 1) {
    const preset = generateRandomTheme(PRESETS);
    assertCompleteTheme(preset);
    const seed = parseRandomSeed(preset.id);
    assert.ok(seed, 'generated id should carry a 10-char seed');
    assert.match(seed, /^[a-z0-9]{10}$/);
  }
});

test('generateRandomTheme is deterministic for the same 10-char seed', () => {
  const seed = 'k9x4m2p7q1';
  const a = generateRandomTheme(PRESETS, undefined, seed);
  const b = generateRandomTheme(PRESETS, 'random-other', seed);
  assert.deepEqual(a, b);
  assert.equal(a.id, 'random-k9x4m2p7q1');
  assert.equal(parseRandomSeed(a.id), seed);
});

test('consecutive generations never repeat the id or source combination', () => {
  const ids = new Set<string>();
  let previousId: string | undefined;
  let previousSignature = '';
  for (let index = 0; index < 40; index += 1) {
    const preset = generateRandomTheme(PRESETS, previousId);
    assert.ok(!ids.has(preset.id), `duplicate id ${preset.id}`);
    assert.notEqual(preset.id, previousId, 'new id must differ from the previous id');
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
    assert.notEqual(signature, previousSignature, 'consecutive themes must differ');
    ids.add(preset.id);
    previousId = preset.id;
    previousSignature = signature;
  }
  assert.equal(ids.size, 40);
});

test('a generated theme compiles through all four exporters without gaps', () => {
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
      assert.ok(output.length > 0, `${name} is empty`);
      assert.ok(!output.includes('undefined'), `${name} contains undefined`);
      assert.ok(!output.includes('NaN'), `${name} contains NaN`);
    }
    assert.ok(design.includes(preset.headline), 'DESIGN.md missing headline');
    assert.ok(html.includes(preset.id), 'specimen missing preset id');
  }
});
