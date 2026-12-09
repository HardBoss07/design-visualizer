import { ORIGINAL_ORNAMENT_IDS, ornamentById } from '@/styles/presets/ornaments';
import { PRESETS } from '@/styles/registry';
import type { PresetOrnament, ThemePreset } from '@/types/theme';

/** Supported output artifact formats for CLI exports. */
export type ExportFormat = 'svg' | 'html' | 'css' | 'tailwind' | 'design' | 'zip';

/** Polarity compilation mode accepted by the export CLI. */
export type PolarityMode = 'author' | 'light' | 'dark' | 'both';

/** Default formats generated when `--formats` is omitted. */
export const DEFAULT_EXPORT_FORMATS: readonly ExportFormat[] = [
  'svg',
  'html',
  'css',
  'tailwind',
  'design',
];

/** CLI usage instructions printed by `--help` or when no target is provided. */
export const EXPORT_HELP_TEXT = `Usage: npm run export -- [options]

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

/**
 * Split repeatable comma-separated CLI flags into trimmed non-empty strings.
 *
 * @param values Repeatable flag values from `parseArgs`.
 * @returns Flattened list of non-empty tokens.
 */
export function splitCsvFlag(values: string[] | undefined): string[] {
  if (!values) return [];
  return values
    .flatMap((entry) => entry.split(','))
    .map((entry) => entry.trim())
    .filter(Boolean);
}

/**
 * Collect and sort every unique active ornament defined in the catalog.
 *
 * @returns Sorted map of ornament ID to {@link PresetOrnament}.
 */
export function collectAllOrnaments(): Map<string, PresetOrnament> {
  const map = new Map<string, PresetOrnament>();
  for (const id of Object.values(ORIGINAL_ORNAMENT_IDS)) {
    const ornament = ornamentById(id);
    if (ornament.id !== 'none') map.set(ornament.id, ornament);
  }
  for (const preset of PRESETS) {
    if (preset.ornament.id !== 'none') map.set(preset.ornament.id, preset.ornament);
  }
  return new Map([...map.entries()].sort(([first], [second]) => first.localeCompare(second)));
}

/**
 * Parse requested `--formats` values into a validated {@link ExportFormat} set.
 *
 * @param raw Repeatable format option strings.
 * @returns Validated set of export formats.
 * @throws Error when an unknown format token is supplied.
 */
export function parseExportFormats(raw: string[] | undefined): Set<ExportFormat> {
  const items = splitCsvFlag(raw);
  if (items.length === 0) return new Set<ExportFormat>(DEFAULT_EXPORT_FORMATS);

  const selected = new Set<ExportFormat>();
  for (const item of items) {
    if (item === 'all') {
      for (const format of DEFAULT_EXPORT_FORMATS) selected.add(format);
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

/**
 * Parse and validate the `--polarity` CLI flag.
 *
 * @param raw Raw polarity option string.
 * @returns Validated {@link PolarityMode}.
 * @throws Error when an unsupported mode is supplied.
 */
export function parsePolarityMode(raw: string | undefined): PolarityMode {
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

/**
 * Wrap raw inline SVG markup as a standalone XML SVG file.
 *
 * @param svgMarkup Raw `<svg>` markup.
 * @returns Complete XML SVG document string.
 */
export function toStandaloneSvg(svgMarkup: string): string {
  const trimmed = svgMarkup.trim();
  const withXmlns = trimmed.includes('xmlns=')
    ? trimmed
    : trimmed.replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg"');
  return `<?xml version="1.0" encoding="UTF-8"?>\n${withXmlns}\n`;
}

/** Registry style label (`1-based index` + numbered title without its prefix). */
function styleLabel(preset: ThemePreset, index: number): string {
  return `${index + 1} ${preset.name.replace(/^\s*\d+\.\s*/, '')}`;
}

/** Map each ornament ID to the registry styles that reference it, in catalog order. */
function ornamentStyleUsage(): Map<string, string[]> {
  const usage = new Map<string, string[]>();
  PRESETS.forEach((preset, index) => {
    const { id } = preset.ornament;
    if (id === 'none') return;
    usage.set(id, [...(usage.get(id) ?? []), styleLabel(preset, index)]);
  });
  return usage;
}

/**
 * Build a visual HTML contact sheet displaying exported ornament SVGs.
 *
 * @param ornaments Ornaments included in the contact sheet.
 * @returns Standalone HTML document string.
 */
export function buildOrnamentContactSheet(ornaments: readonly PresetOrnament[]): string {
  const usage = ornamentStyleUsage();
  const cards = ornaments
    .map((item) => {
      const styles = usage.get(item.id) ?? [];
      const usageText = styles.length > 0 ? styles.join(', ') : 'Unused';
      return `<article class="card">
  <header class="meta">
    <div>
      <h2>${escapeHtml(item.name)}</h2>
      <code>${escapeHtml(item.id)}.svg</code>
    </div>
    <span class="badge">${escapeHtml(item.placement)}</span>
  </header>
  <div class="preview">${item.svgMarkup}</div>
  <p>${escapeHtml(item.description)}</p>
  <p class="usage">Used in Style: ${escapeHtml(usageText)}</p>
</article>`;
    })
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
    .usage { font-family: ui-monospace, monospace; font-size: 0.76rem; color: #8ab4f8; }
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
