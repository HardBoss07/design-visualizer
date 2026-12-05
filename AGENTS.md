# AGENTS.md - Design Visualizer Architecture & Rules

## Project Overview

A 100% client-side Next.js (App Router, TypeScript, Tailwind CSS v4) design system workbench. Users browse 100 visual aesthetics, customize tokens at granular levels (including interactive states, per-corner radii and corner shapes, border widths/styles, RGB/HEX/alpha colors, light/dark polarity inversion, color shifts, and image overlays), double-click any preview element to inspect it, preview effects on Creative Commons imagery, and export `style.css`, Tailwind v4 `theme.css`, and an AI-oriented `DESIGN.md`.

## Source of Truth & Extraction Reference

- `reference/reference_designs.html` contains the prototype implementation with all 56 styles, category mappings, custom SVG icons, Google Font pairings, and CSS background/texture shaders.
- When migrating styles, extract every single preset from `reference/reference_designs.html` into typed preset modules under `styles/presets/<category>/<slug>.ts`. Do not drop or merge presets.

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
   - The inspector sidebar/toolbar (`components/workbench/`) must remain readable and fixed-style regardless of the active theme (use isolated Tailwind classes, never theme CSS variables).
   - The preview canvas (`components/preview/`) receives inline CSS custom properties from `lib/compilers/to-css-vars.ts` and renders purely via `styles/primitives.css` variables.

4. **Deterministic Export Compilers (`lib/compilers/`):**
   - `to-stylesheet.ts`: Outputs standalone `style.css` with `:root` variables, exact 4-corner radius shorthands, image filter rules, and utility classes.
   - `to-tailwind.ts`: Outputs Tailwind CSS v4 `@theme` tokens and `@utility` classes.
   - `to-design-md.ts`: Outputs a structured `DESIGN.md` specification for AI coding agents, combining the preset's `aiDirectives` (vibe, layout rules, do/don't rules, iconography notes) with the resolved token table and explicit callouts for any user-modified overrides.

5. **Creative Commons Image Filter Studio (`components/media/`):**
   - Include 3-4 built-in public-domain/CC0 SVG or local sample images in `public/samples/` plus a client-side `FileReader` / `URL.createObjectURL` dropzone.
   - Apply the active theme's `imageTreatment` (`cssFilter`, `mixBlendMode`, and SVG/CSS pattern overlay such as CRT scanlines, halftone dots, 1-bit dithering, or paper grain) live over the image.

## Code Quality Constraints

- Keep files focused and modular (target under 250 lines per file; split large preset categories into individual files per style).
- Zero backend routes, zero server actions, and zero external database dependencies.
- Maintain strict TypeScript types (`noImplicitAny`, no `any` casts).

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
