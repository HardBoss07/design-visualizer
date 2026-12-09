import { tagCategory } from '@/styles/presets/_factory';
import type { ThemePreset } from '@/types/theme';
import { agitprop } from './agitprop';
import { artDeco1925 } from './art-deco-1925';
import { artNouveau } from './art-nouveau';
import { artsAndCrafts } from './arts-and-crafts';
import { bauhaus } from './bauhaus';
import { blueNoteJazz } from './blue-note-jazz';
import { brutalist } from './brutalist';
import { dadaismPhotomontage } from './dadaism-photomontage';
import { deStijl } from './de-stijl';
import { deconstructivistRayGun } from './deconstructivist-ray-gun';
import { futurism } from './futurism';
import { japanese } from './japanese';
import { memphisMilano } from './memphis-milano';
import { penguinTriband } from './penguin-triband';
import { popArtBenday } from './pop-art-benday';
import { psychedelicPoster } from './psychedelic-poster';
import { swiss } from './swiss';
import { vignelli } from './vignelli';
import { xeroxPunkZine } from './xerox-punk-zine';

export const MODERNIST_PRESETS: ThemePreset[] = tagCategory('Modernist & Avant-Garde', [
  agitprop,
  artDeco1925,
  artNouveau,
  artsAndCrafts,
  bauhaus,
  blueNoteJazz,
  brutalist,
  dadaismPhotomontage,
  deStijl,
  deconstructivistRayGun,
  futurism,
  japanese,
  memphisMilano,
  penguinTriband,
  popArtBenday,
  psychedelicPoster,
  swiss,
  vignelli,
  xeroxPunkZine,
]);
