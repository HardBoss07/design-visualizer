/**
 * Opt-in signature trinkets. Every ornament is authored data, never a global
 * decoration: the preview only renders it through <PresetOrnamentLayer />.
 */

export type OrnamentId =
  | 'none'
  | 'hazard-stripe'
  | 'rack-screws'
  | 'torn-receipt'
  | 'tilted-stamp'
  | 'subway-tracks'
  | 'traffic-lights'
  | 'win95-titlebar'
  | 'next-dock'
  | 'c64-cursor'
  | 'spectrum-ribbon'
  | 'breach-hex'
  | 'metro-flourish'
  | 'cde-pager'
  | 'nokia-bars'
  | 'speaker-grille'
  | 'rotary-encoders'
  | 'dsky-annunciator'
  | 'sport-stripe'
  | 'nixie-mesh'
  | 'shutter-dial'
  | 'coin-op-badge'
  | 'trackpoint-tri'
  | 'vu-meter'
  | 'deco-sunburst'
  | 'nouveau-arch'
  | 'mondrian-blocks'
  | 'memphis-confetti'
  | 'comic-starburst'
  | 'hanko-seal'
  | 'triband-rule'
  | 'vinyl-spindle'
  | 'masking-tape'
  | 'kbd-shortcut'
  | 'm3-pill-cluster'
  | 'mica-accent-pill'
  | 'brutal-sticker'
  | 'arch-tile'
  | 'stitch-seam'
  | 'kintsugi-vein'
  | 'prism-seal'
  | 'bento-status-dot'
  | 'guilloche-wave'
  | 'compass-rose'
  | 'plate-registration'
  | 'rubric-dropcap'
  | 'orbital-reticle'
  | 'catalog-plate'
  | 'hollerith-holes'
  | 'groove-rings';

export type OrnamentPlacement =
  | 'window-bar'
  | 'hero-top-bar'
  | 'hero-edges'
  | 'hero-badge'
  | 'card-corners'
  | 'card-header'
  | 'stage-margin'
  | 'none';

export interface PresetOrnament {
  id: OrnamentId;
  name: string;
  placement: OrnamentPlacement;
  description: string;
  /** Exact inline SVG. Concrete <path>, <circle> or <rect> geometry only. */
  svgMarkup: string;
  /** Standalone CSS rules keyed to .dv-ornament[data-ornament="id"]. */
  cssRules: string;
}

export const NO_ORNAMENT: PresetOrnament = {
  id: 'none',
  name: 'None',
  placement: 'none',
  description: 'Clean surface without decorative ornaments.',
  svgMarkup: '',
  cssRules: '',
};
