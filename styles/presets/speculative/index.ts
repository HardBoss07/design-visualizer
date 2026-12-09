import { tagCategory } from '@/styles/presets/_factory';
import type { ThemePreset } from '@/types/theme';
import { academia } from './academia';
import { acid } from './acid';
import { cyberpunkNetrunner } from './cyberpunk-netrunner';
import { geocities } from './geocities';
import { pipboy } from './pipboy';
import { solarpunk } from './solarpunk';
import { vaporwave } from './vaporwave';
import { y2k } from './y2k';

export const SPECULATIVE_PRESETS: ThemePreset[] = tagCategory('Speculative & Subcultural', [
  academia,
  acid,
  cyberpunkNetrunner,
  geocities,
  pipboy,
  solarpunk,
  vaporwave,
  y2k,
]);
