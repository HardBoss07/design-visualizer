import assert from 'node:assert/strict';
import test from 'node:test';
import JSZip from 'jszip';
import { deepMerge } from '@/lib/merge-tokens';
import { contrastRatio, invertPolarity, lightnessOf } from '@/lib/color-math';
import { PRESETS, getPresetById } from '@/styles/registry';
import type { ThemeTokens } from '@/types/theme';
import { compactDesignSpec } from '../compact-tokens';
import { buildExportArchive, designSystemArchiveName } from '../compactor/archive';
import { sampleDataUriById } from '../html/html-samples';
import { compileDesignMd } from '../to-design-md';
import { compileHtmlDocument } from '../to-html';
import { compileStylesheet } from '../to-stylesheet';
import { compileTailwind } from '../to-tailwind';
import { tokensToCssVars } from '../to-css-vars';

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

function normalizeRadius(value: string): string {
  const parts = value.trim().split(/\s+/);
  return parts.length === 4 && parts.every((part) => part === parts[0])
    ? parts[0]
    : parts.join(' ');
}

function clone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

function blockAfter(css: string, start: string, end: string): string {
  const from = css.indexOf(start);
  if (from < 0) return '';
  const to = css.indexOf(end, from + start.length);
  return css.slice(from, to < 0 ? undefined : to);
}

function rootBlock(css: string): string {
  const match = css.match(/:root\s*\{([\s\S]*?)\n\}/);
  return match?.[1] ?? '';
}

function themeBlock(css: string): string {
  const match = css.match(/@theme\s*\{([\s\S]*?)\n\}/);
  return match?.[1] ?? '';
}

function definedVars(block: string): Set<string> {
  return new Set([...block.matchAll(/(--[\w-]+)\s*:/g)].map((match) => match[1]));
}

function referencedVars(css: string): Set<string> {
  return new Set([...css.matchAll(/var\((--ds-[\w-]+)/g)].map((match) => match[1]));
}

function effective(
  component: { slug: string; vars: Record<string, string> },
  key: string,
  fallback: string | undefined,
): string {
  return component.vars[`--ds-${component.slug}-${key}`] ?? fallback ?? '';
}

function assertLossless(tokens: ThemeTokens, label: string): void {
  const spec = compactDesignSpec(tokens, {});
  const full = tokensToCssVars(tokens) as unknown as Record<string, string>;

  assert.ok(
    !Object.keys(spec.componentBaseVars).some((name) =>
      /--ds-comp-border-(width|style|color)$/.test(name),
    ),
    `${label}: unused border base tokens emitted`,
  );

  for (const component of spec.components) {
    const { slug } = component;
    assert.equal(
      effective(component, 'radius', spec.componentBaseVars['--ds-comp-radius']),
      normalizeRadius(full[`--ds-${slug}-radius`]),
      `${label}: ${slug} radius drifted`,
    );
    const rawBorderColor = full[`--ds-${slug}-border-color`];
    const aliasMatch = rawBorderColor?.match(/^var\((--ds-[\w-]+)\)$/);
    const borderColor = aliasMatch ? (full[aliasMatch[1]] ?? rawBorderColor) : rawBorderColor;
    assert.equal(
      effective(component, 'border', spec.componentBaseVars['--ds-comp-border']),
      `${full[`--ds-${slug}-border-width`]} ${full[`--ds-${slug}-border-style`]} ${borderColor}`,
      `${label}: ${slug} border drifted`,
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
      assert.equal(
        effective(component, cssProp, fallback),
        expected,
        `${label}: ${slug} ${key} drifted`,
      );
    }
    for (const prop of COLOR_PROPS) {
      const optional = prop === 'hover-transform' || prop.endsWith('-shadow');
      const expected = full[`--ds-${slug}-${prop}`] ?? (optional ? 'none' : undefined);
      const actual = component.vars[`--ds-${slug}-${prop}`] ?? (optional ? 'none' : undefined);
      assert.equal(actual, expected, `${label}: ${slug} ${prop} drifted`);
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
        assert.equal(component.vars[name], full[name], `${label}: ${slug} ${prop} drifted`);
      } else {
        assert.equal(component.vars[name], undefined, `${label}: ${slug} emitted ${prop}`);
      }
    }
  }

  assert.equal(spec.baseVars['--ds-on-accent'], full['--ds-on-accent'], `${label}: on-accent`);
  assert.equal(spec.aliases['--ds-kicker-text'], 'var(--ds-on-accent)');
  assert.equal(spec.aliases['--ds-accent-contrast'], 'var(--ds-on-accent)');
  assert.match(spec.aliases['--ds-btn-primary-text'], /--ds-button-primary-text/);
  assert.match(spec.aliases['--ds-btn-secondary-text'], /--ds-button-secondary-text/);
}

