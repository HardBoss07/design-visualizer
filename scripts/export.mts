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
import { findPresetById, PRESETS } from '@/styles/registry';
import { NO_ORNAMENT, type Polarity, type PresetOrnament, type ThemePreset } from '@/types/theme';
import {
  buildOrnamentContactSheet,
  collectAllOrnaments,
  EXPORT_HELP_TEXT,
  type ExportFormat,
  type PolarityMode,
  parseExportFormats,
  parsePolarityMode,
  splitCsvFlag,
  toStandaloneSvg,
} from './export-helpers';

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

function printCatalogList(allOrnaments: ReadonlyMap<string, PresetOrnament>): void {
  console.log(`Presets (${PRESETS.length}):`);
  for (const preset of PRESETS) {
    const tag = preset.ornament.id === 'none' ? '' : ` [${preset.ornament.id}]`;
    console.log(`  #${preset.number} ${preset.id}${tag}`);
  }
  console.log(`\nOrnaments (${allOrnaments.size}):`);
  for (const ornament of allOrnaments.values()) {
    console.log(`  ${ornament.id.padEnd(22)} (${ornament.placement}) - ${ornament.name}`);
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
  console.log(EXPORT_HELP_TEXT);
  process.exit(0);
}

const allOrnaments = collectAllOrnaments();
if (values.list) {
  printCatalogList(allOrnaments);
  process.exit(0);
}

const requestedPresets = splitCsvFlag(values.preset);
const requestedOrnaments = splitCsvFlag(values.ornament);
const hasTarget =
  values.all ||
  values.ornamented ||
  values.ornaments ||
  requestedPresets.length > 0 ||
  requestedOrnaments.length > 0;

if (!hasTarget) {
  console.log(EXPORT_HELP_TEXT);
  process.exit(0);
}

const formats = parseExportFormats(values.formats);
const polarityMode = parsePolarityMode(values.polarity);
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
