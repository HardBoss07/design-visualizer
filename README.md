# Design Visualizer

A 100% client-side design system workbench built with Next.js (App Router), React, TypeScript, and Tailwind CSS v4. It catalogs historical, material, and digital design languages, lets you tune their tokens live, and exports production-ready CSS, Tailwind, HTML, and AI documentation.

There is no backend, database, authentication, or server-side persistence. Everything runs in the browser and exports are generated locally.

## Catalog

`PRESET_COUNT` currently resolves to **144 presets** across 8 categories:

| Category                  | Presets |
| ------------------------- | ------: |
| Ancient & Sacred          |      14 |
| Industrial & Bureaucratic |      21 |
| Modernist & Avant-Garde   |      19 |
| Hardware & Instruments    |      19 |
| Retro OS & Broadcast      |      19 |
| Contemporary & Tactile    |      16 |
| Corporate & Civic         |      28 |
| Speculative & Subcultural |       8 |

Counts are derived from `styles/registry.ts` and asserted at startup, so the table above is a snapshot rather than a second source of truth.

## Preset Architecture

- Every preset is a typed `ThemePreset` object created with `definePreset()` in `styles/presets/_factory.ts` and live under `styles/presets/<category>/<slug>.ts`.
- Presets are not static CSS files. The active theme is a preset plus a sparse `overrides: DeepPartial<ThemeTokens>` patch.
- `ResolvedThemeTokens` is produced by `deepMerge(preset.tokens, overrides)`. Resetting a control removes its leaf key from `overrides`.
- Token groups cover colors, typography, geometry, per-component corners and borders (`card`, `buttonPrimary`, `buttonSecondary`, `badge`, `input`, `toggle`, `tab`, `alert`), interactive states, texture, and image treatment.
- **Ornaments** are the opt-in per-preset decoration layer. The canonical contracts are `.dv-ornament`, `types/ornament.ts`, `PresetOrnamentLayer`, `state.ornamentsEnabled`, and `toggleOrnaments`.
- A hybrid synthesizer in `lib/random-theme.ts` remixes palette, typography, geometry, interaction states, and texture into a random preset without mutating the catalog.

## Workbench

- Browse, search, filter by category, star favorites, and load saved themes.
- Tune colors in RGB/HEX/alpha or OKLCH, flip polarity, adjust color shifts, radii, corner shapes, border widths and styles, and interactive states.
- Inspect curated stage elements with `Shift + Click` or the sticky `Inspect` toggle.
- Preview four page archetypes: specimen, dashboard, editorial, and landing.
- Preview treatments over Creative Commons imagery with filters, blend modes, and texture overlays.
- Save custom themes to `localStorage`, share the current configuration by URL, and export artifacts from the Export panel.

## Exporters

Compilers in `lib/compilers/` are deterministic and share the lossless compaction helpers in `compact-tokens.ts` / `compactor/`:

- `to-stylesheet.ts` produces a standalone `style.css` with a compacted `:root`, corner-radius shorthands, image filters, utilities, and optional dual-polarity blocks.
- `to-tailwind.ts` produces Tailwind CSS v4 `@theme` tokens, `@utility` classes, and a `dark` custom variant when both polarities are included.
- `to-html.ts` plus `html/` produces a self-contained `specimen.html`.
- `to-design-md.ts` produces `DESIGN.md` for AI coding agents, combining preset `aiDirectives` with resolved tokens and override callouts.
- `to-agent-prompt.ts` produces a compact prompt describing the active system.
- Ornament and archive helpers produce standalone SVG ornaments and ZIP bundles.

Every generated stylesheet starts with a `/*! ... */` banner naming Matteo Bosshard (m4tt3o), linking `https://m4tt3o.dev`, `https://github.com/HardBoss07`, the repository, and the MIT license.

## CLI Scripts

| Command                       | Purpose                                          |
| ----------------------------- | ------------------------------------------------ |
| `npm run dev`                 | Start the Next.js development server.            |
| `npm run build`               | Build the static export into `out/`.             |
| `npm start`                   | Serve a production build.                        |
| `npm test`                    | Run Vitest and verify every active ornament.     |
| `npm run verify:ornaments`    | Validate ornament markup and coverage.           |
| `npm run export -- [options]` | Batch export presets and ornaments from the CLI. |
| `npm run format`              | Format the repository with Prettier.             |
| `npm run format:check`        | Check Prettier formatting.                       |
| `npm run lint`                | Run Biome checks.                                |
| `npm run lint:fix`            | Apply safe Biome fixes.                          |

### Batch Export

```bash
npm run export -- --list
npm run export -- --preset zx-spectrum --formats css,tailwind,design
npm run export -- --ornamented --polarity both --formats html,zip
npm run export -- --all --formats zip --out dist/design-systems
```

Supported formats: `svg`, `html`, `css`, `tailwind`, `design`, `zip`. Supported polarity modes: `author`, `light`, `dark`, `both`. Run `npm run export -- --help` for the full flag list.

## Development

```bash
npm install
npm run dev
```

Verification used by the project:

```bash
npx tsc --noEmit
npm test
npx biome check .
```

Project conventions live in `AGENTS.md`.

## License

MIT. See `LICENSE`.
