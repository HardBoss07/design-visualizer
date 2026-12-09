'use client';

import { contrastGrade, contrastRatio } from '@/lib/color-math';
import { useWorkbench } from '@/store/workbench-context';
import type { ThemeColors } from '@/types/theme';
import { NEUTRAL_COLOR_ADJUST } from '@/types/theme';
import { ColorField } from './ColorField';
import { PanelSection, ResetButton, SliderRow, TinyButton } from './ui';

const COLOR_ROWS: Array<{ key: keyof ThemeColors; label: string }> = [
  { key: 'page', label: 'Background' },
  { key: 'surface', label: 'Surface' },
  { key: 'surfaceAlt', label: 'Surface alt' },
  { key: 'inset', label: 'Inset' },
  { key: 'textPrimary', label: 'Text' },
  { key: 'textSecondary', label: 'Text muted' },
  { key: 'textInverse', label: 'Accent contrast' },
  { key: 'accentPrimary', label: 'Accent' },
  { key: 'accentSecondary', label: 'Accent secondary' },
  { key: 'accentHighlight', label: 'Highlight' },
  { key: 'border', label: 'Border' },
  { key: 'success', label: 'Success' },
  { key: 'warning', label: 'Warning' },
  { key: 'danger', label: 'Danger' },
];

function gradeClass(grade: string): string {
  if (grade === 'AAA') return 'bg-emerald-400/20 text-emerald-300 border-emerald-400/40';
  if (grade === 'AA') return 'bg-sky-400/20 text-sky-300 border-sky-400/40';
  if (grade === 'AA Large') return 'bg-amber-400/20 text-amber-300 border-amber-400/40';
  return 'bg-rose-400/20 text-rose-300 border-rose-400/40';
}

function ContrastBadge({
  label,
  foreground,
  background,
}: {
  label: string;
  foreground: string;
  background: string;
}) {
  const ratio = contrastRatio(foreground, background);
  const grade = contrastGrade(ratio);
  return (
    <div className="flex items-center justify-between gap-2 rounded border border-white/10 bg-slate-950/40 px-1.5 py-1">
      <span className="text-[9px] text-slate-400">{label}</span>
      <span
        className={`rounded border px-1 py-0.5 font-mono text-[8px] font-bold ${gradeClass(grade)}`}
      >
        {ratio.toFixed(2)}:1 · {grade}
      </span>
    </div>
  );
}

export function ColorTuner() {
  const {
    state,
    tokens,
    baseTokens,
    setOverride,
    resetLeaf,
    setColorAdjust,
    resetColorAdjust,
    hasOverride,
  } = useWorkbench();
  const adjust = state.colorAdjust;
  const adjusted =
    adjust.hue !== NEUTRAL_COLOR_ADJUST.hue ||
    adjust.chroma !== NEUTRAL_COLOR_ADJUST.chroma ||
    adjust.contrast !== NEUTRAL_COLOR_ADJUST.contrast;

  return (
    <PanelSection
      title="Color Studio"
      hint="OKLCH global tuning plus full RGB, HEX, alpha and live WCAG contrast for every semantic token."
      action={<ResetButton visible={adjusted} onClick={resetColorAdjust} label="Reset tuning" />}
    >
      <div className="space-y-2.5">
        <SliderRow
          label="Hue rotation"
          value={adjust.hue}
          min={-180}
          max={180}
          step={1}
          display={`${adjust.hue > 0 ? '+' : ''}${adjust.hue}°`}
          onChange={(value) => setColorAdjust({ hue: value })}
          onReset={() => setColorAdjust({ hue: 0 })}
          modified={adjust.hue !== 0}
        />
        <SliderRow
          label="Chroma scale"
          value={adjust.chroma}
          min={0}
          max={2}
          step={0.05}
          display={`×${adjust.chroma.toFixed(2)}`}
          onChange={(value) => setColorAdjust({ chroma: value })}
          onReset={() => setColorAdjust({ chroma: 1 })}
          modified={adjust.chroma !== 1}
        />
        <SliderRow
          label="Contrast push"
          value={adjust.contrast}
          min={-100}
          max={100}
          step={1}
          display={`${adjust.contrast > 0 ? '+' : ''}${adjust.contrast}`}
          onChange={(value) => setColorAdjust({ contrast: value })}
          onReset={() => setColorAdjust({ contrast: 0 })}
          modified={adjust.contrast !== 0}
        />
      </div>

      <div className="mt-2.5 grid grid-cols-2 gap-1">
        <ContrastBadge
          label="Text / surface"
          foreground={tokens.colors.textPrimary}
          background={tokens.colors.surface}
        />
        <ContrastBadge
          label="Muted / surface"
          foreground={tokens.colors.textSecondary}
          background={tokens.colors.surface}
        />
      </div>

      <div className="mt-2.5 border-t border-white/10 pt-2">
        <div className="mb-1.5 flex items-center justify-between">
          <span className="text-[10px] font-bold tracking-[0.14em] text-slate-500 uppercase">
            Semantic tokens
          </span>
          <TinyButton onClick={() => resetLeaf(['colors'])} title="Reset all color overrides">
            Clear
          </TinyButton>
        </div>
        <div className="max-h-72 space-y-1 overflow-y-auto pr-1">
          {COLOR_ROWS.map((row) => {
            const path = ['colors', row.key] as const;
            return (
              <ColorField
                key={row.key}
                label={row.label}
                value={baseTokens.colors[row.key]}
                onChange={(value) => setOverride(path, value)}
                onReset={() => resetLeaf(path)}
                modified={hasOverride(path)}
              />
            );
          })}
        </div>
      </div>
    </PanelSection>
  );
}
