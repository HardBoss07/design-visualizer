import type { PreviewPageId } from '@/store/workbench-types';
import type { Polarity, ThemePreset, ThemeTokens } from '@/types/theme';

/** Scope controlling whether HTML export compiles one page or all four archetypes. */
export type HtmlExportScope = 'current' | 'all';

/** Everything the standalone HTML specimen needs, already resolved. */
export interface HtmlCompileInput {
  preset: ThemePreset;
  tokens: ThemeTokens;
  polarity: Polarity;
  ornamentsEnabled: boolean;
  activeSampleUrl: string;
  activePreviewPage?: PreviewPageId;
  htmlScope?: HtmlExportScope;
  overrideCount?: number;
  textureVisible?: boolean;
  includeBothPolarities?: boolean;
}
