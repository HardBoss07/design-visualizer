'use client';

import { useCallback, useEffect, useState } from 'react';
import {
  alphaOf,
  colorToHex,
  hexToRgb,
  isHexColor,
  type RgbColor,
  rgbToHex,
  withAlpha,
} from '@/lib/color-math';

/**
 * RGB channel key supported by `ColorField`.
 */
export type RgbChannelKey = 'r' | 'g' | 'b';

/**
 * State and callbacks for a single HEX/RGB/Alpha color editor.
 */
export interface ColorFieldController {
  /** Whether the RGB channel sliders drawer is expanded. */
  open: boolean;
  /** Current text draft inside the HEX input. */
  draft: string;
  /** Resolved 6-digit hex color for the native color picker. */
  pickerHex: string;
  /** Parsed RGB channel values (0-255). */
  rgb: RgbColor;
  /** Alpha percentage (0-100). */
  alphaPercent: number;
  /** Toggles the RGB sliders drawer. */
  toggleChannels: () => void;
  /** Updates color from the native color picker while preserving current alpha. */
  applyPickerColor: (hex: string) => void;
  /** Updates the HEX draft and commits valid hex strings while preserving alpha. */
  applyHexDraft: (text: string) => void;
  /** Updates color opacity from a 0-100 slider value. */
  applyAlphaPercent: (percent: number) => void;
  /** Updates a single RGB channel (0-255). */
  applyRgbChannel: (channel: RgbChannelKey, next: number) => void;
}

/**
 * Manages draft hex text, RGB channel updates, and alpha blending for `ColorField`.
 * @param value Current CSS color string.
 * @param onChange Callback invoked with the updated CSS color string.
 * @param defaultOpen Whether RGB channel sliders start expanded.
 * @returns Controller state and event handlers.
 */
export function useColorField(
  value: string,
  onChange: (value: string) => void,
  defaultOpen = false,
): ColorFieldController {
  const [open, setOpen] = useState(defaultOpen);
  const [draft, setDraft] = useState(() => colorToHex(value));

  useEffect(() => {
    setDraft(colorToHex(value));
  }, [value]);

  const pickerHex = colorToHex(value);
  const rgb = hexToRgb(value);
  const alphaPercent = Math.round(alphaOf(value) * 100);

  const toggleChannels = useCallback(() => {
    setOpen((current) => !current);
  }, []);

  const applyPickerColor = useCallback(
    (hex: string) => {
      onChange(withAlpha(hex, alphaOf(value)));
    },
    [onChange, value],
  );

  const applyHexDraft = useCallback(
    (text: string) => {
      setDraft(text);
      if (isHexColor(text)) {
        onChange(withAlpha(text, alphaOf(value)));
      }
    },
    [onChange, value],
  );

  const applyAlphaPercent = useCallback(
    (percent: number) => {
      onChange(withAlpha(value, percent / 100));
    },
    [onChange, value],
  );

  const applyRgbChannel = useCallback(
    (channel: RgbChannelKey, next: number) => {
      if (!Number.isFinite(next)) return;
      onChange(rgbToHex({ ...rgb, [channel]: next } as RgbColor));
    },
    [onChange, rgb],
  );

  return {
    open,
    draft,
    pickerHex,
    rgb,
    alphaPercent,
    toggleChannels,
    applyPickerColor,
    applyHexDraft,
    applyAlphaPercent,
    applyRgbChannel,
  };
}
