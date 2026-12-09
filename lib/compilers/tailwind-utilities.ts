import { isNoopGeometryValue } from './compactor/geometry';
import type {
  CompactedComponent,
  CompactedDesignSpec,
  CompactedGeometryKey,
} from './compactor/types';
import { SOURCE_THEME_COLORS } from './tailwind-theme';

function resolveUtilityColor(value: string): string {
  const match = value.match(/^var\((--[\w-]+)\)$/);
  return match ? (SOURCE_THEME_COLORS[match[1]] ?? value) : value;
}

function findCompactedComponent(
  spec: CompactedDesignSpec,
  slug: string,
): CompactedComponent | undefined {
  return spec.components.find((entry) => entry.slug === slug);
}

function resolveUtilityVar(
  spec: CompactedDesignSpec,
  slug: string,
  key: CompactedGeometryKey,
  prefix: string,
): string {
  const component = findCompactedComponent(spec, slug);
  if (!component?.deltas.includes(key)) return `var(--${prefix}-comp)`;
  return `var(--${prefix}-${slug})`;
}

function componentColorValue(spec: CompactedDesignSpec, slug: string, property: string): string {
  const value = findCompactedComponent(spec, slug)?.vars[`--ds-${slug}-${property}`];
  return value ? resolveUtilityColor(value) : 'transparent';
}

function buildGeometryDeclarations(spec: CompactedDesignSpec, slug: string): string {
  const component = findCompactedComponent(spec, slug);
  const declarations = [
    `  border: ${resolveUtilityVar(spec, slug, 'border', 'border')};`,
    `  border-radius: ${resolveUtilityVar(spec, slug, 'radius', 'radius')};`,
  ];
  if (
    component &&
    (component.deltas.includes('shadow') ||
      !isNoopGeometryValue('shadow', component.geometry.shadow))
  ) {
    declarations.push(`  box-shadow: ${resolveUtilityVar(spec, slug, 'shadow', 'shadow')};`);
  }
  if (
    component &&
    (component.deltas.includes('cornerShape') ||
      !isNoopGeometryValue('cornerShape', component.geometry.cornerShape))
  ) {
    declarations.push(`  corner-shape: ${resolveUtilityVar(spec, slug, 'cornerShape', 'corner')};`);
  }
  if (
    component &&
    (component.deltas.includes('clipPath') ||
      !isNoopGeometryValue('clipPath', component.geometry.clipPath))
  ) {
    declarations.push(`  clip-path: ${resolveUtilityVar(spec, slug, 'clipPath', 'clip')};`);
  }
  return declarations.join('\n');
}

function buildStateUtilityRules(spec: CompactedDesignSpec, slug: string): string {
  const component = findCompactedComponent(spec, slug);
  if (!component) return '';
  const hoverTransform = component.vars[`--ds-${slug}-hover-transform`];
  const lines = [
    '  &:hover {',
    `    background-color: var(--color-ds-${slug}-hover);`,
    `    color: ${componentColorValue(spec, slug, 'hover-text')};`,
    `    border-color: ${componentColorValue(spec, slug, 'hover-border')};`,
  ];
  if (hoverTransform && hoverTransform !== 'none') {
    lines.push(`    transform: ${hoverTransform};`);
  }
  lines.push(
    '  }',
    '  &:active {',
    `    background-color: var(--color-ds-${slug}-active);`,
    `    color: ${componentColorValue(spec, slug, 'active-text')};`,
    `    border-color: ${componentColorValue(spec, slug, 'active-border')};`,
  );
  if (hoverTransform && hoverTransform !== 'none') lines.push('    transform: none;');
  lines.push(
    '  }',
    '  &:focus-visible {',
    `    outline: var(--ds-${slug}-focus-width, var(--ds-comp-focus-width)) solid ${componentColorValue(spec, slug, 'focus-color')};`,
    `    outline-offset: var(--ds-${slug}-focus-offset, var(--ds-comp-focus-offset));`,
    '  }',
  );
  if (spec.statefulSlugs.includes(slug)) {
    lines.push(
      "  &[data-state='on'] {",
      `    background-color: var(--color-ds-${slug}-on);`,
      `    color: ${componentColorValue(spec, slug, 'on-text')};`,
      `    border-color: ${componentColorValue(spec, slug, 'on-border')};`,
      '  }',
      "  &[data-state='off'] {",
      `    background-color: var(--color-ds-${slug}-off);`,
      `    color: ${componentColorValue(spec, slug, 'off-text')};`,
      `    border-color: ${componentColorValue(spec, slug, 'off-border')};`,
      '  }',
    );
  }
  return lines.join('\n');
}

/**
 * Emit Tailwind CSS v4 `@utility` blocks for all core UI components.
 *
 * @param spec Compacted design specification.
 * @returns Concatenated component `@utility` definitions.
 */
