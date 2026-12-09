import { describe, expect, it } from 'vitest';
import { getPresetById } from '@/styles/registry';
import { compileStylesheet } from '../to-stylesheet';
import { compileHtmlDocument } from '../to-html';

const DEFAULT_SAMPLE = '/samples/geometric-architecture.svg';

function htmlFor(presetId: string) {
  const preset = getPresetById(presetId);
  return compileHtmlDocument({
    preset,
    tokens: preset.tokens,
    polarity: preset.polarity,
    ornamentsEnabled: true,
    activeSampleUrl: DEFAULT_SAMPLE,
  });
}

describe('ornament export geometry and colour fidelity', () => {
  it('keeps ornament SVGs block-level and at their authored size', () => {
    const preset = getPresetById('sonar');
    const css = compileStylesheet(preset.tokens, preset.imageTreatment, preset.ornament, true);

    expect(css).toMatch(/\.dv-ornament svg\s*\{\s*display:\s*block;/);
    expect(css).toContain(
      '.dv-ornament[data-ornament="ppi-sweep"] svg { width: 72px; height: 72px; }',
    );
  });

  it('preserves viewBox, aspect ratio and SVG dimensions in the HTML export', () => {
    const html = htmlFor('vignelli');

    expect(html).toContain('viewBox="0 0 24 200"');
    expect(html).toContain('preserveAspectRatio="xMidYMid meet"');
    expect(html).toContain(
      '.dv-ornament[data-ornament="subway-tracks"] svg { width: 24px; height: 100%; }',
    );
  });

  it('keeps preset palette variables referenced by ornament SVG fills', () => {
    for (const presetId of ['gameboy', 'vhs', 'sonar']) {
      const preset = getPresetById(presetId);
      const html = htmlFor(presetId);
      const svgRefs = [...preset.ornament.svgMarkup.matchAll(/var\((--[\w-]+)/g)].map(
        (match) => match[1],
      );

      expect(svgRefs.length).toBeGreaterThan(0);
      for (const name of svgRefs) {
        expect(html, `${presetId}: ${name} pruned from :root`).toContain(`${name}:`);
      }
    }
  });

  it('resolves preset colours across both polarity blocks', () => {
    const preset = getPresetById('gameboy');
    const single = compileStylesheet(preset.tokens, preset.imageTreatment, preset.ornament, true);
    expect(single).toContain(`--ds-accent-secondary: ${preset.tokens.colors.accentSecondary};`);

    const both = compileStylesheet(
      preset.tokens,
      preset.imageTreatment,
      preset.ornament,
      true,
      true,
      false,
    );
    expect(both).toMatch(/@media \(prefers-color-scheme: dark\)/);
    expect(both).toContain('--ds-accent-secondary:');
  });
});
