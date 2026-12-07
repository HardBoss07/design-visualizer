import type { ThemePreset } from '@/types/theme';
import { tagCategory } from '@/styles/presets/_factory';
import { agitprop } from './agitprop';
import { artDeco1925 } from './art-deco-1925';
import { artNouveau } from './art-nouveau';
import { bauhaus } from './bauhaus';
import { blueNoteJazz } from './blue-note-jazz';
import { brutalist } from './brutalist';
import { deStijl } from './de-stijl';
import { japanese } from './japanese';
import { memphisMilano } from './memphis-milano';
import { penguinTriband } from './penguin-triband';
import { popArtBenday } from './pop-art-benday';
import { swiss } from './swiss';
import { vignelli } from './vignelli';
import { xeroxPunkZine } from './xerox-punk-zine';

export const MODERNIST_PRESETS: ThemePreset[] = tagCategory('Modernist & Avant-Garde', [
  agitprop,
  artDeco1925,
  artNouveau,
  bauhaus,
  blueNoteJazz,
  brutalist,
  deStijl,
  japanese,
  memphisMilano,
  penguinTriband,
  popArtBenday,
  swiss,
  vignelli,
  xeroxPunkZine,
]);
