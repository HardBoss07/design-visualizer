import type { ThemePreset } from '@/types/theme';
import { dazzle } from './dazzle';
import { vignelli } from './vignelli';
import { morse } from './morse';
import { braille } from './braille';
import { redacted } from './redacted';
import { receipt } from './receipt';
import { biometricPassport } from './biometric-passport';
import { admiraltyChart } from './admiralty-chart';
import { cyanotype1842 } from './cyanotype-1842';
import { illuminatedRubric } from './illuminated-rubric';
import { celestialAstrolabe } from './celestial-astrolabe';
import { galleryPlacard } from './gallery-placard';
import { punchCardIbm } from './punch-card-ibm';
import { vinylTestPress } from './vinyl-test-press';

export const ESOTERIC_PRESETS: ThemePreset[] = [
  dazzle,
  vignelli,
  morse,
  braille,
  redacted,
  receipt,
  biometricPassport,
  admiraltyChart,
  cyanotype1842,
  illuminatedRubric,
  celestialAstrolabe,
  galleryPlacard,
  punchCardIbm,
  vinylTestPress,
];
