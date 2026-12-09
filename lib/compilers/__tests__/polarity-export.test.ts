import JSZip from 'jszip';
import { describe, expect, it } from 'vitest';
import { contrastRatio, invertPolarity, lightnessOf } from '@/lib/color-math';
import { getPresetById, PRESETS } from '@/styles/registry';
import { buildExportArchive, designSystemArchiveName } from '../compactor/archive';
import { compileDesignMd } from '../to-design-md';
import { compileHtmlDocument } from '../to-html';
import { compileStylesheet } from '../to-stylesheet';
import { compileTailwind } from '../to-tailwind';

const ZX = getPresetById('zx-spectrum');

describe('dual-polarity exports and archive packaging', () => {
  it('keeps AA contrast across all presets when inverting polarity', () => {
    for (const preset of PRESETS) {
      for (const target of ['light', 'dark'] as const) {
        const tokens = invertPolarity(preset.tokens, target);
        const onPage = contrastRatio(tokens.colors.textPrimary, tokens.colors.page);
        const onSurface = contrastRatio(tokens.colors.textPrimary, tokens.colors.surface);
        expect(onPage, `${preset.id} (${target}) text/page contrast`).toBeGreaterThanOrEqual(4.5);
        expect(onSurface, `${preset.id} (${target}) text/surface contrast`).toBeGreaterThanOrEqual(
          4.5,
        );
        if (target === 'dark') {
          expect(
            lightnessOf(tokens.colors.surface),
            `${preset.id} kept a light surface in dark mode`,
          ).toBeLessThan(0.5);
        }
      }
    }

    for (const id of ['cassette', 'tactile']) {
      const preset = getPresetById(id);
      const dark = invertPolarity(preset.tokens, 'dark');
      expect(lightnessOf(dark.colors.surface)).toBeLessThan(0.5);
      expect(lightnessOf(dark.geometry.card.states.defaultState.bg)).toBeLessThan(0.5);
      expect(
        contrastRatio(dark.colors.textPrimary, dark.geometry.card.states.defaultState.bg),
      ).toBeGreaterThanOrEqual(4.5);
    }
  });

  it('emits light, dark, and system switching rules for dual-polarity exports', () => {
    const preset = getPresetById('cassette');
    const style = compileStylesheet(
      preset.tokens,
      preset.imageTreatment,
      preset.ornament,
      true,
      true,
    );
    expect(style).toMatch(/:root\s*\{\n\s*color-scheme: light;/);
    expect(style).toMatch(/@media \(prefers-color-scheme: dark\)/);
    expect(style).toMatch(/:root:not\(\[data-theme="light"\]\):not\(\.light\)/);
    expect(style).toMatch(/:root\[data-theme="dark"\], :root\.dark/);
    expect(style).toMatch(/color-scheme: dark;/);
    expect(style).toMatch(/--ds-bg-surface:\s*#[0-9a-f]{6}/i);

    const theme = compileTailwind(preset.tokens, preset.ornament, true, true);
    expect(theme).toMatch(/@custom-variant dark/);
    expect(theme).toMatch(/@media \(prefers-color-scheme: dark\)/);
    expect(theme).toMatch(/:root\[data-theme="dark"\], :root\.dark/);
    expect(theme).toMatch(/--color-ds-surface:\s*#[0-9a-f]{6}/i);

    const design = compileDesignMd({
      preset,
      tokens: preset.tokens,
      includeBothPolarities: true,
    });
    expect(design).toMatch(/\| Token \| Light \| Dark \|/);
    expect(design).toMatch(/Polarity Switching Contract/);
    expect(design).toMatch(/prefers-color-scheme: dark/);

    const html = compileHtmlDocument({
      preset,
      tokens: preset.tokens,
      polarity: preset.polarity,
      ornamentsEnabled: true,
      activeSampleUrl: '/samples/geometric-architecture.svg',
      includeBothPolarities: true,
    });
    expect(html).toMatch(/data-theme-toggle/);
    expect(html).toMatch(/@media \(prefers-color-scheme: dark\)/);
    expect(html).toMatch(/setAttribute\('data-theme'/);
  });

  it('packages all four non-empty export files into a valid ZIP archive', async () => {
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
      expect(entry, `missing ${file.name}`).toBeTruthy();
      const content = await entry?.async('string');
      expect(content?.length ?? 0, `${file.name} is empty`).toBeGreaterThan(0);
    }
    expect(designSystemArchiveName(ZX.id)).toBe(`${ZX.id}-design-system.zip`);
  });
});
