import { tagCategory } from '@/styles/presets/_factory';
import type { ThemePreset } from '@/types/theme';
import { admiraltyChart } from './admiralty-chart';
import { biometricPassport } from './biometric-passport';
import { blueprint } from './blueprint';
import { boardingpass } from './boardingpass';
import { braille } from './braille';
import { broadsheet } from './broadsheet';
import { chalkboard } from './chalkboard';
import { cyanotype1842 } from './cyanotype-1842';
import { dazzle } from './dazzle';
import { galleryPlacard } from './gallery-placard';
import { herbarium } from './herbarium';
import { medical } from './medical';
import { morse } from './morse';
import { patentDrawings } from './patent-drawings';
import { punchCardIbm } from './punch-card-ibm';
import { receipt } from './receipt';
import { redacted } from './redacted';
import { securityGuilloche } from './security-guilloche';
import { thermal } from './thermal';
import { topographic } from './topographic';
import { vinylTestPress } from './vinyl-test-press';

export const INDUSTRIAL_PRESETS: ThemePreset[] = tagCategory('Industrial & Bureaucratic', [
  admiraltyChart,
  biometricPassport,
  blueprint,
  boardingpass,
  braille,
  broadsheet,
  chalkboard,
  cyanotype1842,
  dazzle,
  galleryPlacard,
  herbarium,
  medical,
  morse,
  patentDrawings,
  punchCardIbm,
  receipt,
  redacted,
  securityGuilloche,
  thermal,
  topographic,
  vinylTestPress,
]);
