import { compileAgentPrompt } from '@/lib/compilers/to-agent-prompt';
import { compileDesignMd } from '@/lib/compilers/to-design-md';
import { compileHtmlDocument } from '@/lib/compilers/to-html';
import { compileStylesheet } from '@/lib/compilers/to-stylesheet';
import { compileTailwind } from '@/lib/compilers/to-tailwind';
import type { ExportOption, ExportOptionsInput } from '@/lib/export-types';

export { triggerBlobDownload } from '@/lib/download';
export type { ExportOption, ExportOptionsInput } from '@/lib/export-types';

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
