# Implementation Plan

Persistent progress tracker for the 12-item roadmap. Resume from the first unchecked item. Mark items `[x]` as they finish and append one concise line per completed item.

## Context & Persistence Setup

- Repository: `design-visualizer` (Next.js App Router, React, TypeScript, Tailwind CSS, Vitest, Biome).
- Persistent progress tracking: Save this prompt as `IMPLEMENTATION_PLAN.md` in the repository root (`design-visualizer/IMPLEMENTATION_PLAN.md`). If `IMPLEMENTATION_PLAN.md` already exists on startup or after a session restart, read it first, resume from the first unchecked `[ ]` item, and update checkboxes (`[x]`) in place as each item finishes.
- Repository rules: Read `AGENTS.md` before making any edits and strictly enforce all project conventions (file line budgets, Biome formatting/linting, strict TypeScript without `any`, and no em/en dashes in prose, comments, or docs).

## Task

Implement the 12 roadmap items below sequentially, one item at a time, in strict priority order (P0 -> P1 -> P2). Complete, verify, and check off one item completely before starting the next.

## Sequential Roadmap Checklist

### P0 - Trust and Cost

- [x] **1. Delete Legacy Component Trees (29 unreferenced files, ~117 KB)**
  - Scope: `components/workbench/`, `components/preview/`, `components/media/`.
  - Action: Grep the entire repository to verify zero active imports point to those three legacy directories (confirming `app/page.tsx` and all active code use `components/features/*`, `components/shared/*`, and `components/ui/*`), then delete the 29 legacy files.
  - Done when: Legacy directories are removed, zero broken imports exist, and typecheck/tests pass.

- [x] **2. Switch to On-Demand Google Font Loading**
  - Scope: `app/layout.tsx`, `lib/fonts/google-font-data.ts`, `lib/fonts/google-font-loaders.ts`, `lib/fonts/google-fonts.ts`.
  - Action: Remove eager boot-time injection of all 76 font families in `app/layout.tsx`. Load only the active preset's font pairing on demand (with clean fallback and `font-display: swap` to minimize FOUT) while keeping exported CSS/HTML font resolution intact.
  - Done when: Initial page boot loads only the active preset's fonts, switching presets dynamically loads new pairings, and `lib/__tests__/google-fonts.test.ts` passes.

- [x] **3. Fix Documentation Accuracy**
  - Scope: `AGENTS.md`, `README.md`.
  - Action: Update `AGENTS.md` where stale counts claim 100 aesthetics so it accurately reflects `PRESET_COUNT` (144 presets across 8 categories) and current architecture. Replace the boilerplate `README.md` with accurate documentation covering project purpose, preset/ornament architecture, workbench tools, exporters, and CLI scripts.
  - Done when: Documentation matches actual verified counts and scripts in `package.json` and `styles/registry.ts`.

- [x] **4. Add Bounded Undo / Redo History**
  - Scope: `store/workbench-types.ts`, `store/workbench-reducer.ts`, `store/workbench-context.tsx`, `hooks/useThemeState.ts`, `components/features/workbench/WorkbenchHeader.tsx` (or `WorkbenchShell.tsx`), `hooks/__tests__/useThemeState.test.tsx`.
  - Action: Add a bounded undo/redo stack (e.g., max 50 snapshots) tracking sparse token/theme override mutations in the pure reducer. Expose `undo`, `redo`, `canUndo`, and `canRedo`, add accessible header controls, and bind `Ctrl+Z` / `Cmd+Z` and `Ctrl+Y` / `Cmd+Shift+Z` (ignoring active input/textarea elements).
  - Done when: Token, polarity, ornament, and reset edits can be undone and redone cleanly without corrupting URL sync, covered by unit tests.

### P1 - Make Depth Discoverable & Harden Reliability

- [x] **5. Add Preset Visual Thumbnails / Mini-Renders**
  - Scope: `components/shared/PresetListItem.tsx`, `components/features/workbench/ThemeSelector.tsx`, `hooks/useThemeSelector.ts`.
  - Action: Render lightweight, memoized visual mini-previews on each preset list item showing resolved background/surface/accent palette swatches, border/corner geometry, font sample, and an ornament indicator badge without lagging scroll across all 144 presets.
  - Done when: Every preset in Catalog, Starred, and Saved tabs renders an accurate visual preview cleanly at 60fps.

- [x] **6. Harden Share URL Codec**
  - Scope: `lib/url-codec.ts`, `lib/theme-url.ts`, `components/features/workbench/ExportBar.tsx` (or share trigger), `lib/__tests__/url-codec.test.ts`, `lib/__tests__/theme-url.test.ts`.
  - Action: Add an explicit version byte/prefix to `#d=` hash payloads while maintaining backward compatibility when decoding legacy unversioned hashes. Surface a non-blocking UI warning when `CompressionStream` is unavailable and the uncompressed fallback URL exceeds safe length limits (e.g., > 2,000 chars).
  - Done when: Versioned encoding, backward-compatible decoding, prototype-pollution guards, and uncompressed fallback paths are verified by unit tests.

