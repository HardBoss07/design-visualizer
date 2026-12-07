import type { ThemePreset } from '@/types/theme';
import { tagCategory } from '@/styles/presets/_factory';
import { celestialAstrolabe } from './celestial-astrolabe';
import { illuminatedRubric } from './illuminated-rubric';
import { medieval } from './medieval';
import { stainedglass } from './stainedglass';
import { tarot } from './tarot';
import { ukiyoEWoodblock } from './ukiyo-e-woodblock';

export const ANCIENT_PRESETS: ThemePreset[] = tagCategory('Ancient & Sacred', [
  celestialAstrolabe,
  illuminatedRubric,
  medieval,
  stainedglass,
  tarot,
  ukiyoEWoodblock,
]);
