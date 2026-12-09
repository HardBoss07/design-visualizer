import type { ColorAdjust, DeepPartial, Polarity, ThemePreset, ThemeTokens } from '@/types/theme';
import { compileDesignMd } from './to-design-md';
import { compileStylesheet } from './to-stylesheet';
import { compileTailwind } from './to-tailwind';

/** Target token stylesheet format embedded in `DESIGN_IMPLEMENTATION_PROMPT.md`. */
export type AgentPromptFormat = 'css' | 'tailwind';

/** Input payload for compiling an agent-ready `DESIGN_IMPLEMENTATION_PROMPT.md`. */
export interface AgentPromptInput {
  preset: ThemePreset;
  tokens: ThemeTokens;
  overrides?: DeepPartial<ThemeTokens>;
  colorAdjust?: ColorAdjust;
  polarity?: Polarity;
  ornamentsEnabled?: boolean;
  includeBothPolarities?: boolean;
  format: AgentPromptFormat;
  /** Optional precompiled artifacts reused from export builders to avoid duplicate work. */
  precompiled?: {
    designMd?: string;
    tokenCode?: string;
  };
}

function buildRoleAndAdherenceSection(preset: ThemePreset, format: AgentPromptFormat): string {
  const formatLabel =
    format === 'tailwind' ? 'Tailwind CSS v4 (theme.css)' : 'Vanilla CSS (style.css)';
  return `## 1. Role & Strict Adherence Rules

You are a senior frontend UI engineer implementing an application interface using the **${preset.name}** design system (preset \`${preset.id}\`, target token format: **${formatLabel}**).

Follow these non-negotiable constraints:
1. Use only the provided design tokens, CSS custom properties, typography stacks, border radii, corner shapes, border widths, shadows, spacing, and ornament rules defined below.
2. Never invent ad-hoc hex colors, arbitrary border-radius values, off-system fonts, or unapproved box-shadow elevations.
3. Preserve all resolved runtime overrides, polarity inversions, and contrast pairings verbatim.
4. Keep every interactive control styled through the explicit state tokens for \`hover\`, \`focus-visible\`, \`active\`, \`disabled\`, and \`[data-state="on" | "off"]\`.
5. Respect the ornament setting: apply \`.dv-ornament\` only when ornaments are enabled for this export, and never add decorative clutter outside the specification.`;
}

function buildComponentAndLayoutGuidance(
  tokens: ThemeTokens,
  format: AgentPromptFormat,
  includeBothPolarities: boolean,
): string {
  const surfaceGuidance =
    format === 'tailwind'
      ? '- Map page canvas to `bg-page` (`--color-page`), primary cards to `bg-surface` (`--color-surface`), nested panels to `bg-surface-alt`, and recessed data wells or terminals to `bg-inset`.'
      : '- Map page canvas to `--ds-bg-page`, primary cards to `--ds-bg-surface`, nested panels to `--ds-bg-surface-alt`, and recessed data wells or terminals to `--ds-bg-inset`.';

  const polarityGuidance = includeBothPolarities
    ? '- Both light and dark polarities are compiled. Honor OS `prefers-color-scheme: dark` as well as explicit `.dark` or `[data-theme="dark"]` root attributes without hardcoding single-theme surface colors.'
    : `- Single polarity mode is active (\`${tokens.colors.page}\` canvas). Pair every foreground text color directly with its matching surface token so contrast remains legible.`;

  return `## 4. Component & Layout Implementation Guidance

### Surface Hierarchy & Elevation
${surfaceGuidance}
- Keep borders crisp using the resolved per-component border width, border style, and four-corner radius tokens (\`card\`, \`buttonPrimary\`, \`buttonSecondary\`, \`badge\`, \`input\`, \`toggle\`, \`tab\`, \`alert\`).
- Preserve \`corner-shape\` and \`clip-path\` geometry fallbacks where specified so chamfered, notched, or squircle silhouettes match the specification.

### Interactive States & Accessibility
- **Hover & Active:** Apply the exact per-component hover background, text, border, shadow, and transform tokens from the stylesheet. Never substitute generic opacity fades.
- **Focus Visible:** Render the configured focus ring width, color, and offset on keyboard navigation (\`:focus-visible\`) across buttons, links, inputs, tabs, and switches.
- **Disabled & Stateful Controls:** Enforce \`disabled\` opacity/cursor styling and bind toggles, tabs, and alerts to \`[data-state="on"]\` and \`[data-state="off"]\` (plus \`aria-checked\` / \`aria-selected\`).

### Polarity & Responsive Behavior
${polarityGuidance}
- Tablet breakpoint (\`${tokens.responsive.tablet.maxWidth}\`): collapse multi-column grids to ${tokens.responsive.tablet.gridColumns} columns with \`${tokens.responsive.tablet.surfacePadding}\` surface padding.
- Mobile breakpoint (\`${tokens.responsive.mobile.maxWidth}\`): stack to ${tokens.responsive.mobile.gridColumns} column and enforce at least \`${tokens.responsive.mobile.touchTarget}\` interactive touch targets.`;
}

/**
 * Compile a ready-to-paste `DESIGN_IMPLEMENTATION_PROMPT.md` combining strict agent rules,
 * the full `DESIGN.md` specification, token implementation code (CSS or Tailwind v4), and component guidance.
 */
export function compileAgentPrompt(input: AgentPromptInput): string {
  const ornamentsEnabled = input.ornamentsEnabled ?? true;
  const includeBothPolarities = input.includeBothPolarities ?? false;

  const designMd =
    input.precompiled?.designMd ??
    compileDesignMd({
      preset: input.preset,
      tokens: input.tokens,
      overrides: input.overrides,
      colorAdjust: input.colorAdjust,
      polarity: input.polarity,
      ornamentsEnabled,
      includeBothPolarities,
    });

  const tokenCode =
    input.precompiled?.tokenCode ??
    (input.format === 'tailwind'
      ? compileTailwind(
          input.tokens,
          input.preset.ornament,
          ornamentsEnabled,
          includeBothPolarities,
        )
      : compileStylesheet(
          input.tokens,
          input.preset.imageTreatment,
          input.preset.ornament,
          ornamentsEnabled,
          includeBothPolarities,
        ));

  const codeFilename =
    input.format === 'tailwind' ? 'theme.css (Tailwind CSS v4)' : 'style.css (Vanilla CSS)';

  return `# DESIGN_IMPLEMENTATION_PROMPT.md - ${input.preset.name}

Use this complete prompt in Claude Code, Cursor, OpenCode, or Windsurf to implement UI strictly in the **${input.preset.name}** design system.

${buildRoleAndAdherenceSection(input.preset, input.format)}

---

## 2. Design System Specification (DESIGN.md)

${designMd.trimEnd()}

---

## 3. Token Implementation Code (${codeFilename})

\`\`\`css
${tokenCode.trimEnd()}
\`\`\`

---

${buildComponentAndLayoutGuidance(input.tokens, input.format, includeBothPolarities)}
`;
}
