import type { OrnamentId } from '@/types/theme';

/**
 * Authentic trinkets for the original presets. Only styles built around a
 * physical or OS artifact keep one; every other style is intentionally clean.
 * The decoration is attached once during registry assembly.
 */
export const ORIGINAL_ORNAMENT_IDS: Readonly<Record<string, OrnamentId>> = {
  cassette: 'hazard-stripe',
  tactile: 'speaker-grille',
  avionics: 'dsky-annunciator',
  hifi: 'vu-meter',
  eurorack: 'rack-screws',
  sonar: 'compass-rose',
  japanese: 'hanko-seal',
  brutalist: 'brutal-sticker',
  wabisabi: 'kintsugi-vein',
  vignelli: 'subway-tracks',
  redacted: 'tilted-stamp',
  receipt: 'torn-receipt',
};
