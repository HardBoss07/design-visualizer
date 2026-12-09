import type { CaseMood, FontStyle } from './types';

const MONO_HINTS = [
  'mono',
  'courier',
  'consolas',
  'menlo',
  'monaco',
  'jetbrains',
  'fira code',
  'source code',
  'ibm plex mono',
  'space mono',
  'vt323',
  'share tech mono',
  'azeret mono',
  'dm mono',
  'roboto mono',
  'ubuntu mono',
];

const SERIF_HINTS = [
  'georgia',
  'times',
  'garamond',
  'playfair',
  'baskerville',
  'didot',
  'bodoni',
  'caslon',
  'cormorant',
  'merriweather',
  'lora',
  'fraunces',
  'crimson',
  'spectral',
  'libre baskerville',
  'pt serif',
  'source serif',
  'ibm plex serif',
  'noto serif',
  'young serif',
];

const DISPLAY_HINTS = [
  'display',
  'syne',
  'bebas',
  'anton',
  'oswald',
  'archivo black',
  'unbounded',
  'monoton',
  'audiowide',
  'orbitron',
  'press start',
  'cinzel',
  'abril',
  'righteous',
  'bungee',
  'clash display',
];

function hasHint(stack: string, hints: readonly string[]): boolean {
  return hints.some((hint) => stack.includes(hint));
}

function isSerifStack(stack: string): boolean {
  if (/sans-serif/.test(stack)) return false;
  return /serif/.test(stack) || hasHint(stack, SERIF_HINTS);
}

/** Classify the display/body font pair into a primary font style. */
export function classifyFontStyle(display: string, body: string): FontStyle {
  const displayStack = display.toLowerCase();
  const bodyStack = body.toLowerCase();
  if (hasHint(bodyStack, MONO_HINTS) || hasHint(displayStack, MONO_HINTS)) return 'mono';
  if (isSerifStack(bodyStack)) return 'serif';
  if (hasHint(displayStack, DISPLAY_HINTS)) return 'display';
  if (isSerifStack(displayStack)) return 'serif';
  return 'sans';
}

/** Classify headline transform and tracking into a casing/mood facet. */
export function classifyCaseMood(transform: 'uppercase' | 'none', tracking: string): CaseMood {
  const technical = transform === 'uppercase' || tracking.trim().startsWith('-');
  return technical ? 'uppercase-technical' : 'mixed-editorial';
}
