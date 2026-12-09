import { ORIGINAL_ORNAMENT_IDS, ornamentById } from '@/styles/presets/ornaments';
import type { ThemePreset } from '@/types/theme';

const SEVERE_DISPLAY_CLEARANCE_IDS: ReadonlySet<string> = new Set([
  'byzantine-mosaic',
  'baroque-rococo',
  'victorian-chromolithography',
  'ukiyo-e-woodblock',
  'biometric-passport',
  'cyanotype-1842',
  'security-guilloche',
  'japanese',
  'memphis-milano',
  'vignelli',
  'teenage-op1',
  'frutiger-metro',
  'mac-os-aqua',
  'tui',
  'flat-design-metro',
  'kintsugi-urushi',
  'solarpunk',
  'medieval',
]);

const BORDERLINE_DISPLAY_CLEARANCE_IDS: ReadonlySet<string> = new Set([
  'admiralty-chart',
  'gallery-placard',
  'herbarium',
  'medical',
  'vinyl-test-press',
  'penguin-triband',
  'frutiger',
  'ibm-corporate-design',
  'arco-tdesign',
  'salesforce-slds',
  'atlassian-design-system',
  'ant-design',
  'geocities',
]);

/**
 * Attach authentic ornaments to presets that declare one in the original
 * catalog mapping when no explicit ornament is already set on the preset.
 *
 * @param preset Authored preset entry.
 * @returns Preset with resolved {@link PresetOrnament}.
 */
export function applyAuthoredOrnament(preset: ThemePreset): ThemePreset {
  if (preset.ornament.id !== 'none') return preset;
  const ornamentId = ORIGINAL_ORNAMENT_IDS[preset.id];
  return ornamentId ? { ...preset, ornament: ornamentById(ornamentId) } : preset;
}

/**
 * Apply display line-height and bottom clearance defaults for presets with
 * tall calligraphic, blackletter, or accented display glyphs.
 *
 * @param preset Preset entry.
 * @returns Preset with display clearance defaults filled when needed.
 */
export function applyDisplayClearance(preset: ThemePreset): ThemePreset {
  if (SEVERE_DISPLAY_CLEARANCE_IDS.has(preset.id)) {
    return {
      ...preset,
      tokens: {
        ...preset.tokens,
        typography: {
          ...preset.tokens.typography,
          displayLineHeight: preset.tokens.typography.displayLineHeight ?? '1.28',
          displayPaddingBottom: preset.tokens.typography.displayPaddingBottom ?? '0.35em',
        },
      },
    };
  }
  if (BORDERLINE_DISPLAY_CLEARANCE_IDS.has(preset.id)) {
    return {
      ...preset,
      tokens: {
        ...preset.tokens,
        typography: {
          ...preset.tokens.typography,
          displayLineHeight: preset.tokens.typography.displayLineHeight ?? '1.22',
          displayPaddingBottom: preset.tokens.typography.displayPaddingBottom ?? '0.22em',
        },
      },
    };
  }
  return preset;
}

/**
 * Synchronize a preset's sequential catalog number and numbered display title.
 *
 * @param preset Preset entry.
 * @param number Zero-padded sequential number string.
 * @returns Normalized preset entry.
 */
export function normalizePresetNumber(preset: ThemePreset, number: string): ThemePreset {
  const normalizedName = preset.name.replace(/^\s*\d+\.\s*/, `${number}. `);
  if (preset.number === number && preset.name === normalizedName) return preset;
  return { ...preset, number, name: normalizedName };
}
