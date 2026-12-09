'use client';

import { PanelSection } from '@/components/ui/PanelSection';
import { ResetButton } from '@/components/ui/ResetButton';
import { TinyButton } from '@/components/ui/TinyButton';
import { useWorkbench } from '@/store/workbench-context';

/**
 * Light/dark OKLCH polarity switcher with live 4-swatch preview strip.
 * @returns Polarity toggle workbench panel.
 */
export function PolarityToggle() {
  const { state, preset, tokens, setPolarity, togglePolarity } = useWorkbench();
  const inverted = state.polarity !== preset.polarity;

  const swatches = [
    { label: 'Page', value: tokens.colors.page },
    { label: 'Surface', value: tokens.colors.surface },
    { label: 'Ink', value: tokens.colors.textPrimary },
    { label: 'Accent', value: tokens.colors.accentPrimary },
  ] as const;

  return (
    <PanelSection
      title="Polarity"
      hint={`Authored ${preset.polarity}. Inversion is done in OKLCH, preserving hue and chroma.`}
      action={
        <ResetButton
          visible={inverted}
          onClick={() => setPolarity(preset.polarity)}
          label="Restore authored polarity"
        />
      }
    >
      <div className="flex items-center gap-2">
        <div className="grid flex-1 grid-cols-2 gap-1">
          <TinyButton active={state.polarity === 'light'} onClick={() => setPolarity('light')}>
            Light
          </TinyButton>
          <TinyButton active={state.polarity === 'dark'} onClick={() => setPolarity('dark')}>
            Dark
          </TinyButton>
        </div>
        <TinyButton onClick={togglePolarity} title="Invert polarity">
          Invert
        </TinyButton>
      </div>

      <div className="mt-2.5 grid grid-cols-4 gap-1">
        {swatches.map((swatch) => (
          <div
            key={swatch.label}
            className="rounded border border-white/15 p-1"
            style={{ backgroundColor: swatch.value }}
          >
            <span className="block truncate text-[8px] font-bold tracking-wide text-white uppercase mix-blend-difference">
              {swatch.label}
            </span>
          </div>
        ))}
      </div>
    </PanelSection>
  );
}
