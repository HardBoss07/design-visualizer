import { act, renderHook } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { useThemeState } from '@/hooks/useThemeState';
import { PRESETS } from '@/styles/registry';

describe('useThemeState', () => {
  const defaultPreset = PRESETS[0];

  beforeEach(() => {
    window.history.replaceState(null, '', '/');
  });

  afterEach(() => {
    vi.restoreAllMocks();
    window.history.replaceState(null, '', '/');
  });

  it('hydrates once from valid URL parameters and falls back safely on invalid queries', () => {
    window.history.replaceState(null, '', '/?style=bauhaus&mode=dark&ornaments=off');
    const { result, unmount } = renderHook(() => useThemeState());

    expect(result.current.state.activePresetId).toBe('bauhaus');
    expect(result.current.state.polarity).toBe('dark');
    expect(result.current.state.ornamentsEnabled).toBe(false);
    unmount();

    window.history.replaceState(null, '', '/?style=not-a-real-preset&mode=broken');
    const fallback = renderHook(() => useThemeState());
    expect(fallback.result.current.state.activePresetId).toBe(defaultPreset.id);
    expect(fallback.result.current.state.polarity).toBe(defaultPreset.polarity);
    expect(fallback.result.current.state.ornamentsEnabled).toBe(true);
    fallback.unmount();
  });

  it('undoes and redoes token, polarity, ornament, and reset edits with a bounded stack', () => {
    const { result } = renderHook(() => useThemeState());
    const accentPath = ['colors', 'accentPrimary'] as const;

    act(() => {
      result.current.setOverride(accentPath, '#ff0000');
    });
    expect(result.current.hasOverride(accentPath)).toBe(true);
    expect(result.current.canUndo).toBe(true);
    expect(result.current.canRedo).toBe(false);

    act(() => {
      result.current.togglePolarity();
      result.current.toggleOrnaments();
    });
    expect(result.current.state.polarity).toBe('dark');
    expect(result.current.state.ornamentsEnabled).toBe(false);

    act(() => {
      result.current.undo();
    });
    expect(result.current.state.ornamentsEnabled).toBe(true);
    expect(result.current.state.polarity).toBe('dark');
    expect(result.current.hasOverride(accentPath)).toBe(true);

    act(() => {
      result.current.undo();
    });
    expect(result.current.state.polarity).toBe('light');

    act(() => {
      result.current.undo();
    });
    expect(result.current.hasOverride(accentPath)).toBe(false);
    expect(result.current.canUndo).toBe(false);

    act(() => {
      result.current.redo();
    });
    expect(result.current.hasOverride(accentPath)).toBe(true);

    act(() => {
      result.current.resetAll();
    });
    expect(result.current.hasOverride(accentPath)).toBe(false);

    act(() => {
      result.current.undo();
    });
    expect(result.current.hasOverride(accentPath)).toBe(true);

    act(() => {
      for (let index = 0; index < 60; index += 1) {
        result.current.setOverride(accentPath, `#ff000${index % 10}`);
      }
    });
    expect(result.current.state.themeHistory.past.length).toBe(50);
  });

  it('toggles side-by-side comparison and keeps the baseline preset distinct', () => {
    const { result } = renderHook(() => useThemeState());

    act(() => {
      result.current.toggleComparison();
    });
    expect(result.current.state.comparisonEnabled).toBe(true);
    expect(result.current.state.comparisonPresetId).not.toBe(defaultPreset.id);
    expect(result.current.state.inspectMode).toBe(false);

    act(() => {
      result.current.setComparisonPreset('bauhaus');
    });
    expect(result.current.state.comparisonPresetId).toBe('bauhaus');

    act(() => {
      result.current.toggleComparison();
    });
    expect(result.current.state.comparisonEnabled).toBe(false);
  });

  it('continues switching presets and generating random themes when history.replaceState throws SecurityError', () => {
    const replaceSpy = vi.spyOn(window.history, 'replaceState').mockImplementation(() => {
      throw new DOMException('SecurityError: sandboxed frame', 'SecurityError');
    });

    const { result } = renderHook(() => useThemeState());
    expect(result.current.state.activePresetId).toBe(defaultPreset.id);

    act(() => {
      result.current.setPresetId('bauhaus');
      result.current.togglePolarity();
      result.current.toggleOrnaments();
    });

    expect(result.current.state.activePresetId).toBe('bauhaus');
    expect(result.current.state.polarity).toBe('dark');
    expect(result.current.state.ornamentsEnabled).toBe(false);
    expect(replaceSpy).toHaveBeenCalled();

    const shareUrl = result.current.getShareableUrl('https://design.local/');
    expect(shareUrl).toBe('https://design.local/?style=bauhaus&mode=dark&ornaments=off');

    act(() => {
      result.current.generateRandomAesthetic();
    });

    expect(result.current.state.activePresetId).toMatch(/^random-[a-z0-9]{10}$/);
    expect(result.current.state.randomSeed).toMatch(/^[a-z0-9]{10}$/);
    expect(result.current.preset.id).toBe(result.current.state.activePresetId);
    expect(result.current.getShareableUrl('https://design.local/')).toContain(
      `style=${result.current.state.activePresetId}`,
    );
  });
});
