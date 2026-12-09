import { describe, expect, it } from 'vitest';
import { getPresetById } from '@/styles/registry';
import { compileTailwind } from '../to-tailwind';
import { blockAfter, rootBlock, themeBlock } from './compiler-test-utils';

const WABI = getPresetById('wabisabi');

describe('tailwind v4 compiler', () => {
  it('compiles theme.css with compacted @theme tokens and unique utilities', () => {
    const css = compileTailwind(WABI.tokens, WABI.ornament, true);

    expect(css.match(/@theme\s*\{/g) ?? []).toHaveLength(1);
    expect(css.match(/:root\s*\{/g) ?? []).toHaveLength(1);
    expect(css).not.toContain('0px 0px 0px 0px');
    expect(css).not.toMatch(/--ds-(card|button-primary|button-secondary|badge|input)-(on|off)-/);

    const themeTokenBlock = themeBlock(css);
    expect(themeTokenBlock).not.toContain('--ds-');
    expect(css).not.toContain('--ds-comp-border-width');
    expect(css).not.toContain('--ds-comp-border-style');
    expect(css).not.toContain('--ds-comp-border-color');

    const rootColors = new Set(
      [...rootBlock(css).matchAll(/#[0-9a-f]{3,8}/gi)].map((match) => match[0].toLowerCase()),
    );
    const sharedHex = [...themeTokenBlock.matchAll(/#[0-9a-f]{3,8}/gi)]
      .map((match) => match[0].toLowerCase())
      .filter((value) => rootColors.has(value));
    expect(sharedHex).toEqual([]);

    expect(css).not.toContain('.dv-navbar');
    expect(css).not.toContain('.dv-footer');
    expect(css).not.toContain('.dv-ornament');

    const switchUtility = blockAfter(css, '@utility ds-switch {', '\n@utility ');
    for (const state of [
      '&:hover',
      '&:focus-visible',
      "&[data-state='on']",
      "&[data-state='off']",
    ]) {
      expect(switchUtility, `ds-switch utility lost ${state}`).toContain(state);
    }
    expect(switchUtility).toContain('& .ds-switch-thumb');
    expect(switchUtility).toContain("&[data-state='on'] .ds-switch-thumb");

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
      expect(css.match(pattern) ?? [], `duplicate @utility ${util}`).toHaveLength(1);
    }

    expect(css).toMatch(/border:\s*var\(--border-comp\)/);
    expect(css).toMatch(/var\(--radius-(comp|card|input|badge|button-primary)\)/);
    expect(css).not.toMatch(/corner-shape:\s*round/);
    expect(css).not.toMatch(/clip-path:\s*none/);
  });
});
