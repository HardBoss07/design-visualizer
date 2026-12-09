import { describe, expect, it } from 'vitest';
import { deepMerge } from '@/lib/merge-tokens';
import { buildOrnamentContactSheet, collectAllOrnaments } from '@/scripts/export-helpers';
import { getPresetById, PRESETS } from '@/styles/registry';
import { sampleDataUriById } from '../html/html-samples';
import { compileDesignMd } from '../to-design-md';
import { compileHtmlDocument } from '../to-html';
import { compileStylesheet } from '../to-stylesheet';
import { compileTailwind } from '../to-tailwind';
import { cloneTokens } from './compiler-test-utils';

const ZX = getPresetById('zx-spectrum');
const WABI = getPresetById('wabisabi');

const CHAMFER_TOKENS = cloneTokens(getPresetById('y2k').tokens);
CHAMFER_TOKENS.geometry.card.cornerShape = 'squircle';
CHAMFER_TOKENS.geometry.badge.cornerShape = 'chamfer';
CHAMFER_TOKENS.geometry.input.cornerShape = 'notched';

describe('document and metadata exporters', () => {
  it('propagates customizer overrides to style.css and theme.css', () => {
    const tokens = deepMerge(ZX.tokens, {
      geometry: {
        card: { radius: { tl: '14px', tr: '14px', br: '14px', bl: '14px' } },
        buttonPrimary: { states: { defaultState: { bg: '#123456' } } },
      },
    });

    const style = compileStylesheet(tokens, ZX.imageTreatment, ZX.ornament, true);
    expect(style).toMatch(/--ds-card-radius:\s*14px/);
    expect(style).toMatch(/border-radius:\s*var\(--ds-card-radius\)/);
    expect(style).toMatch(/--ds-button-primary-bg:\s*#123456/);
    expect(style).toMatch(/background-color:\s*var\(--ds-button-primary-bg\)/);

    const theme = compileTailwind(tokens, ZX.ornament, true);
    expect(theme).toMatch(/--radius-card:\s*14px/);
    expect(theme).toMatch(/border-radius:\s*var\(--radius-card\)/);
    expect(theme).toMatch(/background-color:\s*#123456/);
  });

  it('groups shared geometry in DESIGN.md and only emits applicable notes', () => {
    const uniform = compileDesignMd({ preset: ZX, tokens: ZX.tokens });
    expect(uniform).toMatch(/All Components \(/);
    expect(uniform).not.toContain('\nAsymmetric corners are active');

    const asymmetric = compileDesignMd({ preset: WABI, tokens: WABI.tokens });
    expect(asymmetric).not.toContain('All Components (');
    expect(asymmetric).toMatch(/Asymmetric corners are active/);

    const shaped = compileDesignMd({
      preset: { ...WABI, tokens: CHAMFER_TOKENS },
      tokens: CHAMFER_TOKENS,
    });
    expect(shaped).toMatch(/squircle/);
    expect(shaped).toMatch(/clip-path/);
    expect(shaped).toMatch(/Token Architecture/);
  });

  it('embeds one stylesheet and one copy of each sample URI in specimen.html', () => {
    const html = compileHtmlDocument({
      preset: ZX,
      tokens: ZX.tokens,
      polarity: ZX.polarity,
      ornamentsEnabled: true,
      activeSampleUrl: '/samples/geometric-architecture.svg',
    });

    expect(html.match(/:root\s*\{/g) ?? []).toHaveLength(1);
    expect(html.match(/<style>/g) ?? []).toHaveLength(1);
    expect(html).toContain('/*!');
    expect(html).toMatch(/Design Visualizer - Token Stylesheet/);
    expect(html).not.toContain('<style>.dv-ornament');
    expect(html).not.toContain('0px 0px 0px 0px');
    expect(html).toMatch(/data-sample-id=/);
    expect(html).not.toMatch(/class="ds-media-overlay"[^>]*style=/);
    expect(html).not.toContain('<rect x="2" y="2" width="20" height="20"');

    for (const [id, uri] of Object.entries(sampleDataUriById())) {
      expect(html.split(uri).length - 1, `sample ${id} URI repeated`).toBe(1);
    }
  });

  it('keeps theme.css under the line and byte budget', () => {
    const theme = compileTailwind(ZX.tokens, ZX.ornament, true);
    expect(theme.split('\n').length).toBeLessThan(500);
    expect(Buffer.byteLength(theme, 'utf8')).toBeLessThan(14 * 1024);
  });

  it('starts style.css and theme.css with the author, repository, and license banner', () => {
    const style = compileStylesheet(ZX.tokens, ZX.imageTreatment, ZX.ornament, true);
    const theme = compileTailwind(ZX.tokens, ZX.ornament, true);

    for (const [label, css] of [
      ['style.css', style],
      ['theme.css', theme],
    ] as const) {
      expect(css.startsWith('/*!'), `${label} missing banner`).toBe(true);
      const header = css.slice(0, css.indexOf('*/') + 2);
      expect(header).toMatch(/m4tt3o\.dev/);
      expect(header).toMatch(/github\.com\/HardBoss07/);
      expect(header).toMatch(/github\.com\/HardBoss07\/design-visualizer/);
      expect(header).toMatch(/MIT License/);
    }
  });

  it('renders real external links and no dead anchors in the HTML footer', () => {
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
      expect(footer, `footer missing link ${href}`).toContain(`href="${href}"`);
    }
    expect(footer).not.toContain('href="#"');
    expect(footer).toMatch(/target="_blank"/);
    expect(footer).toMatch(/rel="noopener noreferrer"/);
    expect(html).toMatch(
      /<meta name="author" content="Matteo Bosshard \(m4tt3o\) - https:\/\/m4tt3o\.dev" \/>/,
    );
  });

  it('lists the registry style index and name for every ornament card', () => {
    const html = buildOrnamentContactSheet([...collectAllOrnaments().values()]);
    const styleLabel = (presetId: string): string => {
      const preset = getPresetById(presetId);
      const index = PRESETS.findIndex((entry) => entry.id === presetId) + 1;
      return `${index} ${preset.name.replace(/^\s*\d+\.\s*/, '')}`;
    };

    // Single-style ornament.
    expect(html).toContain(`Used in Style: ${styleLabel('vignelli')}`);

    // Shared ornament lists every matching style in registry order.
    expect(html).toContain(
      `Used in Style: ${styleLabel('portolan-sea-chart')}, ${styleLabel('admiralty-chart')}`,
    );

    // Unreferenced ornaments fall back cleanly.
    const unused = {
      ...getPresetById('vignelli').ornament,
      id: 'none' as const,
    };
    expect(buildOrnamentContactSheet([unused])).toContain('Used in Style: Unused');
  });
});
