import type { Polarity, ThemePreset, ThemeTokens } from '@/types/theme';

/** Everything the standalone HTML specimen needs, already resolved. */
export interface HtmlCompileInput {
  preset: ThemePreset;
  tokens: ThemeTokens;
  polarity: Polarity;
  ornamentsEnabled: boolean;
  activeSampleUrl: string;
  overrideCount?: number;
  textureVisible?: boolean;
  includeBothPolarities?: boolean;
}
