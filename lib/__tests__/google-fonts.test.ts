import { describe, expect, it } from 'vitest';
import { compileHtmlDocument } from '@/lib/compilers/to-html';
import { compileStylesheet } from '@/lib/compilers/to-stylesheet';
import { compileTailwind } from '@/lib/compilers/to-tailwind';
import {
  buildGoogleFontsUrl,
  extractGoogleFonts,
  GOOGLE_FONT_VAR_MAP,
  resolvePreviewFontStack,
} from '@/lib/fonts/google-fonts';
import { getPresetById, PRESETS } from '@/styles/registry';
import type { ThemeTypography } from '@/types/theme';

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

const INTERNAL_FONT_VAR = /var\(--font-(?!display\b|body\b|mono\b)[a-z0-9-]+\)/;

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

function isNamedFamily(family: string): boolean {
  const lower = family.toLowerCase();
  return !SYSTEM_FAMILIES.has(lower) && !LOCAL_FAMILIES.has(lower);
}

function stackFamilies(typography: ThemeTypography): string[] {
  return [
    ...splitStack(typography.display),
    ...splitStack(typography.body),
    ...splitStack(typography.mono),
  ];
}

describe('Google Fonts registry and export stripping', () => {
  it('resolves every named Google font in the catalog to a next/font variable', () => {
    for (const preset of PRESETS) {
      for (const family of stackFamilies(preset.tokens.typography)) {
        if (!isNamedFamily(family)) continue;
        const variable = GOOGLE_FONT_VAR_MAP[family.toLowerCase()];
        expect(variable, `${preset.id}: ${family} missing from registry`).toBeTruthy();
        const combined = [
          resolvePreviewFontStack(preset.tokens.typography.display),
          resolvePreviewFontStack(preset.tokens.typography.body),
          resolvePreviewFontStack(preset.tokens.typography.mono),
        ].join(' ');
        expect(combined, `${preset.id}: ${family} failed to resolve`).toContain(variable);
      }
    }

    expect(resolvePreviewFontStack("'Inter', 'Helvetica Neue', sans-serif")).toBe(
      "var(--font-inter), 'Helvetica Neue', sans-serif",
    );
    expect(resolvePreviewFontStack('"IBM Plex Mono", monospace')).toBe(
      'var(--font-ibm-plex-mono), monospace',
    );
    expect(resolvePreviewFontStack('Tahoma, sans-serif')).toBe('Tahoma, sans-serif');
  });

  it('deduplicates, sorts, and ignores system-only stacks', () => {
    const typography = getPresetById('y2k').tokens.typography;
    expect(extractGoogleFonts(typography)).toEqual(['IBM Plex Mono', 'Inter', 'Orbitron']);

    const systemOnly: ThemeTypography = {
      ...typography,
      display: "'Tahoma', 'Segoe UI', sans-serif",
      body: "'Courier New', monospace",
      mono: 'monospace',
    };
    expect(extractGoogleFonts(systemOnly)).toEqual([]);
    expect(buildGoogleFontsUrl([])).toBeNull();
  });

  it('emits only the preset Google fonts in exports and strips next/font variables', () => {
    const preset = getPresetById('y2k');
    const families = extractGoogleFonts(preset.tokens.typography);
    const googleFontsUrl = buildGoogleFontsUrl(families);

    expect(googleFontsUrl).toBeTruthy();
    expect(googleFontsUrl?.length ?? 0).toBeLessThan(200);
    for (const family of families) {
      expect(googleFontsUrl).toContain(family.replace(/ /g, '+'));
    }
    for (const unrelated of ['Permanent+Marker', 'UnifrakturMaguntia', 'VT323']) {
      expect(googleFontsUrl).not.toContain(unrelated);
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
      expect(output, `${label}: missing Google Fonts`).toContain('fonts.googleapis.com/css2');
      if (label === 'specimen.html') {
        expect(output.match(/fonts\.googleapis\.com\/css2/g) ?? []).toHaveLength(1);
        expect(output).not.toContain("@import url('https://fonts.googleapis.com");
      }
      for (const family of families) {
        const hasEncoded = output.includes(family.replace(/ /g, '+'));
        const hasPlain = output.includes(family);
        expect(hasEncoded || hasPlain, `${label}: missing ${family}`).toBe(true);
      }
      expect(output).not.toContain('Permanent+Marker');
      expect(output).not.toContain('UnifrakturMaguntia');
      expect(output).not.toMatch(INTERNAL_FONT_VAR);
      expect(output).not.toContain('var(--font-orbitron)');
    }
  });

  it('emits zero Google Fonts references for system-font-only presets', () => {
    const preset = getPresetById('windows-95');
    expect(extractGoogleFonts(preset.tokens.typography)).toEqual([]);
    expect(buildGoogleFontsUrl([])).toBeNull();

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
      expect(output, `${label}: embedded Google Fonts`).not.toContain('fonts.googleapis.com');
      expect(output, `${label}: embedded Google preconnect`).not.toContain('fonts.gstatic.com');
      expect(output).not.toMatch(INTERNAL_FONT_VAR);
    }
  });
});
