import { isPlainObject } from '@/lib/merge-tokens';
import {
  COMPONENT_KEYS,
  type DeepPartial,
  type PresetOrnament,
  type ThemeTokens,
} from '@/types/theme';

/** Portable token slices that can be exported and applied independently. */
export type TokenGroupKey = 'colors' | 'typography' | 'geometry' | 'states' | 'ornament';

/** Envelope written when exporting a single token group. */
export interface TokenGroupBackup {
  version: 1;
  kind: 'design-visualizer-token-group';
  group: TokenGroupKey;
  exportedAt: string;
  tokens: DeepPartial<ThemeTokens>;
  ornament?: { id: string; name: string; placement: string; enabled: boolean };
}

/** Token path and value pair applied by the workbench override setter. */
export interface TokenGroupEntry {
  path: string[];
  value: unknown;
}

const TOKEN_GROUPS: readonly TokenGroupKey[] = [
  'colors',
  'typography',
  'geometry',
  'states',
  'ornament',
];

const GROUP_ROOT: Record<Exclude<TokenGroupKey, 'ornament'>, string> = {
  colors: 'colors',
  typography: 'typography',
  geometry: 'geometry',
  states: 'geometry',
};

const FORBIDDEN_KEYS = new Set(['__proto__', 'constructor', 'prototype']);

function isTokenGroup(value: unknown): value is TokenGroupKey {
  return typeof value === 'string' && (TOKEN_GROUPS as readonly string[]).includes(value);
}

function isStringLeafTree(value: unknown, depth = 0): boolean {
  if (depth > 6) return false;
  if (typeof value === 'string') return true;
  if (!isPlainObject(value)) return false;
  const entries = Object.entries(value);
  if (entries.length === 0) return false;
  return entries.every(
    ([key, child]) => !FORBIDDEN_KEYS.has(key) && isStringLeafTree(child, depth + 1),
  );
}

function groupTokens(group: TokenGroupKey, tokens: ThemeTokens): DeepPartial<ThemeTokens> {
  if (group === 'colors') return { colors: tokens.colors };
  if (group === 'typography') return { typography: tokens.typography };
  if (group === 'geometry') return { geometry: tokens.geometry };

  const geometry: Record<string, { states: unknown }> = {};
  for (const key of COMPONENT_KEYS) {
    geometry[key] = { states: tokens.geometry[key].states };
  }
  return { geometry } as DeepPartial<ThemeTokens>;
}

/**
 * Serialize one token group from the resolved theme into a portable JSON payload.
 * @param group Token slice to export.
 * @param tokens Resolved tokens currently shown on the stage.
 * @param context Current ornament metadata and visibility for the ornament group.
 * @returns Pretty-printed JSON string.
 */
export function serializeTokenGroup(
  group: TokenGroupKey,
  tokens: ThemeTokens,
  context: { ornamentsEnabled: boolean; ornament: PresetOrnament },
): string {
  const payload: TokenGroupBackup = {
    version: 1,
    kind: 'design-visualizer-token-group',
    group,
    exportedAt: new Date().toISOString(),
    tokens: group === 'ornament' ? {} : groupTokens(group, tokens),
  };
  if (group === 'ornament') {
    payload.ornament = {
      id: context.ornament.id,
      name: context.ornament.name,
      placement: context.ornament.placement,
      enabled: context.ornamentsEnabled,
    };
  }
  return JSON.stringify(payload, null, 2);
}

function isOrnamentSnapshot(value: unknown): value is NonNullable<TokenGroupBackup['ornament']> {
  if (!isPlainObject(value)) return false;
  return (
    typeof value.id === 'string' &&
    typeof value.name === 'string' &&
    typeof value.placement === 'string' &&
    typeof value.enabled === 'boolean'
  );
}

/**
 * Parse and strictly validate a single token-group JSON payload.
 * @param rawJson Imported JSON text.
 * @returns Validated backup, or `null` when the payload is malformed or unsafe.
 */
export function parseTokenGroupBackup(rawJson: string): TokenGroupBackup | null {
  try {
    const parsed: unknown = JSON.parse(rawJson);
    if (!isPlainObject(parsed)) return null;
    if (parsed.kind !== 'design-visualizer-token-group' || parsed.version !== 1) return null;
    if (!isTokenGroup(parsed.group) || !isPlainObject(parsed.tokens)) return null;

    const group = parsed.group;
    if (group === 'ornament') {
      if (!isOrnamentSnapshot(parsed.ornament)) return null;
      return {
        version: 1,
        kind: 'design-visualizer-token-group',
        group,
        exportedAt: typeof parsed.exportedAt === 'string' ? parsed.exportedAt : '',
        tokens: {},
        ornament: parsed.ornament,
      };
    }

    const root = GROUP_ROOT[group];
    const keys = Object.keys(parsed.tokens);
    if (keys.length !== 1 || keys[0] !== root) return null;
    const slice = (parsed.tokens as Record<string, unknown>)[root];
    if (!isStringLeafTree(slice)) return null;

    return {
      version: 1,
      kind: 'design-visualizer-token-group',
      group,
      exportedAt: typeof parsed.exportedAt === 'string' ? parsed.exportedAt : '',
      tokens: parsed.tokens as DeepPartial<ThemeTokens>,
    };
  } catch {
    return null;
  }
}

/**
 * Map a validated token group to override paths the workbench can apply.
 * @param backup Validated token group payload.
 * @returns One override entry for whole groups, eight for state slices, none for ornaments.
 */
export function tokenGroupEntries(backup: TokenGroupBackup): readonly TokenGroupEntry[] {
  if (backup.group === 'ornament') return [];
  if (backup.group !== 'states') {
    const root = GROUP_ROOT[backup.group];
    return [{ path: [root], value: (backup.tokens as Record<string, unknown>)[root] }];
  }

  const geometry = backup.tokens.geometry;
  if (!isPlainObject(geometry)) return [];
  const entries: TokenGroupEntry[] = [];
  for (const key of COMPONENT_KEYS) {
    const component = geometry[key];
    if (!isPlainObject(component) || component.states === undefined) continue;
    entries.push({ path: ['geometry', key, 'states'], value: component.states });
  }
  return entries;
}
