import type { OrnamentId, PresetOrnament } from '@/types/theme';
import { NO_ORNAMENT } from '@/types/theme';
import { INDUSTRIAL_ORNAMENTS } from './industrial';
import { POP_ORNAMENTS } from './pop';
import { DIGITAL_ORNAMENTS } from './digital';
import { MATERIAL_ORNAMENTS } from './material';
import { ARTIFACT_ORNAMENTS } from './artifacts';

const ALL: readonly PresetOrnament[] = [
  ...INDUSTRIAL_ORNAMENTS,
  ...POP_ORNAMENTS,
  ...DIGITAL_ORNAMENTS,
  ...MATERIAL_ORNAMENTS,
  ...ARTIFACT_ORNAMENTS,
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

export { NO_ORNAMENT };
export { ORIGINAL_ORNAMENT_IDS } from './originals';
