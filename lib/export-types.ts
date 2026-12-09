import type { AgentPromptFormat } from '@/lib/compilers/to-agent-prompt';
import type { HtmlExportScope } from '@/lib/compilers/to-html';
import type { PreviewPageId } from '@/store/workbench-types';
import type { ColorAdjust, DeepPartial, Polarity, ThemePreset, ThemeTokens } from '@/types/theme';

/**
 * Single compiled export artifact shown in the Export workbench panel.
 */
export interface ExportOption {
  /** Unique identifier (`'html' | 'css' | 'tailwind' | 'design' | 'agent-prompt'`). */
  id: string;
  /** Human-readable card heading. */
  title: string;
  /** Download filename. */
  filename: string;
  /** Short format description. */
  subtitle: string;
  /** Detailed explanation of included artifact contents. */
  whatsInside: string;
  /** Recommended use case for the artifact. */
  bestFor: string;
  /** MIME type used when creating a downloadable Blob. */
  mime: string;
  /** Compiled artifact text content. */
  content: string;
}

/**
 * Inputs required to compile all export formats from active workbench state.
 */
export interface ExportOptionsInput {
  /** Resolved active preset metadata. */
  preset: ThemePreset;
  /** Resolved theme tokens after polarity and OKLCH color adjustments. */
  tokens: ThemeTokens;
  /** Active polarity (`'light'` or `'dark'`). */
  polarity: Polarity;
  /** Whether ornaments are enabled in the export. */
  ornamentsEnabled: boolean;
  /** Active CC0 or uploaded sample image URL. */
  activeSampleUrl: string;
  /** Active preview page archetype. */
  activePreviewPage?: PreviewPageId;
  /** HTML export scope (`'current'` or `'all'`). */
  htmlScope?: HtmlExportScope;
  /** Target token format embedded in the Agent Prompt (`'css'` or `'tailwind'`). */
  agentPromptFormat?: AgentPromptFormat;
  /** Whether the stage texture layer is visible. */
  textureVisible: boolean;
  /** Sparse token override patch object. */
  overrides: DeepPartial<ThemeTokens>;
  /** Active OKLCH global tuning offsets. */
  colorAdjust: ColorAdjust;
  /** Total override leaf count. */
  overrideCount: number;
  /** Whether to include both light and dark polarity blocks. */
  includeBothPolarities: boolean;
}
