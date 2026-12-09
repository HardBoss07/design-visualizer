import type { PresetOrnament } from '@/types/theme';
import type { CompactedDesignSpec } from './compactor/types';
import { ornamentCssBlock } from './ornament-export';
import { siteChromeBaseCss } from './site-chrome-css';

/**
 * Render the site-chrome and ornament CSS block for the standalone stylesheet.
 * Kept as one exact string so exported stylesheet output stays byte-identical.
 */
export function buildOrnamentChromeCss(
  spec: CompactedDesignSpec,
  ornament?: PresetOrnament,
  ornamentsEnabled = true,
): string {
  return `/* 4. Site Chrome & Ornaments */
.dv-ornament {
  position: absolute;
  z-index: 1;
  pointer-events: none;
  overflow: hidden;
}

.dv-ornament svg {
  display: block;
}

.dv-ornament[data-placement="window-bar"] {
  position: sticky;
  top: var(--dv-sticky-top, 0px);
  left: 0;
  right: 0;
  z-index: 20;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.dv-hero-badge-anchor {
  position: relative;
  z-index: 1;
  display: flex;
  justify-content: flex-end;
  max-width: 100%;
  pointer-events: none;
}

.dv-hero-badge-anchor:empty {
  display: none;
}

.dv-hero-badge-anchor .dv-ornament[data-placement="hero-badge"] {
  position: relative;
  inset: auto;
  max-width: 100%;
}

.dv-ornament[data-placement="card-corners"]:not([data-quad="true"]) {
  top: auto;
  left: auto;
  right: 14px;
  bottom: 14px;
}

.dv-ornament,
.dv-ornament * {
  pointer-events: none;
}

${siteChromeBaseCss(spec)}

${ornamentCssBlock(ornament, ornamentsEnabled)}`;
}
