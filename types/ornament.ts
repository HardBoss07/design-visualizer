/**
 * Opt-in signature ornaments. Every ornament is authored data, never a global
 * decoration: the preview only renders it through PresetOrnamentLayer.
 */

/** Identifier for every authored preset ornament or `"none"`. */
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
  | 'groove-rings'
  | 'ppi-sweep'
  | 'attitude-horizon'
  | 'analog-vu-needle'
  | 'splitflap-header'
  | 'oscilloscope-graticule'
  | 'vfd-filament'
  | 'cnc-caliper-rule'
  | 'teletext-header'
  | 'vhs-osd-play'
  | 'msdos-menubar'
  | 'amiga-titlebar'
  | 'gameboy-bezel-led'
  | 'winamp-eq-bar'
  | 'templeos-sprite-bar'
  | 'aero-glass-orb'
  | 'xerox-star-window'
  | 'terminal-prompt-bar'
  | 'constructivist-wedge'
  | 'bauhaus-triad'
  | 'liquid-bloom'
  | 'zine-safety-pin'
  | 'raygun-smudge'
  | 'swiss-grid-cross'
  | 'dada-cutout'
  | 'futurist-vectors'
  | 'wax-seal'
  | 'tesserae-border'
  | 'chiseled-pediment'
  | 'kufic-cartouche'
  | 'chrome-litho-ribbon'
  | 'botanical-specimen-tag'
  | 'manila-classified-tab'
  | 'stencil-batch-mark'
  | 'chalk-eraser-ledge'
  | 'library-catalog-stamp'
  | 'cartouche-scarab'
  | 'stained-rose-window'
  | 'tarot-arcana-frame'
  | 'clay-pill-puff'
  | 'neumorphic-dial'
  | 'riso-reg-marks'
  | 'pipboy-vats-reticle'
  | 'vaporwave-bust-win'
  | 'solarpunk-leaf-panel'
  | 'acid-chrome-shard'
  | 'geocities-counter'
  | 'y2k-chrome-pill'
  | 'eink-folio-mark'
  | 'govuk-crown-bar'
  | 'nasa-worm-rule'
  | 'nyc-bullet-cluster'
  | 'bbc-blocks-bar'
  | 'ibm-eight-bar'
  | 'swiss-cross-rule';

/** Stage anchor region where an ornament mounts. */
export type OrnamentPlacement =
  | 'window-bar'
  | 'hero-top-bar'
  | 'hero-edges'
  | 'hero-badge'
  | 'card-corners'
  | 'card-header'
  | 'stage-margin'
  | 'none';

/** Authored ornament metadata, inline SVG markup, and scoped CSS rules. */
export interface PresetOrnament {
  id: OrnamentId;
  name: string;
  placement: OrnamentPlacement;
  description: string;
  /** Exact inline SVG containing concrete `<path>`, `<circle>`, or `<rect>` geometry. */
  svgMarkup: string;
  /** Standalone CSS rules keyed to `.dv-ornament[data-ornament="id"]`. */
  cssRules: string;
}

/** Empty ornament sentinel used when a preset omits decorative ornaments. */
export const NO_ORNAMENT: PresetOrnament = {
  id: 'none',
  name: 'None',
  placement: 'none',
  description: 'Clean surface without decorative ornaments.',
  svgMarkup: '',
  cssRules: '',
};
