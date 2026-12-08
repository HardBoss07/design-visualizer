import { mkdirSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { parseArgs } from 'node:util';
import { invertPolarity } from '@/lib/color-math';
import { buildExportArchive, designSystemArchiveName } from '@/lib/compilers/compactor/archive';
import { compileDesignMd } from '@/lib/compilers/to-design-md';
import { compileHtmlDocument } from '@/lib/compilers/to-html';
import { compileStylesheet } from '@/lib/compilers/to-stylesheet';
import { compileTailwind } from '@/lib/compilers/to-tailwind';
import { DEFAULT_SAMPLE_URL } from '@/lib/samples';
import { ORIGINAL_ORNAMENT_IDS, ornamentById } from '@/styles/presets/ornaments';
import { PRESETS, findPresetById } from '@/styles/registry';
import { NO_ORNAMENT, type Polarity, type PresetOrnament, type ThemePreset } from '@/types/theme';

type ExportFormat = 'svg' | 'html' | 'css' | 'tailwind' | 'design' | 'zip';
type PolarityMode = 'author' | 'light' | 'dark' | 'both';

const DEFAULT_FORMATS: readonly ExportFormat[] = ['svg', 'html', 'css', 'tailwind', 'design'];

const HELP_TEXT = `Usage: npm run export -- [options]

Targets:
  -p, --preset <id>        Export specific preset(s) (repeatable or comma-separated)
      --all                Export all 100 presets
      --ornamented         Export all presets that have an active ornament
  -o, --ornaments          Export all ornament SVGs + visual contact sheet (index.html)
      --ornament <id>      Export specific ornament SVG(s) by ID (repeatable or comma-separated)

Options:
  -f, --formats <list>     Comma-separated: svg,html,css,tailwind,design,zip
                           (default: svg,html,css,tailwind,design)
      --polarity <mode>    author | light | dark | both (default: author)
      --no-ornaments       Disable ornaments when compiling preset exports
      --out <dir>          Output directory (default: ./exports)
      --list               Print all preset IDs and ornament IDs
  -h, --help               Show this help message

Examples:
  npm run export -- --ornaments
  npm run export -- --preset windows-95 --preset mac-os-aqua
  npm run export -- --preset zx-spectrum --formats css,tailwind,design
  npm run export -- --ornamented --polarity both --formats html,zip
  npm run export -- --all --formats zip --out dist/design-systems
`;

function splitCsv(values: string[] | undefined): string[] {
  if (!values) return [];
  return values
    .flatMap((entry) => entry.split(','))
    .map((entry) => entry.trim())
    .filter(Boolean);
}

function collectAllOrnaments(): Map<string, PresetOrnament> {
  const map = new Map<string, PresetOrnament>();
  for (const id of Object.values(ORIGINAL_ORNAMENT_IDS)) {
    const ornament = ornamentById(id);
    if (ornament.id !== 'none') map.set(ornament.id, ornament);
  }
  for (const preset of PRESETS) {
    if (preset.ornament.id !== 'none') map.set(preset.ornament.id, preset.ornament);
  }
  return new Map([...map.entries()].sort(([a], [b]) => a.localeCompare(b)));
}

function parseFormats(raw: string[] | undefined): Set<ExportFormat> {
  const items = splitCsv(raw);
  if (items.length === 0) return new Set<ExportFormat>(DEFAULT_FORMATS);

  const selected = new Set<ExportFormat>();
  for (const item of items) {
    if (item === 'all') {
      for (const fmt of DEFAULT_FORMATS) selected.add(fmt);
      continue;
    }
    if (!['svg', 'html', 'css', 'tailwind', 'design', 'zip'].includes(item)) {
      throw new Error(
        `Unknown format "${item}". Valid formats: svg, html, css, tailwind, design, zip`,
      );
    }
    selected.add(item as ExportFormat);
  }
  return selected;
}

function parsePolarity(raw: string | undefined): PolarityMode {
  const value = (raw ?? 'author').trim();
  if (value === 'author' || value === 'light' || value === 'dark' || value === 'both') {
    return value;
  }
  throw new Error(`Unknown polarity "${value}". Valid modes: author, light, dark, both`);
}

function escapeHtml(text: string): string {
  return text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function toStandaloneSvg(svgMarkup: string): string {
  const trimmed = svgMarkup.trim();
  const withXmlns = trimmed.includes('xmlns=')
    ? trimmed
    : trimmed.replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg"');
  return `<?xml version="1.0" encoding="UTF-8"?>\n${withXmlns}\n`;
}

function buildOrnamentContactSheet(ornaments: readonly PresetOrnament[]): string {
  const cards = ornaments
    .map(
      (item) => `<article class="card">
  <header class="meta">
    <div>
      <h2>${escapeHtml(item.name)}</h2>
      <code>${escapeHtml(item.id)}.svg</code>
    </div>
    <span class="badge">${escapeHtml(item.placement)}</span>
  </header>
  <div class="preview">${item.svgMarkup}</div>
  <p>${escapeHtml(item.description)}</p>
</article>`,
    )
    .join('\n');

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Design Visualizer - Ornament SVGs (${ornaments.length})</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; padding: 32px; font-family: system-ui, sans-serif; background: #0d0e11; color: #e6e8ec; }
    h1 { margin: 0 0 6px; font-size: 1.4rem; }
    .sub { margin: 0 0 24px; color: #9aa0aa; font-size: 0.9rem; }
    .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 16px; }
    .card { display: flex; flex-direction: column; gap: 12px; padding: 16px; background: #16181d; border: 1px solid #2a2e37; }
    .meta { display: flex; align-items: flex-start; justify-content: space-between; gap: 8px; }
    h2 { margin: 0 0 4px; font-size: 0.95rem; }
    code { font-size: 0.78rem; color: #8ab4f8; }
    .badge { padding: 2px 7px; font-size: 0.72rem; font-family: monospace; background: #232731; border: 1px solid #383e4c; white-space: nowrap; }
    .preview { display: grid; place-items: center; min-height: 128px; padding: 16px; background-color: #1e2128; background-image: radial-gradient(#343946 1px, transparent 1px); background-size: 12px 12px; border: 1px solid #2a2e37; }
    .preview svg { max-width: 100%; max-height: 120px; width: auto; height: auto; display: block; }
    p { margin: 0; font-size: 0.82rem; line-height: 1.45; color: #b0b6c2; }
  </style>
</head>
<body>
  <h1>Authored Ornament SVGs</h1>
  <p class="sub">${ornaments.length} standalone vector ornaments exported from Design Visualizer.</p>
  <main class="grid">
${cards}
  </main>
</body>
</html>
`;
}

async function exportPreset(
  preset: ThemePreset,
  outRoot: string,
  formats: ReadonlySet<ExportFormat>,
  polarityMode: PolarityMode,
  ornamentsEnabled: boolean,
): Promise<void> {
  const dir = join(outRoot, preset.id);
  mkdirSync(dir, { recursive: true });

  const includeBoth = polarityMode === 'both';
  const resolvedPolarity: Polarity =
    polarityMode === 'light' || polarityMode === 'dark' ? polarityMode : preset.polarity;
  const tokens =
    polarityMode === 'light' || polarityMode === 'dark'
      ? invertPolarity(preset.tokens, polarityMode)
      : preset.tokens;
  const ornament = ornamentsEnabled ? preset.ornament : NO_ORNAMENT;

  const designMd =
    formats.has('design') || formats.has('zip')
      ? compileDesignMd({ preset, tokens, includeBothPolarities: includeBoth })
      : '';
  const stylesheet =
    formats.has('css') || formats.has('zip')
      ? compileStylesheet(tokens, preset.imageTreatment, ornament, ornamentsEnabled, includeBoth)
      : '';
  const tailwind =
    formats.has('tailwind') || formats.has('zip')
      ? compileTailwind(tokens, ornament, ornamentsEnabled, includeBoth)
      : '';
  const specimenHtml =
    formats.has('html') || formats.has('zip')
      ? compileHtmlDocument({
          preset,
          tokens,
          polarity: resolvedPolarity,
          ornamentsEnabled,
          activeSampleUrl: DEFAULT_SAMPLE_URL,
          includeBothPolarities: includeBoth,
        })
      : '';

  if (formats.has('design')) writeFileSync(join(dir, 'DESIGN.md'), designMd, 'utf8');
  if (formats.has('css')) writeFileSync(join(dir, 'style.css'), stylesheet, 'utf8');
  if (formats.has('tailwind')) writeFileSync(join(dir, 'theme.css'), tailwind, 'utf8');
  if (formats.has('html')) {
    writeFileSync(join(dir, `${preset.id}-specimen.html`), specimenHtml, 'utf8');
  }
  if (formats.has('svg') && ornament.id !== 'none') {
    writeFileSync(join(dir, `${ornament.id}.svg`), toStandaloneSvg(ornament.svgMarkup), 'utf8');
  }
  if (formats.has('zip')) {
    const archive = await buildExportArchive([
      { name: 'DESIGN.md', content: designMd },
      { name: 'style.css', content: stylesheet },
      { name: 'theme.css', content: tailwind },
      { name: `${preset.id}-specimen.html`, content: specimenHtml },
    ]);
    const buffer = Buffer.from(await archive.arrayBuffer());
    writeFileSync(join(dir, designSystemArchiveName(preset.id)), buffer);
  }
}

const { values } = parseArgs({
  options: {
    preset: { type: 'string', short: 'p', multiple: true },
    all: { type: 'boolean', default: false },
    ornamented: { type: 'boolean', default: false },
    ornaments: { type: 'boolean', short: 'o', default: false },
    ornament: { type: 'string', multiple: true },
    formats: { type: 'string', short: 'f', multiple: true },
    polarity: { type: 'string' },
    'no-ornaments': { type: 'boolean', default: false },
    out: { type: 'string', default: 'exports' },
    list: { type: 'boolean', default: false },
    help: { type: 'boolean', short: 'h', default: false },
  },
});

if (values.help) {
  console.log(HELP_TEXT);
  process.exit(0);
}

const allOrnaments = collectAllOrnaments();

if (values.list) {
  console.log(`Presets (${PRESETS.length}):`);
  for (const preset of PRESETS) {
    const tag = preset.ornament.id === 'none' ? '' : ` [${preset.ornament.id}]`;
    console.log(`  #${preset.number} ${preset.id}${tag}`);
  }
  console.log(`\nOrnaments (${allOrnaments.size}):`);
  for (const ornament of allOrnaments.values()) {
    console.log(`  ${ornament.id.padEnd(22)} (${ornament.placement}) - ${ornament.name}`);
  }
  process.exit(0);
}

const requestedPresets = splitCsv(values.preset);
const requestedOrnaments = splitCsv(values.ornament);
const hasTarget =
  values.all ||
  values.ornamented ||
  values.ornaments ||
  requestedPresets.length > 0 ||
  requestedOrnaments.length > 0;

if (!hasTarget) {
  console.log(HELP_TEXT);
  process.exit(0);
}

const formats = parseFormats(values.formats);
const polarityMode = parsePolarity(values.polarity);
const ornamentsEnabled = !values['no-ornaments'];
const outRoot = resolve(process.cwd(), values.out ?? 'exports');

const selectedOrnaments: PresetOrnament[] = [];
if (values.ornaments) {
  selectedOrnaments.push(...allOrnaments.values());
} else {
  for (const id of requestedOrnaments) {
    const found = allOrnaments.get(id);
    if (!found) throw new Error(`Unknown ornament ID "${id}". Run with --list to see valid IDs.`);
    selectedOrnaments.push(found);
  }
}

if (selectedOrnaments.length > 0) {
  const ornamentDir = join(outRoot, 'ornaments');
  mkdirSync(ornamentDir, { recursive: true });
  for (const item of selectedOrnaments) {
    writeFileSync(join(ornamentDir, `${item.id}.svg`), toStandaloneSvg(item.svgMarkup), 'utf8');
  }
  writeFileSync(
    join(ornamentDir, 'index.html'),
    buildOrnamentContactSheet(selectedOrnaments),
    'utf8',
  );
  console.log(`Exported ${selectedOrnaments.length} ornament SVG(s) to ${ornamentDir}`);
}

const presetMap = new Map<string, ThemePreset>();
if (values.all) {
  for (const preset of PRESETS) presetMap.set(preset.id, preset);
}
if (values.ornamented) {
  for (const preset of PRESETS) {
    if (preset.ornament.id !== 'none') presetMap.set(preset.id, preset);
  }
}
for (const id of requestedPresets) {
  const preset = findPresetById(id);
  if (!preset) throw new Error(`Unknown preset ID "${id}". Run with --list to see valid IDs.`);
  presetMap.set(preset.id, preset);
}

if (presetMap.size > 0) {
  for (const preset of presetMap.values()) {
    await exportPreset(preset, outRoot, formats, polarityMode, ornamentsEnabled);
  }
  console.log(`Exported ${presetMap.size} preset(s) [${[...formats].join(', ')}] to ${outRoot}`);
}
