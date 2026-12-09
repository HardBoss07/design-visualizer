import type { ThemePreset } from '@/types/theme';
import type { VibeTag } from './types';

const TACTILE_WORDS = [
  'tactile',
  'craft',
  'artisan',
  'handmade',
  'organic',
  'paper',
  'linen',
  'clay',
  'ceramic',
  'textile',
  'woven',
  'wabi',
  'kintsugi',
  'terracotta',
  'wood',
  'brush',
  'ink wash',
];

const BRUTAL_WORDS = ['brutal', 'raw concrete', 'anti-design', 'antidesign'];

const EDITORIAL_WORDS = [
  'editorial',
  'magazine',
  'newspaper',
  'broadsheet',
  'journal',
  'book',
  'literary',
  'typograph',
  'poster',
  'publishing',
  'grid',
  'swiss',
  'masthead',
];

const MINIMAL_WORDS = [
  'minimal',
  'clean',
  'simple',
  'reduction',
  'geometric',
  'monochrome',
  'flat',
  'quiet',
  'essential',
  'functional',
];

function includesAny(text: string, words: readonly string[]): boolean {
  return words.some((word) => text.includes(word));
}

/** Classify category, vibe copy, and motifs into an approachable mood tag. */
export function classifyVibe(preset: ThemePreset): VibeTag {
  const text =
    `${preset.category} ${preset.aiDirectives.vibe} ${preset.motifs.join(' ')}`.toLowerCase();
  if (includesAny(text, BRUTAL_WORDS)) return 'brutalist';
  if (preset.category === 'Ancient & Sacred') return 'editorial';
  if (includesAny(text, TACTILE_WORDS)) return 'tactile-craft';

  switch (preset.category) {
    case 'Industrial & Bureaucratic':
    case 'Hardware & Instruments':
      return 'industrial';
    case 'Retro OS & Broadcast':
      return 'retro';
    case 'Contemporary & Tactile':
      return 'tactile-craft';
    case 'Speculative & Subcultural':
      return 'futuristic';
    case 'Corporate & Civic':
      return includesAny(text, EDITORIAL_WORDS) ? 'editorial' : 'minimal';
    case 'Modernist & Avant-Garde':
      if (includesAny(text, EDITORIAL_WORDS)) return 'editorial';
      if (includesAny(text, MINIMAL_WORDS)) return 'minimal';
      return 'minimal';
    default:
      return includesAny(text, EDITORIAL_WORDS) ? 'editorial' : 'minimal';
  }
}
