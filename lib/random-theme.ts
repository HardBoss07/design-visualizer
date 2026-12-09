import {
  buildRemixedDirectives,
  collectUniqueMotifs,
  extractPresetTitleToken,
} from '@/lib/random-copy';
import { buildRemixedTokens } from '@/lib/random-remap';
import {
  createRandomSeed,
  createRng,
  hashString,
  parseRandomSeed,
  RANDOM_ID_PREFIX,
  seededShuffle,
} from '@/lib/random-seed';
import type { ThemePreset } from '@/types/theme';
import { COMPONENT_KEYS } from '@/types/theme';

export { parseRandomSeed, RANDOM_ID_PREFIX };

function modalShadow(preset: ThemePreset): string {
  const tally = new Map<string, number>();
  let best = 'none';
  let bestCount = 0;
  for (const key of COMPONENT_KEYS) {
    const shadow = preset.tokens.geometry[key].shadow;
    const next = (tally.get(shadow) ?? 0) + 1;
    tally.set(shadow, next);
    if (next > bestCount) {
      best = shadow;
      bestCount = next;
    }
  }
  return best;
}

function pickRemixSources(presets: readonly ThemePreset[], rng: () => number): ThemePreset[] {
  const pool = seededShuffle(presets, rng);
  const picks: ThemePreset[] = [];
  for (let index = 0; index < 5; index += 1) {
    picks.push(pool[index % pool.length]);
  }
  if (modalShadow(picks[2]) === 'none') {
    const used = new Set(picks.map((preset) => preset.id));
    const replacement =
      pool.find((preset) => !used.has(preset.id) && modalShadow(preset) !== 'none') ??
      pool.find((preset) => modalShadow(preset) !== 'none');
    if (replacement) picks[2] = replacement;
  }
  return picks;
}

/**
 * Synthesize a new aesthetic by remixing coherent token groups from five source presets.
 * Pure with respect to the catalog: no source preset is mutated, and deterministic when `seed` is given.
 *
 * @param presets Catalog presets to remix from.
 * @param previousId Optional previous active preset ID to avoid repeating its seed.
 * @param seed Optional 10-character base36 seed for deterministic reproduction.
 * @returns Complete synthesized {@link ThemePreset}.
 * @throws Error when `presets` is empty.
 */
export function generateRandomTheme(
  presets: readonly ThemePreset[],
  previousId?: string,
  seed?: string,
): ThemePreset {
  if (presets.length === 0) throw new Error('Cannot generate a theme without presets.');

  const previousSeed = previousId ? parseRandomSeed(previousId) : null;
  const resolvedSeed = seed ?? createRandomSeed(previousSeed ?? undefined);
  const [palette, type, geometry, states, texture] = pickRemixSources(
    presets,
    createRng(resolvedSeed),
  );
  const description =
    `A generated hybrid remixing the ${palette.name} palette, ${type.name} typography, ` +
    `${geometry.name} geometry, ${states.name} interaction states, and ${texture.name} surface texture.`;

  const motifs = collectUniqueMotifs([
    ...palette.motifs,
    ...type.motifs,
    ...geometry.motifs,
    ...states.motifs,
    ...texture.motifs,
  ]).slice(0, 4);
  while (motifs.length < 4) {
    motifs.push(`${extractPresetTitleToken(palette)} detail ${motifs.length + 1}`);
  }

  return {
    id: `${RANDOM_ID_PREFIX}${resolvedSeed}`,
    number: String((hashString(resolvedSeed) % 99) + 1).padStart(2, '0'),
    name: `${extractPresetTitleToken(palette)} × ${extractPresetTitleToken(geometry)}`,
    category: palette.category,
    era: palette.era === geometry.era ? palette.era : `${palette.era} / ${geometry.era}`,
    kicker: palette.kicker,
    headline: `${extractPresetTitleToken(palette)} ${extractPresetTitleToken(type)}`,
    subline: description,
    motifs,
    editorial: {
      kicker: palette.editorial.kicker,
      title: `${extractPresetTitleToken(palette)} ${extractPresetTitleToken(type)} Specimen`,
      excerpt: description,
    },
    fontsLabel: type.fontsLabel,
    rulesLabel: geometry.rulesLabel,
    iconStyle: { ...type.iconStyle },
    polarity: palette.polarity,
    tokens: buildRemixedTokens(palette, type, geometry, states, texture),
    imageTreatment: { ...texture.imageTreatment },
    aiDirectives: buildRemixedDirectives(palette, type, geometry, states, texture, description),
    ornament: { ...texture.ornament },
  };
}
