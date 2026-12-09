import { act, renderHook } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { useThemeState } from '@/hooks/useThemeState';
import { derivePresetFacets } from '@/lib/preset-facets';
import { filterPresetsByFacets } from '@/lib/preset-filters';
import { QuickFilterProvider, useQuickFilters } from '@/store/quick-filter-context';
import { createSavedCustomTheme } from '@/store/saved-themes';
import { PRESETS } from '@/styles/registry';

function useHarness() {
  return { theme: useThemeState(), quick: useQuickFilters() };
}

describe('quick filters in the workbench state', () => {
  beforeEach(() => {
    window.history.replaceState(null, '', '/');
  });

  afterEach(() => {
    window.history.replaceState(null, '', '/');
  });

  it('constrains random generation to matching presets', () => {
    const { result } = renderHook(useHarness, { wrapper: QuickFilterProvider });

    act(() => {
      result.current.quick.setFilter('mode', 'dark');
    });
    act(() => {
      result.current.theme.generateRandomAesthetic();
    });

    expect(result.current.theme.state.activePresetId).toMatch(/^random-[a-z0-9]{10}$/);
    expect(result.current.theme.preset.polarity).toBe('dark');
    expect(derivePresetFacets(result.current.theme.preset).mode).toBe('dark');
  });

  it('does not randomize into an empty filter combination', () => {
    const { result } = renderHook(useHarness, { wrapper: QuickFilterProvider });
    const before = result.current.theme.state.activePresetId;

    act(() => {
      result.current.quick.setFilter('category', 'Ancient & Sacred');
      result.current.quick.setFilter('era', 'modern');
    });
    expect(filterPresetsByFacets(PRESETS, result.current.quick.filters)).toHaveLength(0);

    act(() => {
      result.current.theme.generateRandomAesthetic();
    });
    expect(result.current.theme.state.activePresetId).toBe(before);
  });

  it('resets filters when a saved theme is loaded so its tokens render exactly', () => {
    const { result } = renderHook(useHarness, { wrapper: QuickFilterProvider });

    act(() => {
      result.current.quick.setFilter('mode', 'dark');
      result.current.quick.setFilter('accentColor', 'pink');
    });
    expect(result.current.quick.activeCount).toBe(2);

    const saved = createSavedCustomTheme({
      name: 'Exact Saved Theme',
      baseStyle: 'bauhaus',
      polarity: 'light',
      overrides: {},
      tokens: PRESETS[0].tokens,
    });

    act(() => {
      result.current.theme.loadSavedTheme(saved);
    });

    expect(result.current.quick.activeCount).toBe(0);
    expect(result.current.quick.filters.mode).toBe('any');
    expect(result.current.quick.filters.accentColor).toBe('any');
  });
});
