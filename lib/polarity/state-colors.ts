import { parse } from 'culori';
import { clampNumber, ensureReadableForeground, lightnessOf, mapOklch } from '@/lib/color-oklch';
import type { ComponentGeometry, ToggleStateStyle } from '@/types/theme';

export function mapStateColor(
  value: string,
  palette: ReadonlyMap<string, string>,
  invertUnknown: boolean,
): string {
  const direct = palette.get(value.trim().toLowerCase());
  if (direct) return direct;
  if (!invertUnknown || !parse(value)) return value;
  const lightness = lightnessOf(value);
  return mapOklch(value, (color) => ({ ...color, l: clampNumber(1 - lightness, 0.04, 0.96) }));
}

function invertToggleState(
  state: ToggleStateStyle,
  palette: ReadonlyMap<string, string>,
  invertUnknown: boolean,
): ToggleStateStyle {
  const bg = mapStateColor(state.bg, palette, invertUnknown);
  const text = mapStateColor(state.text, palette, invertUnknown);
  return {
    bg,
    text: ensureReadableForeground(bg, text, '#ffffff', '#0a0a0a'),
    border: mapStateColor(state.border, palette, invertUnknown),
    indicator: mapStateColor(state.indicator, palette, invertUnknown),
  };
}

export function invertComponentGeometry(
  component: ComponentGeometry,
  palette: ReadonlyMap<string, string>,
  invertUnknown: boolean,
): ComponentGeometry {
  const { states } = component;
  const hoverBg = mapStateColor(states.hover.bg, palette, invertUnknown);
  const activeBg = mapStateColor(states.active.bg, palette, invertUnknown);
  return {
    ...component,
    states: {
      defaultState: invertToggleState(states.defaultState, palette, invertUnknown),
      hover: {
        ...states.hover,
        bg: hoverBg,
        text: ensureReadableForeground(
          hoverBg,
          mapStateColor(states.hover.text, palette, invertUnknown),
          '#ffffff',
          '#0a0a0a',
        ),
        border: mapStateColor(states.hover.border, palette, invertUnknown),
      },
      active: {
        ...states.active,
        bg: activeBg,
        text: ensureReadableForeground(
          activeBg,
          mapStateColor(states.active.text, palette, invertUnknown),
          '#ffffff',
          '#0a0a0a',
        ),
        border: mapStateColor(states.active.border, palette, invertUnknown),
      },
      focusRing: {
        ...states.focusRing,
        color: mapStateColor(states.focusRing.color, palette, invertUnknown),
      },
      onState: invertToggleState(states.onState, palette, invertUnknown),
      offState: invertToggleState(states.offState, palette, invertUnknown),
    },
  };
}
