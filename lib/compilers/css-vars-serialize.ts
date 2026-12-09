import type { CompactedDesignSpec } from './compactor/types';

function collectReferencedVars(vars: Record<string, string>, referencedCss: string): Set<string> {
  const defined = new Set(Object.keys(vars));
  const referenced = new Set<string>();
  const collect = (text: string): void => {
    for (const match of text.matchAll(/var\((--[\w-]+)/g)) {
      if (defined.has(match[1])) referenced.add(match[1]);
    }
  };
  collect(referencedCss);
  const queue = [...referenced];
  while (queue.length > 0) {
    const name = queue.pop();
    if (name === undefined) continue;
    const value = vars[name];
    if (!value) continue;
    const before = referenced.size;
    collect(value);
    if (referenced.size > before) {
      for (const next of referenced) if (!queue.includes(next)) queue.push(next);
    }
  }
  return referenced;
}

/**
 * Collect the compacted CSS variable map, optionally pruning variables never
 * referenced by `referencedCss` or its transitive alias chain.
 *
 * @param spec Compacted design specification.
 * @param referencedCss Optional emitted CSS body used for dead-variable pruning.
 * @returns Pruned custom-property key/value map.
 */
export function compactedVariableMap(
  spec: CompactedDesignSpec,
  referencedCss?: string,
): Record<string, string> {
  const vars: Record<string, string> = {};
  Object.assign(vars, spec.baseVars, spec.componentBaseVars);
  for (const component of spec.components) Object.assign(vars, component.vars);
  Object.assign(vars, spec.aliases, spec.imageVars);

  if (referencedCss !== undefined) {
    const referenced = collectReferencedVars(vars, referencedCss);
    for (const name of Object.keys(vars)) {
      if (!referenced.has(name)) delete vars[name];
    }
  }

  return vars;
}

/**
 * Serialize a custom-property map into a deterministic CSS rule block.
 *
 * @param vars Custom property declarations.
 * @param selector Target CSS selector (defaults to `:root`).
 * @param extraDeclarations Optional leading declarations such as `color-scheme`.
 * @returns Formatted CSS declaration block.
 */
export function serializeDeclarationBlock(
  vars: Record<string, string>,
  selector = ':root',
  extraDeclarations: readonly string[] = [],
): string {
  const lines = [
    ...extraDeclarations.map((line) => `  ${line}`),
    ...Object.entries(vars).map(([name, value]) => `  ${name}: ${value};`),
  ];
  return `${selector} {\n${lines.join('\n')}\n}`;
}

/**
 * Serialize a compacted design specification into a single `:root` block.
 *
 * @param spec Compacted design specification.
 * @param selector Target CSS selector.
 * @param referencedCss Optional emitted CSS body for dead-variable pruning.
 * @returns Formatted `:root` declaration block.
 */
export function compactedDeclarationBlock(
  spec: CompactedDesignSpec,
  selector = ':root',
  referencedCss?: string,
): string {
  return serializeDeclarationBlock(compactedVariableMap(spec, referencedCss), selector);
}
