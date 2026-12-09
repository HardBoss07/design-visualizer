import type { OrnamentId, PresetOrnament } from '@/types/theme';
import { NO_ORNAMENT } from '@/types/theme';
import { ARTIFACT_ORNAMENTS } from './artifacts';
import { CIVIC_ORNAMENTS } from './civic';
import { DIGITAL_ORNAMENTS } from './digital';
import { INDUSTRIAL_ORNAMENTS } from './industrial';
import { MATERIAL_ORNAMENTS } from './material';
import { POP_ORNAMENTS } from './pop';

const ALL: readonly PresetOrnament[] = [
  ...INDUSTRIAL_ORNAMENTS,
  ...POP_ORNAMENTS,
  ...DIGITAL_ORNAMENTS,
  ...MATERIAL_ORNAMENTS,
  ...ARTIFACT_ORNAMENTS,
  ...CIVIC_ORNAMENTS,
];

export const ORNAMENTS: Record<OrnamentId, PresetOrnament> = ALL.reduce(
  (catalog, ornament) => {
    catalog[ornament.id] = ornament;
    return catalog;
  },
  { none: NO_ORNAMENT } as Record<OrnamentId, PresetOrnament>,
);

export function ornamentById(id: OrnamentId): PresetOrnament {
  return ORNAMENTS[id] ?? NO_ORNAMENT;
}

export { ORIGINAL_ORNAMENT_IDS } from './originals';
export { NO_ORNAMENT };
