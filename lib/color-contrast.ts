import { clampNumber, contrastRatio, lightnessOf, setLightness } from '@/lib/color-oklch';

function minContrastAgainst(color: string, backgrounds: readonly string[]): number {
  return backgrounds.reduce(
    (lowest, background) => Math.min(lowest, contrastRatio(color, background)),
    Number.POSITIVE_INFINITY,
  );
}

/**
 * Select the highest-contrast text candidate against a list of backgrounds,
 * preserving the preferred ink when WCAG AA (4.5:1) is already satisfied.
 *
 * @param preferred Authored or inverted primary ink color.
 * @param backgrounds Surface colors the ink must remain legible over.
 * @returns Readable ink color.
 */
export function selectReadableInk(preferred: string, backgrounds: readonly string[]): string {
  const initial = minContrastAgainst(preferred, backgrounds);
  if (initial >= 4.5) return preferred;
  const candidates = [
    preferred,
    setLightness(preferred, 0.98),
    setLightness(preferred, 0.06),
    '#ffffff',
    '#000000',
  ];
  let best = preferred;
  let bestScore = initial;
  for (const candidate of candidates) {
    const score = minContrastAgainst(candidate, backgrounds);
    if (score > bestScore) {
      best = candidate;
      bestScore = score;
    }
  }
  return best;
}

/**
 * Adjust surface lightness in small OKLCH steps until contrast against `ink` reaches 4.5:1.
 *
 * @param background Surface or page background color.
 * @param ink Foreground text color.
 * @returns Background color calibrated for WCAG AA readability.
 */
export function nudgeReadableBackground(background: string, ink: string): string {
  if (contrastRatio(background, ink) >= 4.5) return background;
  const lighten = lightnessOf(ink) < 0.5;
  const start = lightnessOf(background);
  for (let step = 1; step <= 100; step += 1) {
    const ratio = step / 100;
    const lightness = lighten ? start + (1 - start) * ratio : start * (1 - ratio);
    const candidate = setLightness(background, clampNumber(lightness, 0, 1));
    if (contrastRatio(candidate, ink) >= 4.5) return candidate;
  }
  return setLightness(background, lighten ? 1 : 0);
}
