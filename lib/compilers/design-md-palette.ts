import { contrastRatio, hexToRgb } from '@/lib/color-math';
import type { ThemeTokens } from '@/types/theme';

/** Markdown contract describing how light/dark switching must be implemented. */
export const POLARITY_CONTRACT = `### Polarity Switching Contract

Emit the light palette in \`:root\` and keep the dark palette in overrides:

\`\`\`css
:root { color-scheme: light; /* light tokens */ }

@media (prefers-color-scheme: dark) {
  :root:not([data-theme="light"]):not(.light) { color-scheme: dark; /* changed tokens */ }
}

:root[data-theme="dark"], :root.dark { color-scheme: dark; /* changed tokens */ }
\`\`\`

- System preference selects dark automatically.
- \`data-theme="light"\` (or \`.light\`) pins light even when the OS is dark.
- \`data-theme="dark"\` (or \`.dark\`) pins dark regardless of the OS.
- Every surface, border, text and component state token switches together; never
  override only \`bg-page\` or \`text-primary\`.`;

/**
 * Format a single-polarity Markdown palette table with HEX, RGB, and alpha columns.
 *
 * @param tokens Resolved theme tokens.
 * @returns Markdown color table.
 */
export function buildPaletteTable(tokens: ThemeTokens): string {
  const rows = Object.entries(tokens.colors).map(([name, value]) => {
    const rgb = hexToRgb(value);
    return `| ${name} | \`${value}\` | \`rgb(${rgb.r}, ${rgb.g}, ${rgb.b})\` | ${rgb.a.toFixed(2)} |`;
  });
  return `| Token | HEX | RGB (0-255) | Alpha |\n| --- | --- | --- | --- |\n${rows.join('\n')}`;
}

/**
 * Format WCAG contrast metrics for a single polarity.
 *
 * @param tokens Resolved theme tokens.
 * @returns Markdown bullet list of contrast ratios.
 */
export function buildContrastCallout(tokens: ThemeTokens): string {
  const ratio = contrastRatio(tokens.colors.textPrimary, tokens.colors.surface);
  const muted = contrastRatio(tokens.colors.textSecondary, tokens.colors.surface);
  return `- Primary ink on surface: **${ratio.toFixed(2)}:1**
- Muted ink on surface: **${muted.toFixed(2)}:1**
- Target WCAG 2.1: AAA ≥ 7:1, AA ≥ 4.5:1 for body copy.`;
}

/**
 * Format a side-by-side Light + Dark Markdown color token table.
 *
 * @param light Light-polarity token tree.
 * @param dark Dark-polarity token tree.
 * @returns Markdown dual-polarity color table.
 */
export function buildDualPaletteTable(light: ThemeTokens, dark: ThemeTokens): string {
  const rows = Object.entries(light.colors).map(([name, lightValue]) => {
    const darkValue = dark.colors[name as keyof typeof dark.colors];
    const lightRgb = hexToRgb(lightValue);
    const darkRgb = hexToRgb(darkValue);
    return `| ${name} | \`${lightValue}\` | \`${darkValue}\` | \`rgb(${lightRgb.r}, ${lightRgb.g}, ${lightRgb.b})\` | \`rgb(${darkRgb.r}, ${darkRgb.g}, ${darkRgb.b})\` |`;
  });
  return `| Token | Light | Dark | Light RGB | Dark RGB |\n| --- | --- | --- | --- | --- |\n${rows.join('\n')}`;
}

/**
 * Format WCAG contrast summaries for both light and dark polarities.
 *
 * @param light Light-polarity token tree.
 * @param dark Dark-polarity token tree.
 * @returns Markdown bullet list comparing light and dark contrast ratios.
 */
export function buildDualContrastCallout(light: ThemeTokens, dark: ThemeTokens): string {
  const line = (label: string, tokens: ThemeTokens): string => {
    const page = contrastRatio(tokens.colors.textPrimary, tokens.colors.page);
    const surface = contrastRatio(tokens.colors.textPrimary, tokens.colors.surface);
    return `- ${label}: primary ink on page **${page.toFixed(2)}:1**, on surface **${surface.toFixed(2)}:1**`;
  };
  return `${line('Light', light)}
${line('Dark', dark)}
- Target WCAG 2.1: AAA ≥ 7:1, AA ≥ 4.5:1 for body copy.`;
}
