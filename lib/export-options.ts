import { type AgentPromptFormat, compileAgentPrompt } from '@/lib/compilers/to-agent-prompt';
import { compileDesignMd } from '@/lib/compilers/to-design-md';
import { compileHtmlDocument, type HtmlExportScope } from '@/lib/compilers/to-html';
import { compileStylesheet } from '@/lib/compilers/to-stylesheet';
import { compileTailwind } from '@/lib/compilers/to-tailwind';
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

/**
 * Compile all export artifacts (`specimen.html`, `style.css`, `theme.css`, `DESIGN.md`, `DESIGN_IMPLEMENTATION_PROMPT.md`).
 * @param input Active preset, tokens, and workbench flags.
 * @returns Ordered list of compiled export options.
 */
export function buildExportOptions(input: ExportOptionsInput): ExportOption[] {
  const {
    preset,
    tokens,
    polarity,
    ornamentsEnabled,
    activeSampleUrl,
    activePreviewPage = 'specimen',
    htmlScope = 'current',
    agentPromptFormat = 'css',
    textureVisible,
    overrides,
    colorAdjust,
    overrideCount,
    includeBothPolarities,
  } = input;

  const htmlFilename =
    htmlScope === 'all'
      ? `${preset.id}-all-pages.html`
      : activePreviewPage === 'specimen'
        ? `${preset.id}-specimen.html`
        : `${preset.id}-${activePreviewPage}.html`;

  let cachedHtml: string | null = null;
  let cachedCss: string | null = null;
  let cachedTailwind: string | null = null;
  let cachedDesignMd: string | null = null;
  let cachedAgentPrompt: string | null = null;

  const getCss = () => {
    if (cachedCss === null) {
      cachedCss = compileStylesheet(
        tokens,
        preset.imageTreatment,
        preset.ornament,
        ornamentsEnabled,
        includeBothPolarities,
      );
    }
    return cachedCss;
  };

  const getTailwind = () => {
    if (cachedTailwind === null) {
      cachedTailwind = compileTailwind(
        tokens,
        preset.ornament,
        ornamentsEnabled,
        includeBothPolarities,
      );
    }
    return cachedTailwind;
  };

  const getDesignMd = () => {
    if (cachedDesignMd === null) {
      cachedDesignMd = compileDesignMd({
        preset,
        tokens,
        overrides,
        colorAdjust,
        polarity,
        ornamentsEnabled,
        includeBothPolarities,
      });
    }
    return cachedDesignMd;
  };

  return [
    {
      id: 'html',
      title: 'Standalone HTML',
      filename: htmlFilename,
      subtitle:
        htmlScope === 'all'
          ? 'All 4 pages switchable offline'
          : `Single ${activePreviewPage} preview page`,
      whatsInside:
        'Single self-contained HTML5 file with embedded CSS, Google Fonts, interactive preview controls, image filters, and active ornaments ready to open in any browser.',
      bestFor:
        'Sharing a live visual mockup, archiving a customized theme, or inspecting rendered HTML/CSS.',
      mime: 'text/html',
      get content() {
        if (cachedHtml === null) {
          cachedHtml = compileHtmlDocument({
            preset,
            tokens,
            polarity,
            ornamentsEnabled,
            activeSampleUrl,
            activePreviewPage,
            htmlScope,
            overrideCount,
            textureVisible,
            includeBothPolarities,
          });
        }
        return cachedHtml;
      },
    },
    {
      id: 'css',
      title: 'CSS Stylesheet',
      filename: 'style.css',
      subtitle: 'CSS variables, states & media rules',
      whatsInside:
        'Standalone :root custom properties, exact four-corner radii, hover/active/focus state rules, image treatment filters and tablet/mobile media queries.',
      bestFor:
        'Dropping the theme into plain HTML/CSS projects or auditing the exact resolved token values.',
      mime: 'text/css',
      get content() {
        return getCss();
      },
    },
    {
      id: 'tailwind',
      title: 'Tailwind v4',
      filename: 'theme.css',
      subtitle: '@theme tokens & @utility classes',
      whatsInside:
        '@theme color, geometry, state and font tokens plus @utility classes for surfaces, controls, states and responsive grids.',
      bestFor:
        'Adding the aesthetic to a Tailwind CSS v4 app or composing the tokens with existing utilities.',
      mime: 'text/css',
      get content() {
        return getTailwind();
      },
    },
    {
      id: 'design',
      title: 'AI Design Spec',
      filename: 'DESIGN.md',
      subtitle: 'LLM-ready tokens, rules & SVGs',
      whatsInside:
        "Full DESIGN.md with vibe, color/contrast tables, geometry, interactive states, texture, image treatment, do/don't rules, iconography, ornaments and responsive breakpoints.",
      bestFor:
        'Feeding an AI coding agent a precise, token-accurate brief for implementing the aesthetic.',
      mime: 'text/markdown',
      get content() {
        return getDesignMd();
      },
    },
    {
      id: 'agent-prompt',
      title: 'Agent Prompt',
      filename: 'DESIGN_IMPLEMENTATION_PROMPT.md',
      subtitle:
        agentPromptFormat === 'tailwind'
          ? 'Ready-to-paste brief + Tailwind v4'
          : 'Ready-to-paste brief + CSS tokens',
      whatsInside:
        'Complete AI implementation prompt combining strict adherence rules, full DESIGN.md specification, resolved token stylesheet code, and component state mapping.',
      bestFor:
        'Pasting directly into Claude Code, Cursor, OpenCode, or Windsurf to enforce exact token compliance.',
      mime: 'text/markdown',
      get content() {
        if (cachedAgentPrompt === null) {
          cachedAgentPrompt = compileAgentPrompt({
            preset,
            tokens,
            overrides,
            colorAdjust,
            polarity,
            ornamentsEnabled,
            includeBothPolarities,
            format: agentPromptFormat,
            precompiled: {
              designMd: getDesignMd(),
              tokenCode: agentPromptFormat === 'tailwind' ? getTailwind() : getCss(),
            },
          });
        }
        return cachedAgentPrompt;
      },
    },
  ];
}

/**
 * Trigger a client-side file download from a `Blob` and revoke the temporary object URL.
 * @param filename Suggested download filename.
 * @param blob Binary or text Blob payload.
 */
export function triggerBlobDownload(filename: string, blob: Blob): void {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
}
