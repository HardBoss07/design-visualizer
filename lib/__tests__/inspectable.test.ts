import { describe, expect, it } from 'vitest';
import {
  inspectableDefinition,
  INSPECTABLE_ELEMENTS,
  registerArbitraryInspect,
} from '@/lib/inspectable';

describe('inspectable registry', () => {
  it('resolves curated targets and arbitrary runtime elements', () => {
    expect(inspectableDefinition(null)).toBeNull();
    expect(inspectableDefinition('buttonPrimary')).toBe(INSPECTABLE_ELEMENTS.buttonPrimary);

    const element = document.createElement('div');
    element.className = 'ds-card';
    element.setAttribute('aria-label', 'Runtime card');
    document.body.append(element);

    const target = registerArbitraryInspect(element);
    const definition = inspectableDefinition(target);

    expect(target).toMatch(/^inspect-/);
    expect(definition?.label).toBe('<div>');
    expect(definition?.arbitrary).toMatchObject({
      target,
      tag: 'div',
      label: 'Runtime card',
      className: 'ds-card',
    });
    expect(definition?.arbitrary?.tokenVars).toEqual([]);

    element.remove();
  });
});
