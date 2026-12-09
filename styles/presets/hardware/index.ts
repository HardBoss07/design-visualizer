import { tagCategory } from '@/styles/presets/_factory';
import type { ThemePreset } from '@/types/theme';
import { apolloDsky } from './apollo-dsky';
import { arcadeCabinet } from './arcade-cabinet';
import { avionics } from './avionics';
import { braunFunctionalism } from './braun-functionalism';
import { cassette } from './cassette';
import { cdjMixer } from './cdj-mixer';
import { cnc } from './cnc';
import { eurorack } from './eurorack';
import { hifi } from './hifi';
import { ibmThinkpad } from './ibm-thinkpad';
import { leicaMSeries } from './leica-m-series';
import { nixieBakelite } from './nixie-bakelite';
import { oscilloscope } from './oscilloscope';
import { sonar } from './sonar';
import { splitflap } from './splitflap';
import { tactile } from './tactile';
import { teenageOp1 } from './teenage-op1';
import { vfd } from './vfd';
import { walkmanSports } from './walkman-sports';

export const HARDWARE_PRESETS: ThemePreset[] = tagCategory('Hardware & Instruments', [
  apolloDsky,
  arcadeCabinet,
  avionics,
  braunFunctionalism,
  cassette,
  cdjMixer,
  cnc,
  eurorack,
  hifi,
  ibmThinkpad,
  leicaMSeries,
  nixieBakelite,
  oscilloscope,
  sonar,
  splitflap,
  tactile,
  teenageOp1,
  vfd,
  walkmanSports,
]);
