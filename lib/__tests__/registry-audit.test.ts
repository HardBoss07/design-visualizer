import { parse } from 'culori';
import { describe, expect, it } from 'vitest';
import { PRESET_COUNT, PRESETS } from '@/styles/registry';
import { COMPONENT_KEYS } from '@/types/theme';

describe('full preset catalog schema audit', () => {
  it('validates all 144 presets have unique identifiers, valid colors, and complete geometries', () => {
    expect(PRESETS).toHaveLength(144);
    expect(PRESET_COUNT).toBe(144);

    const ids = new Set<string>();
    const numbers = new Set<string>();

    for (const preset of PRESETS) {
      expect(ids.has(preset.id), `duplicate id ${preset.id}`).toBe(false);
      expect(numbers.has(preset.number), `duplicate number ${preset.number}`).toBe(false);
      ids.add(preset.id);
      numbers.add(preset.number);

      expect(preset.name.trim().length).toBeGreaterThan(0);
      expect(preset.headline.trim().length).toBeGreaterThan(0);
      expect(preset.motifs.length).toBeGreaterThanOrEqual(1);
      expect(Number.isFinite(preset.tokens.texture.opacity)).toBe(true);
      expect(Number.isFinite(preset.imageTreatment.overlayOpacity)).toBe(true);

      for (const [slot, color] of Object.entries(preset.tokens.colors)) {
        expect(parse(color), `${preset.id}.${slot} unparseable: ${color}`).toBeDefined();
      }

      for (const key of COMPONENT_KEYS) {
        const component = preset.tokens.geometry[key];
        expect(component, `${preset.id} missing geometry.${key}`).toBeDefined();
        expect(component.radius.tl.trim().length).toBeGreaterThan(0);
        expect(component.radius.tr.trim().length).toBeGreaterThan(0);
        expect(component.radius.br.trim().length).toBeGreaterThan(0);
        expect(component.radius.bl.trim().length).toBeGreaterThan(0);
      }

      expect(preset.ornament.id.trim().length).toBeGreaterThan(0);
      if (preset.ornament.id !== 'none') {
        expect(preset.ornament.svgMarkup.trim().startsWith('<svg')).toBe(true);
      }
    }
  });
});
