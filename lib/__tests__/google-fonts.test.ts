import assert from 'node:assert/strict';
import test from 'node:test';
import { PRESETS, getPresetById } from '@/styles/registry';
import type { ThemeTypography } from '@/types/theme';
import {
  buildGoogleFontsUrl,
  extractGoogleFonts,
  GOOGLE_FONT_VAR_MAP,
  resolvePreviewFontStack,
} from '@/lib/fonts/google-fonts';
import { compileHtmlDocument } from '@/lib/compilers/to-html';
import { compileStylesheet } from '@/lib/compilers/to-stylesheet';
import { compileTailwind } from '@/lib/compilers/to-tailwind';

function splitStack(stack: string): string[] {
  return stack
    .split(',')
    .map((segment) =>
      segment
        .trim()
        .replace(/^['"]|['"]$/g, '')
        .trim(),
    )
    .filter(Boolean);
}

const SYSTEM_FAMILIES = new Set([
  'sans-serif',
  'serif',
  'monospace',
  'cursive',
  'fantasy',
  'system-ui',
  'ui-sans-serif',
  'ui-serif',
  'ui-monospace',
  'ui-rounded',
  'emoji',
  'math',
  'fangsong',
  '-apple-system',
  'blinkmacsystemfont',
  'segoe ui',
  'segoe ui variable',
  'helvetica',
  'helvetica neue',
  'arial',
  'arial black',
  'arial narrow',
  'courier',
  'courier new',
  'georgia',
  'times',
  'times new roman',
  'verdana',
  'tahoma',
  'trebuchet ms',
  'geneva',
  'lucida console',
  'lucida grande',
  'monaco',
  'consolas',
  'menlo',
  'impact',
  'comic sans ms',
  'ms sans serif',
  'palatino',
  'garamond',
  'bookman',
  'liberation mono',
  'liberation sans',
  'sf mono',
  'sfmono-regular',
  'sf pro display',
  'sf pro text',
]);

/** Proprietary or locally bundled families that are intentionally not on Google Fonts. */
const LOCAL_FAMILIES = new Set([
  '72',
  'adobe clean',
  'avenir next',
  'charlie display',
  'charlie text',
  'cooper black',
  'frutiger',
  'gill sans',
  'microsoft yahei',
  'nimbus sans',
  'nokia sans',
  'ocr b',
  'pingfang sc',
  'salesforce sans',
  'siemens sans',
]);

function isNamedFamily(family: string): boolean {
  const lower = family.toLowerCase();
  return !SYSTEM_FAMILIES.has(lower) && !LOCAL_FAMILIES.has(lower);
}

function stackFamilies(typography: ThemeTypography): string[] {
  const families: string[] = [];
  for (const stack of [typography.display, typography.body, typography.mono]) {
    families.push(...splitStack(stack));
  }
  return families;
}

const INTERNAL_FONT_VAR = /var\(--font-(?!display\b|body\b|mono\b)[a-z0-9-]+\)/;

test('every named Google font in the catalog resolves to a next/font variable', () => {
  for (const preset of PRESETS) {
    for (const family of stackFamilies(preset.tokens.typography)) {
      if (!isNamedFamily(family)) continue;
      const variable = GOOGLE_FONT_VAR_MAP[family.toLowerCase()];
      assert.ok(variable, `${preset.id}: ${family} is missing from the Google font registry`);
      const resolved = resolvePreviewFontStack(preset.tokens.typography.display);
      assert.ok(
        resolved.includes(variable) ||
          resolvePreviewFontStack(preset.tokens.typography.body).includes(variable) ||
          resolvePreviewFontStack(preset.tokens.typography.mono).includes(variable),
        `${preset.id}: ${family} does not resolve to ${variable}`,
      );
    }
  }

  assert.deepEqual(
    resolvePreviewFontStack("'Inter', 'Helvetica Neue', sans-serif"),
    "var(--font-inter), 'Helvetica Neue', sans-serif",
  );
  assert.deepEqual(
    resolvePreviewFontStack('"IBM Plex Mono", monospace'),
    'var(--font-ibm-plex-mono), monospace',
  );
  assert.deepEqual(resolvePreviewFontStack('Tahoma, sans-serif'), 'Tahoma, sans-serif');
});

test('extractGoogleFonts deduplicates, sorts and ignores system-only stacks', () => {
  const typography = getPresetById('y2k').tokens.typography;
  assert.deepEqual(extractGoogleFonts(typography), ['IBM Plex Mono', 'Inter', 'Orbitron']);

  const systemOnly: ThemeTypography = {
    ...typography,
    display: "'Tahoma', 'Segoe UI', sans-serif",
    body: "'Courier New', monospace",
    mono: 'monospace',
  };
  assert.deepEqual(extractGoogleFonts(systemOnly), []);
  assert.equal(buildGoogleFontsUrl([]), null);
});

test('Google-font exports include only the preset fonts and no next/font variables', () => {
  const preset = getPresetById('y2k');
  const families = extractGoogleFonts(preset.tokens.typography);
  const googleFontsUrl = buildGoogleFontsUrl(families);

  assert.ok(googleFontsUrl);
  assert.ok(googleFontsUrl.length < 200, `Google Fonts URL should stay compact: ${googleFontsUrl}`);
  for (const family of families) {
    assert.ok(googleFontsUrl.includes(family.replace(/ /g, '+')), `URL missing ${family}`);
  }
  for (const unrelated of ['Permanent+Marker', 'UnifrakturMaguntia', 'VT323']) {
    assert.ok(!googleFontsUrl.includes(unrelated), `URL leaked unrelated font ${unrelated}`);
  }

  const style = compileStylesheet(
    preset.tokens,
    preset.imageTreatment,
    preset.ornament,
    true,
    false,
  );
  const theme = compileTailwind(preset.tokens, preset.ornament, true, false);
  const html = compileHtmlDocument({
    preset,
    tokens: preset.tokens,
    polarity: preset.polarity,
    ornamentsEnabled: true,
    activeSampleUrl: '/samples/geometric-architecture.svg',
  });

  for (const [label, output] of [
    ['style.css', style],
    ['theme.css', theme],
    ['specimen.html', html],
  ] as const) {
    assert.ok(
      output.includes('fonts.googleapis.com/css2'),
      `${label}: missing Google Fonts reference`,
    );
    if (label === 'specimen.html') {
      assert.equal(
        (output.match(/fonts\.googleapis\.com\/css2/g) ?? []).length,
        1,
        'specimen.html must reference Google Fonts once, not via both link and @import',
      );
      assert.ok(
        !output.includes("@import url('https://fonts.googleapis.com"),
        'specimen.html must not duplicate the font import inside the embedded stylesheet',
      );
    }
    for (const family of families) {
      assert.ok(
        output.includes(family.replace(/ /g, '+')) || output.includes(family),
        `${label}: missing ${family}`,
      );
    }
    assert.ok(!output.includes('Permanent+Marker'), `${label}: leaked unrelated Google font`);
    assert.ok(!output.includes('UnifrakturMaguntia'), `${label}: leaked unrelated Google font`);
    assert.ok(!INTERNAL_FONT_VAR.test(output), `${label}: leaked a next/font variable`);
    assert.ok(!output.includes('var(--font-orbitron)'), `${label}: leaked preview font variable`);
  }
});

test('system-font-only presets emit zero Google Fonts references', () => {
  const preset = getPresetById('windows-95');
  assert.deepEqual(extractGoogleFonts(preset.tokens.typography), []);
  assert.equal(buildGoogleFontsUrl([]), null);

  const style = compileStylesheet(
    preset.tokens,
    preset.imageTreatment,
    preset.ornament,
    true,
    false,
  );
  const theme = compileTailwind(preset.tokens, preset.ornament, true, false);
  const html = compileHtmlDocument({
    preset,
    tokens: preset.tokens,
    polarity: preset.polarity,
    ornamentsEnabled: true,
    activeSampleUrl: '/samples/geometric-architecture.svg',
  });

  for (const [label, output] of [
    ['style.css', style],
    ['theme.css', theme],
    ['specimen.html', html],
  ] as const) {
    assert.ok(
      !output.includes('fonts.googleapis.com'),
      `${label}: system preset must not embed Google Fonts`,
    );
    assert.ok(
      !output.includes('fonts.gstatic.com'),
      `${label}: system preset must not preconnect to Google Fonts`,
    );
    assert.ok(!INTERNAL_FONT_VAR.test(output), `${label}: leaked a next/font variable`);
  }
});
