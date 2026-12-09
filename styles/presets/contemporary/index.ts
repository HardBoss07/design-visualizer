import { tagCategory } from '@/styles/presets/_factory';
import type { ThemePreset } from '@/types/theme';
import { bentoApple } from './bento-apple';
import { claymorphism } from './claymorphism';
import { dichroicFoil } from './dichroic-foil';
import { eink } from './eink';
import { flatDesignMetro } from './flat-design-metro';
import { fluentMica } from './fluent-mica';
import { glassmorphism } from './glassmorphism';
import { kintsugiUrushi } from './kintsugi-urushi';
import { linearCraft } from './linear-craft';
import { materialYou } from './material-you';
import { mediterraneanTerracotta } from './mediterranean-terracotta';
import { neoBrutalism } from './neo-brutalism';
import { neumorphism } from './neumorphism';
import { risograph } from './risograph';
import { scandinavianLinen } from './scandinavian-linen';
import { wabisabi } from './wabisabi';

export const CONTEMPORARY_PRESETS: ThemePreset[] = tagCategory('Contemporary & Tactile', [
  bentoApple,
  claymorphism,
  dichroicFoil,
  eink,
  flatDesignMetro,
  fluentMica,
  glassmorphism,
  kintsugiUrushi,
  linearCraft,
  materialYou,
  mediterraneanTerracotta,
  neoBrutalism,
  neumorphism,
  risograph,
  scandinavianLinen,
  wabisabi,
]);
