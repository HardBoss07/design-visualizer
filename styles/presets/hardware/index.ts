import type { ThemePreset } from '@/types/theme';
import { cassette } from './cassette';
import { tactile } from './tactile';
import { avionics } from './avionics';
import { hifi } from './hifi';
import { oscilloscope } from './oscilloscope';
import { vfd } from './vfd';
import { eurorack } from './eurorack';
import { cnc } from './cnc';
import { sonar } from './sonar';
import { braunFunctionalism } from './braun-functionalism';
import { teenageOp1 } from './teenage-op1';
import { apolloDsky } from './apollo-dsky';
import { walkmanSports } from './walkman-sports';
import { nixieBakelite } from './nixie-bakelite';
import { leicaMSeries } from './leica-m-series';
import { arcadeCabinet } from './arcade-cabinet';
import { ibmThinkpad } from './ibm-thinkpad';
import { cdjMixer } from './cdj-mixer';

export const HARDWARE_PRESETS: ThemePreset[] = [
  cassette,
  tactile,
  avionics,
  hifi,
  oscilloscope,
  vfd,
  eurorack,
  cnc,
  sonar,
  braunFunctionalism,
  teenageOp1,
  apolloDsky,
  walkmanSports,
  nixieBakelite,
  leicaMSeries,
  arcadeCabinet,
  ibmThinkpad,
  cdjMixer,
];
