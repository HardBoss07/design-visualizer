import type { EraBucket } from './types';

const ERA_SPECIALS: readonly [RegExp, number][] = [
  [/cold war/, 1950],
  [/640\s*x\s*480|16-?colou?r|vga/, 1987],
  [/iso-?7010|clinical/, 2005],
  [/foia|declassified/, 1967],
  [/mil-?std/, 1950],
  [/thermograph/, 1950],
  [/timeless|antiquity|classical/, 1000],
];

function extractEraYear(era: string): number | null {
  const text = era.toLowerCase();
  for (const [pattern, year] of ERA_SPECIALS) {
    if (pattern.test(text)) return year;
  }

  const years = [...text.matchAll(/\b(1[0-9]{3}|20[0-9]{2}|\d{3})\b/g)].map((match) =>
    Number(match[1]),
  );
  if (years.length > 0) return Math.min(...years);

  const decades = [...text.matchAll(/\b(\d{2,3})0s\b/g)].map((match) => Number(match[1]) * 10);
  if (decades.length > 0) return Math.min(...decades);

  if (/century/.test(text)) {
    const centuries = [...text.matchAll(/\b(\d{1,2})(?:st|nd|rd|th)\b/g)].map(
      (match) => Number(match[1]) * 100 - 99,
    );
    if (centuries.length > 0) return Math.min(...centuries);
  }

  if (/\b(?:bce|bc)\b/.test(text)) return -3000;
  if (/present|future|today|now|modern/.test(text)) return 2020;
  return null;
}

/** Parse free-form era strings such as `"c. 1880 - 1920"` into a stable era bucket. */
export function parseEraBucket(era: string): EraBucket {
  const year = extractEraYear(era);
  if (year === null) return 'modern';
  if (year < 1950) return 'pre-1950';
  if (year < 1980) return '1950s-1970s';
  if (year < 2000) return '1980s-1990s';
  if (year < 2019) return '2000s-2010s';
  return 'modern';
}
