import { tagCategory } from '@/styles/presets/_factory';
import type { ThemePreset } from '@/types/theme';
import { aero } from './aero';
import { amiga } from './amiga';
import { commodore64 } from './commodore-64';
import { frutiger } from './frutiger';
import { frutigerMetro } from './frutiger-metro';
import { gameboy } from './gameboy';
import { macOsAqua } from './mac-os-aqua';
import { mac1bit } from './mac1bit';
import { msdos } from './msdos';
import { nextstepCube } from './nextstep-cube';
import { nokia3310 } from './nokia-3310';
import { teletext } from './teletext';
import { templeos } from './templeos';
import { tui } from './tui';
import { unixCde } from './unix-cde';
import { vhs } from './vhs';
import { winamp } from './winamp';
import { windows95 } from './windows-95';
import { zxSpectrum } from './zx-spectrum';

export const RETRO_PRESETS: ThemePreset[] = tagCategory('Retro OS & Broadcast', [
  aero,
  amiga,
  commodore64,
  frutigerMetro,
  frutiger,
  gameboy,
  macOsAqua,
  mac1bit,
  msdos,
  nextstepCube,
  nokia3310,
  teletext,
  templeos,
  tui,
  unixCde,
  vhs,
  winamp,
  windows95,
  zxSpectrum,
]);