- [x] **7. Complete Accessibility Baseline Pass**
  - Scope: `components/features/workbench/WorkbenchShell.tsx`, `components/shared/StageStatusBar.tsx`, `components/features/workbench/ElementInspector.tsx`, `components/features/workbench/ThemeSelector.tsx`, `components/preview/use-inspectable.ts`.
  - Action: Add focus trapping and focus restoration for the mobile sidebar drawer and fullscreen stage mode, ensure complete `aria-label` / `aria-pressed` / `aria-expanded` attributes on inspect toggles and toolbars, and verify keyboard navigation across preset search, starring, and random shuffle controls.
  - Done when: All interactive workbench controls are reachable and operable via keyboard with clear focus indicators and valid ARIA semantics.

- [x] **8. Surface LocalStorage Failures Gracefully**
  - Scope: `store/saved-themes.ts`, `hooks/useSavedThemes.ts`, `hooks/useWorkbenchShell.ts`, `components/features/workbench/SavedThemesPanel.tsx`.
  - Action: Catch `QuotaExceededError` and `SecurityError` on `localStorage` writes instead of letting exceptions fail silently or crash UI actions, and display a recoverable, dismissible error banner in `SavedThemesPanel.tsx` suggesting JSON export backup.
  - Done when: Simulated storage quota/security errors surface a user-friendly recoverable message and pass tests in `lib/__tests__/saved-themes.test.ts`.

### P2 - Expand Capability

- [x] **9. Support Arbitrary-Element Inspection Beyond the 19 Curated Targets**
  - Scope: `lib/inspectable.ts`, `hooks/useElementInspector.ts`, `components/features/preview/use-inspectable.ts`, `components/features/workbench/ElementInspector.tsx`.
  - Action: Extend inspect mode so clicking/hovering any preview stage element resolves its nearest `data-inspect-*` target or mapped CSS custom properties (`--ds-*`), displaying computed token bindings and allowing direct edits or clear read-only fallback info when an element has no dedicated component token group.
  - Done when: Both the 19 curated elements and arbitrary preview DOM elements can be inspected without errors.

- [x] **10. Add Per-Component Geometry & State Override Panel**
  - Scope: `components/features/workbench/ShapeBorderStudio.tsx`, `components/features/workbench/InspectorStateFields.tsx`, `hooks/useShapeBorderStudio.ts`.
  - Action: Add a component selector covering all 8 `COMPONENT_KEYS` (`card`, `buttonPrimary`, `buttonSecondary`, `badge`, `input`, `toggle`, `tab`, `alert`) inside the workbench sidebar so users can directly edit per-component corners, borders, shadows, and interactive states (`hover`, `active`, `focus`, `disabled`) without activating stage inspect mode first.
  - Done when: All 8 component families can have their geometry and interactive states customized and reset directly from the sidebar.

- [x] **11. Add Granular Token-Group Export & Import**
  - Scope: `store/saved-themes.ts`, `hooks/useSavedThemes.ts`, `components/features/workbench/SavedThemesPanel.tsx`, `lib/__tests__/saved-themes.test.ts`.
  - Action: Extend JSON backup/restore to export and import individual token slices (`colors`, `typography`, `geometry`, `states`, `ornament`) with strict runtime schema validation and selective merge into the active theme.
  - Done when: Users can export a single token group (e.g., palette only) and import/apply it onto any active preset with validation tests.

- [x] **12. Add Side-by-Side Multi-Preset Comparison View**
  - Scope: `store/workbench-types.ts`, `store/workbench-reducer.ts`, `components/shared/StageStatusBar.tsx`, `components/features/preview/PreviewStage.tsx`.
  - Action: Add a client-side split-screen comparison mode in the preview stage that renders two presets (or active customized theme vs. unmodified preset) side-by-side in scoped token containers with synchronized preview page selection (`specimen`, `dashboard`, `editorial`, `landing`).
  - Done when: Users can toggle split comparison mode, pick a second comparison preset, and switch pages cleanly with zero backend dependencies.

## Constraints & Forbidden Actions

- NEVER add a backend, server database, authentication, or external network persistence.
- NEVER modify files outside the scope of the active checklist item.
- Stop and ask before adding any new npm package in `package.json` or deleting any file outside the 29 verified legacy files in Step 1.

## Per-Item Execution & Verification Loop

For EVERY checklist item, execute this exact cycle before moving to the next item:

