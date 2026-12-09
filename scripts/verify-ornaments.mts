import assert from 'node:assert/strict';
import { compileDesignMd } from '@/lib/compilers/to-design-md';
import { compileHtmlDocument } from '@/lib/compilers/to-html';
import { compileStylesheet } from '@/lib/compilers/to-stylesheet';
import { compileTailwind } from '@/lib/compilers/to-tailwind';
import { DEFAULT_SAMPLE_URL } from '@/lib/samples';
import { PRESETS } from '@/styles/registry';

const SURFACE_SCOPED = new Set([
  'hazard-stripe',
  'rack-screws',
  'torn-receipt',
  'tilted-stamp',
  'subway-tracks',
]);

const active = PRESETS.filter((preset) => preset.ornament.id !== 'none');
assert.ok(active.length > 0, 'Expected at least one preset with an active ornament');

for (const preset of active) {
  const { id, placement, cssRules } = preset.ornament;

  if (!SURFACE_SCOPED.has(id) && placement !== 'window-bar') {
    const hasAnchor = /\b(top|bottom|left|right)\s*:/.test(cssRules);
    assert.ok(hasAnchor, `Ornament "${id}" on preset "${preset.id}" lacks explicit edge anchors.`);
  }

  const outputs = [
    ['DESIGN.md', compileDesignMd({ preset, tokens: preset.tokens })],
    ['style.css', compileStylesheet(preset.tokens, preset.imageTreatment, preset.ornament, true)],
    ['theme.css', compileTailwind(preset.tokens, preset.ornament, true)],
    [
      'specimen.html',
      compileHtmlDocument({
        preset,
        tokens: preset.tokens,
        polarity: preset.polarity,
        ornamentsEnabled: true,
        activeSampleUrl: DEFAULT_SAMPLE_URL,
      }),
    ],
  ] as const;

  for (const [label, content] of outputs) {
    assert.ok(content.length > 0, `${preset.id}:${label} is empty`);
    assert.ok(!content.includes('undefined'), `${preset.id}:${label} contains "undefined"`);
    assert.ok(!content.includes('NaN'), `${preset.id}:${label} contains "NaN"`);
  }
}

console.log(`Verified ${active.length} active ornaments across${PRESETS.length} presets.`);
