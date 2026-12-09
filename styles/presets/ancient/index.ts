import { tagCategory } from '@/styles/presets/_factory';
import type { ThemePreset } from '@/types/theme';
import { baroqueRococo } from './baroque-rococo';
import { byzantineMosaic } from './byzantine-mosaic';
import { celestialAstrolabe } from './celestial-astrolabe';
import { cuneiformEpigraphic } from './cuneiform-epigraphic';
import { egyptianHieroglyphic } from './egyptian-hieroglyphic';
import { illuminatedRubric } from './illuminated-rubric';
import { islamicGeometricKufic } from './islamic-geometric-kufic';
import { medieval } from './medieval';
import { portolanSeaChart } from './portolan-sea-chart';
import { renaissanceHumanist } from './renaissance-humanist';
import { stainedglass } from './stainedglass';
import { tarot } from './tarot';
import { ukiyoEWoodblock } from './ukiyo-e-woodblock';
import { victorianChromolithography } from './victorian-chromolithography';

export const ANCIENT_PRESETS: ThemePreset[] = tagCategory('Ancient & Sacred', [
  cuneiformEpigraphic,
  egyptianHieroglyphic,
  byzantineMosaic,
  islamicGeometricKufic,
  portolanSeaChart,
  renaissanceHumanist,
  baroqueRococo,
  victorianChromolithography,
  celestialAstrolabe,
  illuminatedRubric,
  medieval,
  stainedglass,
  tarot,
  ukiyoEWoodblock,
]);