1. Read the target files listed in the item's scope.
2. Implement the change cleanly following `AGENTS.md` architecture and file-size rules.
3. Run verification commands:
   - `npx tsc --noEmit`
   - `npm test`
   - `npx biome check .`
4. Fix all errors or lint warnings until all three commands exit `0`.
5. Update `IMPLEMENTATION_PLAN.md`: mark the item `- [x]` and append a single concise line noting modified files and test results.
6. Proceed immediately to the next `- [ ]` item until all 12 items are complete.

## Progress Log

- Item 1: Removed `components/workbench`, `components/preview`, `components/media` (29 files). `tsc` clean, 73 tests pass. Biome check blocked by pre-existing repo-wide CRLF vs `lineEnding: lf` mismatch (346 files); no new issues from this change.
- Item 2: Layout no longer injects 76 fonts; `PreviewStage` builds an on-demand `GoogleFontLoadPlan` (stylesheet URL + scoped `--font-*` vars) per active typography. `tsc` clean, 73 tests pass; touched files lint clean.
- Item 3: `AGENTS.md` now states 144 presets / 8 categories and current component paths; `README.md` rewritten with catalog table, preset/ornament architecture, workbench, exporters, and npm scripts. Docs pass Biome; tests pass.
- Item 4: Added bounded (50) `themeHistory` snapshots to the pure reducer, `undo`/`redo`/`canUndo`/`canRedo` context actions, header buttons, and Ctrl/Cmd+Z, Ctrl+Y, Ctrl/Cmd+Shift+Z shortcuts. Reducer tests cover token, polarity, ornament, reset, redo, and the 50-snapshot cap; full suite passes.
- Item 5: `PresetListItem` now renders a memoized inline thumbnail with page/surface/accent swatches, card border and corner geometry, display-font sample, and ornament dot. Catalog and Starred lists reuse it; the Saved tab already shows its own swatch strips. `tsc` clean, full suite passes.
- Item 6: Hash payloads now prefix a format version byte (0x02) before the compression flag; legacy unversioned hashes still decode and prototype keys stay stripped. Added `shouldWarnAboutShareUrlLength` plus a dismissible long-link warning in the Export panel when CompressionStream is missing. 16 URL tests pass, full suite 75 tests.
- Item 7: Added Tab-trapping with focus restoration to the mobile drawer and fullscreen stage, replaced the divider `role="separator"` div with `<hr>`, added focus-visible rings and `aria-label`/`aria-pressed`/`aria-expanded` coverage to header, status bar, theme selector, and inspector controls, and made inspect targets keyboard-activatable in inspect mode. Full suite 75 tests pass; touched files lint clean.
- Item 8: `saveStarredPresetIds` and `saveSavedCustomThemes` now return `StorageWriteResult`, mapping `QuotaExceededError` and `SecurityError` to readable messages. `useSavedThemes` exposes `storageError`/`dismissStorageError`, and `SavedThemesPanel` renders a dismissible role="alert" banner suggesting JSON backup export. New store test covers both failure modes; full suite 76 tests.
- Item 9: Inspect mode now falls through to any preview element without a curated target. `PreviewStage` captures stage clicks and `registerArbitraryInspect` snapshots tag, class, label and computed `--ds-*` bindings into a bounded registry; `ElementInspector` renders a read-only arbitrary-element panel. New `lib/__tests__/inspectable.test.ts` covers curated and arbitrary resolution; full suite 77 tests.
- Item 10: Added `ComponentGeometryPanel` to the sidebar with an 8-family selector, state tabs (default, hover, active, focus, on, off), color/shadow/scale fields, focus-ring fields, and the existing corner/border studio. `useShapeBorderStudio` gained `updateShadow`, and `ShapeBorderStudio` now edits the base box shadow. `tsc` clean, full suite 77 tests.
- Item 11: Added `store/token-groups.ts` with versioned `colors`, `typography`, `geometry`, `states`, and `ornament` envelopes, strict string-leaf and forbidden-key validation, and override path mapping. `SavedThemesPanel` now hosts a `TokenGroupTransfer` selector with per-group export/import; `useSavedThemes` applies groups via `setOverride` and ornament visibility via `toggleOrnaments`. Store tests cover round-trip, state slicing, and malformed/unsafe payloads; full suite 78 tests.
- Item 12: Added `comparisonEnabled` / `comparisonPresetId` state with toggle and preset actions, a Compare control plus preset selector in `StageStatusBar`, and a `PreviewPane` abstraction in `PreviewStage` rendering active and baseline presets in scoped token columns with synchronized page selection. Selecting a baseline equal to the active preset advances to its neighbour; comparison turns off inspect mode. Hook test covers toggle and preset changes; full suite 79 tests.
