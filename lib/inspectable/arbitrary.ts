import type {
  ArbitraryInspectTarget,
  InspectableElementTarget,
  InspectedElementTarget,
} from '@/types/theme';
import { INSPECTABLE_ELEMENTS } from './registry';
import type { ArbitraryInspectInfo, InspectableDefinition } from './types';

const ARBITRARY_LIMIT = 32;
const arbitraryRegistry = new Map<ArbitraryInspectTarget, ArbitraryInspectInfo>();
let arbitraryCounter = 0;

function readTokenVars(element: HTMLElement): readonly { name: string; value: string }[] {
  if (typeof window === 'undefined' || typeof window.getComputedStyle !== 'function') return [];
  const computed = window.getComputedStyle(element);
  const vars: { name: string; value: string }[] = [];
  for (let index = 0; index < computed.length && vars.length < 12; index += 1) {
    const name = computed.item(index);
    if (!name.startsWith('--ds-')) continue;
    const value = computed.getPropertyValue(name).trim();
    if (value) vars.push({ name, value });
  }
  return vars;
}

/**
 * Snapshots an arbitrary preview element and registers it for the inspector.
 * @param element Any live preview DOM element without a curated target.
 * @returns Stable arbitrary target identifier pointing at the snapshot.
 */
export function registerArbitraryInspect(element: HTMLElement): ArbitraryInspectTarget {
  if (arbitraryRegistry.size >= ARBITRARY_LIMIT) {
    const oldest = arbitraryRegistry.keys().next().value;
    if (oldest) arbitraryRegistry.delete(oldest);
  }
  arbitraryCounter += 1;
  const target: ArbitraryInspectTarget = `inspect-${arbitraryCounter}`;
  arbitraryRegistry.set(target, {
    target,
    label: element.dataset.inspectLabel ?? element.getAttribute('aria-label') ?? element.tagName,
    tag: element.tagName.toLowerCase(),
    className: element.className,
    tokenVars: readTokenVars(element),
  });
  return target;
}

function arbitraryDefinition(info: ArbitraryInspectInfo): InspectableDefinition {
  return {
    target: info.target,
    label: `<${info.tag}>`,
    description: info.tokenVars.length
      ? 'Runtime element. Read-only computed token bindings.'
      : 'Runtime element with no dedicated token group. Read-only.',
    stateTabs: ['default'],
    arbitrary: info,
  };
}

/**
 * Looks up the inspector configuration for a stage element target.
 * @param target Inspectable target identifier or `null` when nothing is selected.
 * @returns Matching `InspectableDefinition`, or `null` when `target` is `null`.
 */
export function inspectableDefinition(
  target: InspectedElementTarget | null,
): InspectableDefinition | null {
  if (!target) return null;
  if (target in INSPECTABLE_ELEMENTS) {
    return INSPECTABLE_ELEMENTS[target as InspectableElementTarget];
  }
  const arbitrary = arbitraryRegistry.get(target as ArbitraryInspectTarget);
  return arbitrary ? arbitraryDefinition(arbitrary) : null;
}