export function buildComponentUtilities(spec: CompactedDesignSpec): string {
  const thumbRadius = resolveUtilityVar(spec, 'toggle', 'radius', 'radius');
  const material = spec.tokens.surfaceMaterial;
  const materialDecls = [
    material?.surfaceGradient && material.surfaceGradient !== 'none'
      ? '  background-image: var(--ds-surface-gradient);'
      : '',
    material?.backdropBlur && material.backdropBlur !== 'none'
      ? '  -webkit-backdrop-filter: var(--ds-backdrop-blur);\n  backdrop-filter: var(--ds-backdrop-blur);'
      : '',
  ]
    .filter(Boolean)
    .join('\n');
  const surfaceExtra = materialDecls ? `\n${materialDecls}` : '';
  const blocks = [
    `@utility ds-surface {
  background-color: ${componentColorValue(spec, 'card', 'bg')};${surfaceExtra}
${buildGeometryDeclarations(spec, 'card')}
${buildStateUtilityRules(spec, 'card')}
}`,
    `@utility ds-surface-alt {
  background-color: var(--color-ds-surface-alt);${surfaceExtra}
${buildGeometryDeclarations(spec, 'card')}
}`,
    `@utility ds-inset {
  background-color: var(--color-ds-inset);
  color: var(--ds-inset-text);
  font-family: var(--font-mono);
${buildGeometryDeclarations(spec, 'input')}
}`,
    `@utility ds-badge {
  background-color: ${componentColorValue(spec, 'badge', 'bg')};
  color: ${componentColorValue(spec, 'badge', 'text')};
  padding: 0.25rem 0.6rem;
  font-family: var(--font-mono);
  font-size: 0.68rem;
${buildGeometryDeclarations(spec, 'badge')}
${buildStateUtilityRules(spec, 'badge')}
}`,
    `@utility ds-btn-primary {
  background-color: ${componentColorValue(spec, 'button-primary', 'bg')};
  color: ${componentColorValue(spec, 'button-primary', 'text')};
  padding: 0.625rem 1rem;
  font-family: var(--font-mono);
  font-weight: 700;
${buildGeometryDeclarations(spec, 'button-primary')}
${buildStateUtilityRules(spec, 'button-primary')}
}`,
    `@utility ds-btn-secondary {
  background-color: ${componentColorValue(spec, 'button-secondary', 'bg')};
  color: ${componentColorValue(spec, 'button-secondary', 'text')};
  padding: 0.625rem 1rem;
  font-family: var(--font-mono);
  font-weight: 600;
${buildGeometryDeclarations(spec, 'button-secondary')}
${buildStateUtilityRules(spec, 'button-secondary')}
}`,
    `@utility ds-input {
  background-color: ${componentColorValue(spec, 'input', 'bg')};
  color: ${componentColorValue(spec, 'input', 'text')};
  font-family: var(--font-mono);
${buildGeometryDeclarations(spec, 'input')}
${buildStateUtilityRules(spec, 'input')}
}`,
    `@utility ds-tab {
  background-color: ${componentColorValue(spec, 'tab', 'bg')};
  color: ${componentColorValue(spec, 'tab', 'text')};
  padding: 0.4rem 0.7rem;
  font-family: var(--font-mono);
  font-size: 0.68rem;
${buildGeometryDeclarations(spec, 'tab')}
${buildStateUtilityRules(spec, 'tab')}
}`,
    `@utility ds-switch {
  background-color: ${componentColorValue(spec, 'toggle', 'off-bg')};
  width: 46px;
  height: 25px;
  padding: 2px;
  display: inline-flex;
  align-items: center;
  justify-content: flex-start;
${buildGeometryDeclarations(spec, 'toggle')}
${buildStateUtilityRules(spec, 'toggle')}
  &[data-state='on'] {
    justify-content: flex-end;
  }
  &[data-state='off'] {
    justify-content: flex-start;
  }
  & .ds-switch-thumb {
    width: 15px;
    height: 15px;
    flex: none;
    border-radius: ${thumbRadius};
    background-color: ${componentColorValue(spec, 'toggle', 'off-indicator')};
    transition: background-color 160ms ease;
  }
  &[data-state='on'] .ds-switch-thumb {
    background-color: ${componentColorValue(spec, 'toggle', 'on-indicator')};
  }
}`,
    `@utility ds-alert {
  background-color: ${componentColorValue(spec, 'alert', 'bg')};
  color: ${componentColorValue(spec, 'alert', 'text')};
  padding: 0.7rem 0.85rem;
  font-size: 0.74rem;
${buildGeometryDeclarations(spec, 'alert')}
${buildStateUtilityRules(spec, 'alert')}
}`,
  ];
  return blocks.join('\n');
}
