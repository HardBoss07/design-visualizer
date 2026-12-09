/** Top-level aesthetic category identifier in the preset catalog. */
export type Category =
  | 'Ancient & Sacred'
  | 'Industrial & Bureaucratic'
  | 'Modernist & Avant-Garde'
  | 'Hardware & Instruments'
  | 'Retro OS & Broadcast'
  | 'Contemporary & Tactile'
  | 'Corporate & Civic'
  | 'Speculative & Subcultural';

/** Ordered list of all eight catalog categories. */
export const CATEGORIES: readonly Category[] = [
  'Ancient & Sacred',
  'Industrial & Bureaucratic',
  'Modernist & Avant-Garde',
  'Hardware & Instruments',
  'Retro OS & Broadcast',
  'Contemporary & Tactile',
  'Corporate & Civic',
  'Speculative & Subcultural',
];

/** Descriptive display titles keyed by {@link Category}. */
export const CATEGORY_FULL_NAMES: Readonly<Record<Category, string>> = {
  'Ancient & Sacred': 'Ancient, Sacred, Theological & Classical Systems',
  'Industrial & Bureaucratic': 'Industrial, Scientific & Bureaucratic Artifacts',
  'Modernist & Avant-Garde': 'Modernist, Avant-Garde & Political Art Movements',
  'Hardware & Instruments': 'Industrial Hardware, Audio & Instrument Interfaces',
  'Retro OS & Broadcast': 'Early Computing, Retro OS & Broadcast Aesthetics',
  'Contemporary & Tactile': 'Contemporary Digital UI & Tactile Material Trends',
  'Corporate & Civic': 'Corporate Identity Manuals, Enterprise & Civic Design Systems',
  'Speculative & Subcultural': 'Speculative, Subcultural & Internet Micro-Aesthetics',
};
