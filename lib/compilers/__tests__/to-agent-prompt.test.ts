import { describe, expect, it } from 'vitest';
import { deepMerge } from '@/lib/merge-tokens';
import { getPresetById } from '@/styles/registry';
import { compileAgentPrompt } from '../to-agent-prompt';

const BAUHAUS = getPresetById('bauhaus');

describe('agent implementation prompt compiler', () => {
  it('embeds role rules, DESIGN.md, Vanilla CSS tokens, and component guidance', () => {
    const prompt = compileAgentPrompt({
      preset: BAUHAUS,
      tokens: BAUHAUS.tokens,
      polarity: BAUHAUS.polarity,
      ornamentsEnabled: true,
      includeBothPolarities: true,
      format: 'css',
    });

    expect(prompt).toContain('# DESIGN_IMPLEMENTATION_PROMPT.md');
    expect(prompt).toContain('Role & Strict Adherence Rules');
    expect(prompt).toContain('Design System Specification (DESIGN.md)');
    expect(prompt).toContain('Token Implementation Code (style.css (Vanilla CSS))');
    expect(prompt).toContain(':root {');
    expect(prompt).toContain('Component & Layout Implementation Guidance');
    expect(prompt).toContain('--ds-bg-page');
    expect(prompt).toContain('Claude Code, Cursor, OpenCode, or Windsurf');
  });

  it('switches token implementation block to Tailwind v4 theme.css when format is tailwind', () => {
    const tokens = deepMerge(BAUHAUS.tokens, {
      colors: { accentPrimary: '#224466' },
    });

    const prompt = compileAgentPrompt({
      preset: BAUHAUS,
      tokens,
      overrides: { colors: { accentPrimary: '#224466' } },
      polarity: BAUHAUS.polarity,
      ornamentsEnabled: false,
      includeBothPolarities: false,
      format: 'tailwind',
    });

    expect(prompt).toContain('Token Implementation Code (theme.css (Tailwind CSS v4))');
    expect(prompt).toContain("@import 'tailwindcss';");
    expect(prompt).toContain('@theme {');
    expect(prompt).toContain('#224466');
    expect(prompt).toContain('bg-page');
  });

  it('contains zero em dashes or en dashes in generated prompt prose', () => {
    const prompt = compileAgentPrompt({
      preset: BAUHAUS,
      tokens: BAUHAUS.tokens,
      polarity: 'light',
      ornamentsEnabled: true,
      includeBothPolarities: true,
      format: 'css',
    });

    expect(prompt).not.toContain('\u2014');
    expect(prompt).not.toContain('\u2013');
  });
});