const ZX = getPresetById('zx-spectrum');
const WABI = getPresetById('wabisabi');

const CHAMFER_TOKENS = clone(getPresetById('y2k').tokens);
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

test('lossless compaction across four preset shapes', () => {
  assertLossless(ZX.tokens, 'zx-spectrum');
  assertLossless(WABI.tokens, 'wabisabi');
  assertLossless(CHAMFER_TOKENS, 'chamfer-lab');
  assertLossless(OVERRIDDEN_TOKENS, 'runtime-overrides');
});

test('style.css is deduplicated and literal-free', () => {
  const css = compileStylesheet(WABI.tokens, WABI.imageTreatment, WABI.ornament, true);

  assert.equal((css.match(/:root\s*\{/g) ?? []).length, 1, 'expected exactly one :root block');
  assert.equal(
    (css.match(/@media \(max-width:/g) ?? []).length,
    2,
    'expected one block per breakpoint',
  );
  assert.ok(!css.includes('0px 0px 0px 0px'), 'hardcoded zero radius shorthand');

  assert.ok(!css.includes('.ds-grid-4'), 'dead .ds-grid-4 selector remains');
  assert.ok(!css.includes('.ds-stack'), 'dead .ds-stack selector remains');

  const root = rootBlock(css);
  const defined = definedVars(root);
  for (const name of referencedVars(css)) {
    assert.ok(defined.has(name), `${name} referenced but missing from :root`);
  }

  const indicators = [...defined].filter((name) => name.includes('indicator'));
  for (const name of indicators) {
    assert.ok(
      ['--ds-toggle-off-indicator', '--ds-toggle-on-indicator', '--ds-alert-indicator'].includes(
        name,
      ),
      `dead indicator ${name}`,
    );
  }
  const bodyAfterRoot = css.replace(/:root\s*\{[\s\S]*?\n\}/, '');
  for (const name of defined) {
    if (!/-(hover|active|focus)-/.test(name)) continue;
    assert.ok(bodyAfterRoot.includes(`var(${name})`), `orphaned state variable ${name}`);
  }

  assert.match(css, /\.ds-switch:hover/);
  assert.match(css, /\.ds-switch:focus-visible/);
  assert.match(css, /\.ds-switch\[data-state="on"\]/);
  assert.match(css, /\.ds-switch\[data-state="off"\]/);
  assert.match(css, /\.ds-switch-thumb/);
  assert.ok(!css.includes('.ds-switch-indicator'), 'old switch indicator selector remains');
  assert.ok(!css.includes('.ds-toggle:hover'), 'switch hover still targets .ds-toggle');

  assert.ok(!/--ds-(card|button-primary|button-secondary|badge|input)-(on|off)-/.test(css));
  assert.match(css, /\.ds-btn-primary:hover/);
  assert.match(css, /\.ds-alert:focus-visible/);
  assert.ok(!css.includes('translateY(2px)'), 'conflicting active transform remains');
  assert.ok(!/corner-shape:\s*round/.test(css));
  assert.ok(!/clip-path:\s*none/.test(css));
  assert.ok(!css.includes('--ds-comp-border-width'));
  assert.match(css, /--ds-card-bg:\s*var\(--ds-bg-surface\)/);
  assert.match(css, /:focus-visible,\n\.ds-/);
});

test('theme.css uses compacted @theme tokens without duplicate utilities', () => {
  const css = compileTailwind(WABI.tokens, WABI.ornament, true);

  assert.equal((css.match(/@theme\s*\{/g) ?? []).length, 1);
  assert.equal((css.match(/:root\s*\{/g) ?? []).length, 1);
  assert.ok(!css.includes('0px 0px 0px 0px'));
  assert.ok(!/--ds-(card|button-primary|button-secondary|badge|input)-(on|off)-/.test(css));

  const themeTokenBlock = themeBlock(css);
  assert.ok(!themeTokenBlock.includes('--ds-'), 'custom properties leaked into @theme');
  assert.ok(!css.includes('--ds-comp-border-width'));
  assert.ok(!css.includes('--ds-comp-border-style'));
  assert.ok(!css.includes('--ds-comp-border-color'));

  const sharedHex = (first: string, second: string): string[] => {
    const a = new Set(
      [...first.matchAll(/#[0-9a-f]{3,8}/gi)].map((match) => match[0].toLowerCase()),
    );
    const b = new Set(
      [...second.matchAll(/#[0-9a-f]{3,8}/gi)].map((match) => match[0].toLowerCase()),
    );
    return [...a].filter((value) => b.has(value));
  };
  assert.deepEqual(sharedHex(themeTokenBlock, rootBlock(css)), [], 'raw hex repeated in :root');

  assert.ok(!css.includes('.dv-navbar'), 'duplicated navbar chrome in theme.css');
  assert.ok(!css.includes('.dv-footer'), 'duplicated footer chrome in theme.css');
  assert.ok(!css.includes('.dv-ornament'), 'duplicated ornament chrome in theme.css');

  const switchUtility = blockAfter(css, '@utility ds-switch {', '\n@utility ');
  for (const state of ['&:hover', '&:focus-visible', "&[data-state='on']", "&[data-state='off']"]) {
    assert.ok(switchUtility.includes(state), `ds-switch utility lost ${state}`);
  }
  assert.ok(switchUtility.includes('& .ds-switch-thumb'), 'ds-switch thumb styles missing');
  assert.ok(
    switchUtility.includes("&[data-state='on'] .ds-switch-thumb"),
    'ds-switch thumb on-state missing',
  );

  for (const util of [
    'ds-surface',
    'ds-btn-primary',
    'ds-btn-secondary',
    'ds-badge',
    'ds-input',
    'ds-tab',
    'ds-switch',
    'ds-alert',
  ]) {
    const pattern = new RegExp(`@utility ${util} \\{`, 'g');
    assert.equal((css.match(pattern) ?? []).length, 1, `duplicate @utility ${util}`);
  }

  assert.match(css, /border:\s*var\(--border-comp\)/);
  assert.match(css, /var\(--radius-(comp|card|input|badge|button-primary)\)/);
  assert.ok(!/corner-shape:\s*round/.test(css));
  assert.ok(!/clip-path:\s*none/.test(css));
});

test('customizer overrides still emit in style.css and theme.css', () => {
  const tokens = deepMerge(ZX.tokens, {
    geometry: {
      card: { radius: { tl: '14px', tr: '14px', br: '14px', bl: '14px' } },
      buttonPrimary: { states: { defaultState: { bg: '#123456' } } },
    },
  });

  const style = compileStylesheet(tokens, ZX.imageTreatment, ZX.ornament, true);
  assert.match(style, /--ds-card-radius:\s*14px/);
  assert.match(style, /border-radius:\s*var\(--ds-card-radius\)/);
  assert.match(style, /--ds-button-primary-bg:\s*#123456/);
  assert.match(style, /background-color:\s*var\(--ds-button-primary-bg\)/);

  const theme = compileTailwind(tokens, ZX.ornament, true);
  assert.match(theme, /--radius-card:\s*14px/);
  assert.match(theme, /border-radius:\s*var\(--radius-card\)/);
  assert.match(theme, /background-color:\s*#123456/);
});

test('DESIGN.md groups shared geometry and only emits applicable notes', () => {
  const uniform = compileDesignMd({ preset: ZX, tokens: ZX.tokens });
  assert.match(uniform, /All Components \(/);
  assert.ok(!uniform.includes('\nAsymmetric corners are active'));

  const asymmetric = compileDesignMd({ preset: WABI, tokens: WABI.tokens });
  assert.ok(!asymmetric.includes('All Components ('));
  assert.match(asymmetric, /Asymmetric corners are active/);

  const shaped = compileDesignMd({
    preset: { ...WABI, tokens: CHAMFER_TOKENS },
    tokens: CHAMFER_TOKENS,
  });
  assert.match(shaped, /squircle/);
  assert.match(shaped, /clip-path/);
  assert.match(shaped, /Token Architecture/);
});

test('specimen.html embeds one stylesheet and one copy of each sample URI', () => {
  const html = compileHtmlDocument({
    preset: ZX,
    tokens: ZX.tokens,
    polarity: ZX.polarity,
    ornamentsEnabled: true,
    activeSampleUrl: '/samples/geometric-architecture.svg',
  });

  assert.equal((html.match(/:root\s*\{/g) ?? []).length, 1);
  assert.equal((html.match(/<style>/g) ?? []).length, 1, 'duplicate ornament style block');
  assert.ok(html.includes('/*!'), 'embedded style.css missing author banner');
  assert.match(html, /Design Visualizer - Token Stylesheet/);
  assert.ok(!html.includes('<style>.dv-ornament'));
  assert.ok(!html.includes('0px 0px 0px 0px'));
  assert.match(html, /data-sample-id=/);
  assert.ok(
    !/class="ds-media-overlay"[^>]*style=/.test(html),
    'media overlay still carries an inline shader style',
  );
  assert.ok(
    !html.includes('<rect x="2" y="2" width="20" height="20"'),
    'glyph square frame is still repeated in every SVG',
  );

  for (const [id, uri] of Object.entries(sampleDataUriById())) {
    assert.equal(html.split(uri).length - 1, 1, `sample ${id} URI repeated`);
  }
});

test('theme.css stays under the size budget', () => {
  const theme = compileTailwind(ZX.tokens, ZX.ornament, true);
  assert.ok(theme.split('\n').length < 500, 'theme.css exceeds 500 lines');
  assert.ok(Buffer.byteLength(theme, 'utf8') < 14 * 1024, 'theme.css exceeds 14 KB');
});

test('style.css and theme.css start with the author/project/license banner', () => {
  const style = compileStylesheet(ZX.tokens, ZX.imageTreatment, ZX.ornament, true);
  const theme = compileTailwind(ZX.tokens, ZX.ornament, true);

  for (const [label, css] of [
    ['style.css', style],
    ['theme.css', theme],
  ] as const) {
    assert.ok(css.startsWith('/*!'), `${label} does not start with a banner comment`);
    const header = css.slice(0, css.indexOf('*/') + 2);
    assert.match(header, /m4tt3o\.dev/, `${label} banner missing author site`);
    assert.match(header, /github\.com\/HardBoss07/, `${label} banner missing GitHub profile`);
    assert.match(
      header,
      /github\.com\/HardBoss07\/design-visualizer/,
      `${label} banner missing repository`,
    );
    assert.match(header, /MIT License/, `${label} banner missing license`);
  }
});

test('exported HTML footer uses real links and no dead anchors', () => {
  const html = compileHtmlDocument({
    preset: ZX,
    tokens: ZX.tokens,
    polarity: ZX.polarity,
    ornamentsEnabled: true,
    activeSampleUrl: '/samples/geometric-architecture.svg',
  });
  const start = html.indexOf('<footer class="dv-footer"');
  const end = html.indexOf('</footer>', start);
  const footer = html.slice(start, end);

  for (const href of [
    'https://m4tt3o.dev',
    'https://m4tt3o.dev/contact',
    'https://github.com/HardBoss07',
    'https://github.com/HardBoss07/design-visualizer',
    'https://github.com/HardBoss07/design-visualizer/tree/main/lib/compilers',
    'https://github.com/HardBoss07/design-visualizer/blob/main/LICENSE',
    'https://github.com/HardBoss07/design-visualizer/blob/main/types/theme.ts',
  ]) {
    assert.ok(footer.includes(`href="${href}"`), `footer missing link ${href}`);
  }
  assert.ok(!footer.includes('href="#"'), 'footer contains a dead # link');
  assert.match(footer, /target="_blank"/);
  assert.match(footer, /rel="noopener noreferrer"/);
  assert.match(
    html,
    /<meta name="author" content="Matteo Bosshard \(m4tt3o\) - https:\/\/m4tt3o\.dev" \/>/,
  );
});

test('polarity inversion keeps AA contrast across all presets', () => {
  for (const preset of PRESETS) {
    for (const target of ['light', 'dark'] as const) {
      const tokens = invertPolarity(preset.tokens, target);
      const onPage = contrastRatio(tokens.colors.textPrimary, tokens.colors.page);
      const onSurface = contrastRatio(tokens.colors.textPrimary, tokens.colors.surface);
      assert.ok(onPage >= 4.5, `${preset.id} (${target}) text/page contrast ${onPage.toFixed(2)}`);
      assert.ok(
        onSurface >= 4.5,
        `${preset.id} (${target}) text/surface contrast ${onSurface.toFixed(2)}`,
      );
      if (target === 'dark') {
        assert.ok(
          lightnessOf(tokens.colors.surface) < 0.5,
          `${preset.id} kept a light surface in dark mode`,
        );
      }
    }
  }

  for (const id of ['cassette', 'tactile']) {
    const preset = getPresetById(id);
    const dark = invertPolarity(preset.tokens, 'dark');
    assert.ok(lightnessOf(dark.colors.surface) < 0.5, `${id} dark surface is not dark`);
    assert.ok(
      lightnessOf(dark.geometry.card.states.defaultState.bg) < 0.5,
      `${id} card state bg did not invert`,
    );
    assert.ok(
      contrastRatio(dark.colors.textPrimary, dark.geometry.card.states.defaultState.bg) >= 4.5,
      `${id} card state ink is unreadable`,
    );
  }
});

test('dual-polarity exports emit light, dark and system switching rules', () => {
  const preset = getPresetById('cassette');
  const style = compileStylesheet(
    preset.tokens,
    preset.imageTreatment,
    preset.ornament,
    true,
    true,
  );
  assert.match(style, /:root\s*\{\n\s*color-scheme: light;/);
  assert.match(style, /@media \(prefers-color-scheme: dark\)/);
  assert.match(style, /:root:not\(\[data-theme="light"\]\):not\(\.light\)/);
  assert.match(style, /:root\[data-theme="dark"\], :root\.dark/);
  assert.match(style, /color-scheme: dark;/);
  assert.match(style, /--ds-bg-surface:\s*#[0-9a-f]{6}/i);

  const theme = compileTailwind(preset.tokens, preset.ornament, true, true);
  assert.match(theme, /@custom-variant dark/);
  assert.match(theme, /@media \(prefers-color-scheme: dark\)/);
  assert.match(theme, /:root\[data-theme="dark"\], :root\.dark/);
  assert.match(theme, /--color-ds-surface:\s*#[0-9a-f]{6}/i);

  const design = compileDesignMd({
    preset,
    tokens: preset.tokens,
    includeBothPolarities: true,
  });
  assert.match(design, /\| Token \| Light \| Dark \|/);
  assert.match(design, /Polarity Switching Contract/);
  assert.match(design, /prefers-color-scheme: dark/);

  const html = compileHtmlDocument({
    preset,
    tokens: preset.tokens,
    polarity: preset.polarity,
    ornamentsEnabled: true,
    activeSampleUrl: '/samples/geometric-architecture.svg',
    includeBothPolarities: true,
  });
  assert.match(html, /data-theme-toggle/);
  assert.match(html, /@media \(prefers-color-scheme: dark\)/);
  assert.match(html, /setAttribute\('data-theme'/);
});

test('zip archive contains all four non-empty exports', async () => {
  const files = [
    { name: 'DESIGN.md', content: compileDesignMd({ preset: ZX, tokens: ZX.tokens }) },
    {
      name: 'style.css',
      content: compileStylesheet(ZX.tokens, ZX.imageTreatment, ZX.ornament, true),
    },
    { name: 'theme.css', content: compileTailwind(ZX.tokens, ZX.ornament, true) },
    {
      name: `${ZX.id}-specimen.html`,
      content: compileHtmlDocument({
        preset: ZX,
        tokens: ZX.tokens,
        polarity: ZX.polarity,
        ornamentsEnabled: true,
        activeSampleUrl: '/samples/geometric-architecture.svg',
      }),
    },
  ];
  const blob = await buildExportArchive(files);
  const bytes = new Uint8Array(await blob.arrayBuffer());
  const loaded = await JSZip.loadAsync(bytes);

  for (const file of files) {
    const entry = loaded.file(file.name);
    assert.ok(entry, `missing ${file.name}`);
    const content = await entry.async('string');
    assert.ok(content.length > 0, `${file.name} is empty`);
  }
  assert.equal(designSystemArchiveName(ZX.id), `${ZX.id}-design-system.zip`);
});
