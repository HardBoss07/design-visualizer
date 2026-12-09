import { describe, expect, it } from 'vitest';
import { deepMerge } from '@/lib/merge-tokens';
import { getPresetById } from '@/styles/registry';
import { compactDesignSpec } from '../compact-tokens';
import { compileDesignMd } from '../to-design-md';
import { compileHtmlDocument } from '../to-html';
import { compileStylesheet } from '../to-stylesheet';

describe('compactor and exporter edge cases', () => {
  it('preserves asymmetric 4-corner radii while deduplicating uniform components', () => {
    const swiss = getPresetById('swiss');
    const tokens = deepMerge(swiss.tokens, {
      geometry: {
        buttonSecondary: {
          radius: { tl: '2px', tr: '12px', br: '4px', bl: '16px' },
        },
      },
    });

    const spec = compactDesignSpec(tokens, {
      imageTreatment: swiss.imageTreatment,
      ornament: swiss.ornament,
      ornamentsEnabled: true,
    });

    const secondary = spec.components.find((item) => item.key === 'buttonSecondary');
    expect(secondary?.geometry.radius).toBe('2px 12px 4px 16px');
    expect(secondary?.deltas).toContain('radius');

    const css = compileStylesheet(tokens, swiss.imageTreatment, swiss.ornament, true);
    expect(css).toContain('--ds-button-secondary-radius: 2px 12px 4px 16px;');
  });

  it('escapes HTML-unsafe metadata in compiled standalone HTML documents', () => {
    const swiss = getPresetById('swiss');
    const adversarialPreset = {
      ...swiss,
      name: 'Unsafe <script>alert(1)</script> & "Quote"',
      headline: 'Headline <img src=x onerror=alert(1)>',
      subline: 'Subline with > and & characters',
    };

    const html = compileHtmlDocument({
      preset: adversarialPreset,
      tokens: adversarialPreset.tokens,
      polarity: adversarialPreset.polarity,
      activeSampleUrl: '/samples/geometric.svg',
      ornamentsEnabled: true,
    });

    expect(html).not.toContain('<script>alert(1)</script>');
    expect(html).not.toContain('<img src=x onerror=alert(1)>');
    expect(html).toContain('&lt;script&gt;alert(1)&lt;/script&gt;');
    expect(html).toContain('&lt;img src=x onerror=alert(1)&gt;');
  });

  it('records runtime overrides and dual-polarity notes in DESIGN.md', () => {
    const swiss = getPresetById('swiss');
    const overrides = { colors: { accentPrimary: '#1D4ED8' } };
    const tokens = deepMerge(swiss.tokens, overrides);

    const md = compileDesignMd({
      preset: swiss,
      tokens,
      overrides,
      polarity: 'dark',
      includeBothPolarities: true,
      colorAdjust: { hue: 12, chroma: 1.15, contrast: 8 },
    });

    expect(md).toContain('colors.accentPrimary');
    expect(md).toContain('#1D4ED8');
    expect(md).toContain('OKLCH tuning: hue 12°');
    expect(md).toContain('Polarity inverted: light → dark');
    expect(md).toContain('### Polarity Switching Contract');
  });
});
