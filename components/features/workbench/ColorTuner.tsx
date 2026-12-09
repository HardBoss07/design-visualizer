'use client';

import { ColorField } from '@/components/shared/ColorField';
import { ContrastBadge } from '@/components/ui/ContrastBadge';
import { PanelSection } from '@/components/ui/PanelSection';
import { ResetButton } from '@/components/ui/ResetButton';
import { SliderRow } from '@/components/ui/SliderRow';
import { TinyButton } from '@/components/ui/TinyButton';
import { useColorTuner } from '@/hooks/useColorTuner';
import type { ThemeColors } from '@/types/theme';

const COLOR_ROWS: ReadonlyArray<{ key: keyof ThemeColors; label: string }> = [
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

/**
 * Global OKLCH hue/chroma/contrast tuner paired with WCAG badges and semantic token pickers.
 * @returns Color Studio workbench panel.
 */
export function ColorTuner() {
  const {
    tokens,
    baseTokens,
    adjust,
    adjusted,
    updateAdjust,
    resetAdjust,
    updateColorToken,
    resetColorToken,
    clearAllColors,
    isColorModified,
  } = useColorTuner();

  return (
    <PanelSection
      title="Color Studio"
      hint="OKLCH global tuning plus full RGB, HEX, alpha and live WCAG contrast for every semantic token."
      action={<ResetButton visible={adjusted} onClick={resetAdjust} label="Reset tuning" />}
    >
      <div className="space-y-2.5">
        <SliderRow
          label="Hue rotation"
          value={adjust.hue}
          min={-180}
          max={180}
          step={1}
          display={`${adjust.hue > 0 ? '+' : ''}${adjust.hue}°`}
          onChange={(value) => updateAdjust({ hue: value })}
          onReset={() => updateAdjust({ hue: 0 })}
          modified={adjust.hue !== 0}
        />
        <SliderRow
          label="Chroma scale"
          value={adjust.chroma}
          min={0}
          max={2}
          step={0.05}
          display={`×${adjust.chroma.toFixed(2)}`}
          onChange={(value) => updateAdjust({ chroma: value })}
          onReset={() => updateAdjust({ chroma: 1 })}
          modified={adjust.chroma !== 1}
        />
        <SliderRow
          label="Contrast push"
          value={adjust.contrast}
          min={-100}
          max={100}
          step={1}
          display={`${adjust.contrast > 0 ? '+' : ''}${adjust.contrast}`}
          onChange={(value) => updateAdjust({ contrast: value })}
          onReset={() => updateAdjust({ contrast: 0 })}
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
          <TinyButton onClick={clearAllColors} title="Reset all color overrides">
            Clear
          </TinyButton>
        </div>
        <div className="max-h-72 space-y-1 overflow-y-auto pr-1">
          {COLOR_ROWS.map((row) => (
            <ColorField
              key={row.key}
              label={row.label}
              value={baseTokens.colors[row.key]}
              onChange={(value) => updateColorToken(row.key, value)}
              onReset={() => resetColorToken(row.key)}
              modified={isColorModified(row.key)}
            />
          ))}
        </div>
      </div>
    </PanelSection>
  );
}
