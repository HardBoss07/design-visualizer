# AGENTS.md - Design Visualizer Architecture & Rules

## Project Overview

A 100% client-side Next.js (App Router, TypeScript, Tailwind CSS v4) design system workbench. Users browse 144 visual aesthetics (`PRESET_COUNT`) across 8 categories, customize tokens at granular levels (including interactive states, per-corner radii and corner shapes, border widths/styles, RGB/HEX/alpha colors, light/dark polarity inversion, color shifts, and image overlays), inspect any stage element with `Shift + Click` or the sticky `Inspect` toggle, preview effects on Creative Commons imagery, and export `style.css`, Tailwind v4 `theme.css`, an AI-oriented `DESIGN.md`, and a standalone `specimen.html`.

## Source of Truth & Extraction Reference

- `reference/reference_designs.html` contains the prototype catalog with category mappings, custom SVG icons, Google Font pairings, and CSS background/texture shaders.
- When migrating styles, extract every single preset from the reference into typed preset modules under `styles/presets/<category>/<slug>.ts`. Do not drop or merge presets.

## Terminology Lock

- Always use **Ornament** / **Ornaments** for the opt-in per-preset decoration layer.
- Canonical contracts are `.dv-ornament`, `types/ornament.ts`, `PresetOrnamentLayer.tsx`, `state.ornamentsEnabled`, and `toggleOrnaments`.
- Never reintroduce the retired legacy label for this layer; use **Ornament** / **Ornaments** in code, identifiers, comments, and UI copy.

## Stage Interaction & Sticky Chrome

- Default stage mode is a pure, live Preview with zero editor hover outlines.
- Element inspection is opt-in only: hold `Shift` and click, or use the sticky Preview Stage `Inspect` toggle.
- `PreviewStage` publishes `[data-inspect-active="true"]`; `app/globals.css` renders outlines, labels, and inspection cursors only under that flag.
- The Preview Stage status bar uses `sticky top-0 z-30` with an opaque or backdrop-blurred dark workbench background and bottom border.
- The vertical scroll container is `main.overflow-y-auto` in `WorkbenchShell`. Ancestors between it and a sticky bar must never use `overflow: hidden`; use `overflow-x-clip` when horizontal clipping is required.

## Core Architectural Rules

1. **Token-First State (No Static CSS Files per Theme):**
   - Never store themes as static `.css` files in `public/`.
   - Every theme is a `ThemePreset` TypeScript object created via `definePreset()` in `styles/presets/_factory.ts`.
   - Runtime edits are stored in a sparse `overrides: DeepPartial<ThemeTokens>` patch object.
   - `ResolvedThemeTokens = deepMerge(activePreset.tokens, overrides)`.
   - Resetting a single control deletes its leaf key from `overrides`.

2. **Granular Geometry & Component Tokens:**
   - Store all border radii as explicit 4-corner objects: `{ tl: string; tr: string; br: string; bl: string }`.
   - Support both linked (all 4 corners) and unlinked (individual corner, e.g., `buttonSecondary.radius.tl = "3.5px"`) editing in the inspector.
   - Expose separate token groups for `card`, `buttonPrimary`, `buttonSecondary`, `badge`, and `input`.

3. **Immune Workbench UI vs. Dynamic Preview Stage:**
   - The inspector sidebar/toolbar (`components/features/workbench/`) must remain readable and fixed-style regardless of the active theme (use isolated Tailwind classes, never theme CSS variables).
   - The preview canvas (`components/features/preview/`) receives inline CSS custom properties from `lib/compilers/to-css-vars.ts` and renders purely via `styles/primitives.css` variables.
   - Stage interactions use `hooks/useInspectable.ts`; plain clicks stay live unless Inspect mode is on or `Shift` is held.

4. **Deterministic Export Compilers (`lib/compilers/`):**
   - `to-stylesheet.ts`: Outputs standalone `style.css` with one compacted `:root`, 4-corner radius shorthands, image filter rules, utilities, and optional dual-polarity blocks.
   - `to-tailwind.ts`: Outputs Tailwind CSS v4 `@theme` tokens, `@utility` classes, and `@custom-variant dark` when both polarities are included.
   - `to-html.ts` + `html/`: Outputs a self-contained `specimen.html` with embedded CSS, fonts, sections, samples, scripts, and ornament markup.
   - `to-design-md.ts`: Outputs a structured `DESIGN.md` for AI coding agents, combining the preset's `aiDirectives` with the resolved token table and explicit callouts for user overrides.
   - `compact-tokens.ts` and `compactor/`: Shared lossless compaction used by every exporter.

5. **Creative Commons Image Filter Studio (`components/features/media/`):**
   - Include 3-4 built-in public-domain/CC0 SVG or local sample images in `public/samples/` plus a client-side `FileReader` / `URL.createObjectURL` dropzone.
   - Apply the active theme's `imageTreatment` (`cssFilter`, `mixBlendMode`, and SVG/CSS pattern overlay such as CRT scanlines, halftone dots, 1-bit dithering, or paper grain) live over the image.

## Observed Workspace Practices

- **Token compaction:** derive one modal geometry base (`--ds-comp-*`) and emit only per-component deltas. Alias repeated palette literals to canonical `var(--ds-*)` tokens. Prune `:root` variables that no emitted rule references, and omit CSS no-ops such as `box-shadow: none`, `clip-path: none`, and `corner-shape: round`.
- **Tailwind v4 scope:** keep `@theme` limited to real Tailwind theme keys (colors, fonts, radii, breakpoints, spacing). Put non-theme variables in a single `:root` block and reference them from utilities.
- **Dual polarity:** compile both `light` and `dark` palettes with `resolvePolarityPair()` / `invertPolarity()`. Light lives in `:root`; dark overrides use `@media (prefers-color-scheme: dark)` plus explicit `.dark` / `[data-theme="dark"]` selectors. Tailwind emits `@custom-variant dark` and `rootVariables()` aliases `@theme` values so literals are not duplicated.
- **Hybrid preset synthesizer:** `lib/random-theme.ts` remixes five source presets (palette, typography, geometry, interaction states, texture) into a fully resolved `ThemePreset` with a `random-*` id. It never mutates catalog presets and must remain consumable by the preview, inspector, and all exporters.
- **Generated CSS headers:** every exported stylesheet begins with a `/*! ... */` banner naming Matteo Bosshard (m4tt3o), `https://m4tt3o.dev`, `https://github.com/HardBoss07`, the `HardBoss07/design-visualizer` repository, and the MIT license.
- **Real footer chrome:** preview and HTML exports link only to real destinations, including `https://github.com/HardBoss07/design-visualizer` and `https://m4tt3o.dev`. Never use dead `href="#"` anchors.

## Code Quality Constraints

- Keep files focused and modular (target under 250 lines per file; split large preset categories into individual files per style).
- Zero backend routes, zero server actions, and zero external database dependencies.
- Maintain strict TypeScript types (`noImplicitAny`, no `any` casts).
- Verify changes with `npx tsc --noEmit` and `npm test`.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
