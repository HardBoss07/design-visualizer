import { generateRandomTheme, parseRandomSeed } from '@/lib/random-theme';
import type { ParsedThemeUrlState } from '@/lib/theme-url';
import type { SavedCustomTheme } from '@/store/saved-themes';
import {
  findPresetById,
  getPresetById,
  neighbouringPreset,
  PRESETS,
  randomPresetId,
} from '@/styles/registry';
import type { ThemePreset } from '@/types/theme';
import { NEUTRAL_COLOR_ADJUST } from '@/types/theme';
import type { WorkbenchAction, WorkbenchState } from '../workbench-types';

export function applyCatalogPreset(state: WorkbenchState, preset: ThemePreset): WorkbenchState {
  return {
    ...state,
    activePresetId: preset.id,
    randomSeed: null,
    customPreset: null,
    overrides: {},
    polarity: preset.polarity,
    colorAdjust: NEUTRAL_COLOR_ADJUST,
    inspectedElement: null,
  };
}

function hydrateFromParsedUrl(
  state: WorkbenchState,
  parsed: ParsedThemeUrlState,
  hasHashDiff = false,
): WorkbenchState {
  if (state.urlHydrated) return state;

  const ornamentsEnabled = parsed.ornamentsEnabled ?? state.ornamentsEnabled;
  const hashHydrated = !hasHashDiff;

  if (parsed.randomSeed) {
    const preset = generateRandomTheme(PRESETS, undefined, parsed.randomSeed);
    return {
      ...state,
      urlHydrated: true,
      hashHydrated,
      activePresetId: preset.id,
      randomSeed: parsed.randomSeed,
      customPreset: preset,
      overrides: {},
      polarity: parsed.polarity ?? preset.polarity,
      ornamentsEnabled,
      colorAdjust: NEUTRAL_COLOR_ADJUST,
      inspectedElement: null,
      forcedPreviewState: 'default',
    };
  }

  const found = parsed.presetId ? findPresetById(parsed.presetId) : undefined;
  if (found) {
    return {
      ...applyCatalogPreset(state, found),
      urlHydrated: true,
      hashHydrated,
      polarity: parsed.polarity ?? found.polarity,
      ornamentsEnabled,
    };
  }

  return {
    ...state,
    urlHydrated: true,
    hashHydrated,
    polarity: parsed.polarity ?? state.polarity,
    ornamentsEnabled,
  };
}

function applySavedCustomTheme(state: WorkbenchState, saved: SavedCustomTheme): WorkbenchState {
  const seed = parseRandomSeed(saved.baseStyle);
  if (seed) {
    const preset = generateRandomTheme(PRESETS, undefined, seed);
    return {
      ...state,
      activePresetId: preset.id,
      randomSeed: seed,
      customPreset: preset,
      overrides: saved.overrides,
      polarity: saved.polarity,
      colorAdjust: NEUTRAL_COLOR_ADJUST,
      inspectedElement: null,
      forcedPreviewState: 'default',
    };
  }

  const found = getPresetById(saved.baseStyle);
  return {
    ...applyCatalogPreset(state, found),
    overrides: saved.overrides,
    polarity: saved.polarity,
  };
}

export function handlePresetSelection(
  state: WorkbenchState,
  action: WorkbenchAction,
): WorkbenchState | null {
  switch (action.type) {
    case 'hydrateFromUrl':
      return hydrateFromParsedUrl(state, action.parsed, action.hasHashDiff);
    case 'hydrateHashOverrides':
      return {
        ...state,
        hashHydrated: true,
        overrides: action.overrides ?? state.overrides,
      };
    case 'selectPreset':
      return applyCatalogPreset(state, getPresetById(action.id));
    case 'stepPreset':
      return applyCatalogPreset(state, neighbouringPreset(state.activePresetId, action.direction));
    case 'shuffle':
      return applyCatalogPreset(state, getPresetById(randomPresetId(state.activePresetId)));
    case 'generateRandom':
      return {
        ...state,
        activePresetId: action.preset.id,
        randomSeed: action.seed,
        customPreset: action.preset,
        overrides: {},
        polarity: action.preset.polarity,
        colorAdjust: NEUTRAL_COLOR_ADJUST,
        inspectedElement: null,
        forcedPreviewState: 'default',
      };
    case 'loadSavedTheme':
      return applySavedCustomTheme(state, action.saved);
    default:
      return null;
  }
}
