'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * Interactive state and handlers for the Telemetry preview card.
 */
export interface TelemetryPreviewState {
  /** Signal gain percentage (68-94). */
  gain: number;
  /** Recalibration counter incremented on click. */
  pulse: number;
  /** Cycles signal gain and increments pulse count. */
  recalibrate: () => void;
}

/**
 * Manages live interactive gain and pulse counter state for `TelemetryCard`.
 * @returns Signal gain state and recalibration callback.
 */
export function useTelemetryPreview(): TelemetryPreviewState {
  const [gain, setGain] = useState(82);
  const [pulse, setPulse] = useState(0);

  const recalibrate = useCallback(() => {
    setGain((current) => (current >= 94 ? 68 : current + 6));
    setPulse((current) => current + 1);
  }, []);

  return { gain, pulse, recalibrate };
}

/**
 * Interactive state and handlers for the Controls preview card.
 */
export interface ControlsPreviewState {
  /** Toggle switch state for texture grain. */
  texture: boolean;
  /** Toggle switch state for alert accent. */
  alert: boolean;
  /** Command tag input value. */
  tag: string;
  /** Operator feedback banner text. */
  feedback: string;
  /** Toggles the texture preview switch. */
  toggleTextureSwitch: () => void;
  /** Toggles the high-alert preview switch. */
  toggleAlertSwitch: () => void;
  /** Updates the command tag input string. */
  setTagValue: (next: string) => void;
  /** Commits the current tag into the operator feedback line. */
  commitTag: () => void;
}

/**
 * Manages interactive switch, tag input, and feedback state for `ControlsCard`.
 * @returns Interactive control values and callbacks.
 */
export function useControlsPreview(): ControlsPreviewState {
  const [texture, setTexture] = useState(true);
  const [alert, setAlert] = useState(false);
  const [tag, setTag] = useState('SECTOR-07');
  const [feedback, setFeedback] = useState('READY // Awaiting operator input...');

  const toggleTextureSwitch = useCallback(() => {
    setTexture((value) => !value);
  }, []);

  const toggleAlertSwitch = useCallback(() => {
    setAlert((value) => !value);
  }, []);

  const setTagValue = useCallback((next: string) => {
    setTag(next);
  }, []);

  const commitTag = useCallback(() => {
    setFeedback(`TAG COMMITTED // ${tag.trim().toUpperCase() || 'UNTITLED'}`);
  }, [tag]);

  return {
    texture,
    alert,
    tag,
    feedback,
    toggleTextureSwitch,
    toggleAlertSwitch,
    setTagValue,
    commitTag,
  };
}

/**
 * Interactive state and handlers for the Navigation preview card.
 */
export interface NavigationPreviewState {
  /** Currently selected segmented tab index. */
  activeTab: number;
  /** Currently selected pill filter label. */
  filter: string;
  /** Selects a segmented tab by index. */
  selectTab: (index: number) => void;
  /** Selects a pill filter by label. */
  selectFilter: (next: string) => void;
}

/**
 * Manages segmented tab and pill filter selection for `NavigationCard`.
 * @returns Tab/filter state and setters.
 */
export function useNavigationPreview(): NavigationPreviewState {
  const [activeTab, setActiveTab] = useState(0);
  const [filter, setFilter] = useState('All');

  return {
    activeTab,
    filter,
    selectTab: setActiveTab,
    selectFilter: setFilter,
  };
}

/**
 * Interactive state and handlers for the Form Controls preview card.
 */
export interface FormControlsPreviewState {
  /** Notifications switch state. */
  notify: boolean;
  /** Background sync switch state. */
  sync: boolean;
  /** Density slider value (0-100). */
  range: number;
  /** Selected workspace plan value. */
  plan: string;
  /** Selected radio option identifier. */
  choice: string;
  /** Toggles notifications switch. */
  toggleNotify: () => void;
  /** Toggles background sync switch. */
  toggleSync: () => void;
  /** Updates density slider value. */
  setRangeValue: (next: number) => void;
  /** Updates selected plan value. */
  setPlanValue: (next: string) => void;
  /** Updates selected radio choice. */
  setChoiceValue: (next: string) => void;
}

/**
 * Manages live switch, slider, select, and radio state for `FormControlsCard`.
 * @returns Form preview control state and callbacks.
 */
export function useFormControlsPreview(): FormControlsPreviewState {
  const [notify, setNotify] = useState(true);
  const [sync, setSync] = useState(false);
  const [range, setRange] = useState(64);
  const [plan, setPlan] = useState('studio');
  const [choice, setChoice] = useState('radio-a');

  const toggleNotify = useCallback(() => setNotify((value) => !value), []);
  const toggleSync = useCallback(() => setSync((value) => !value), []);

  return {
    notify,
    sync,
    range,
    plan,
    choice,
    toggleNotify,
    toggleSync,
    setRangeValue: setRange,
    setPlanValue: setPlan,
    setChoiceValue: setChoice,
  };
}

/**
 * Interactive copy state for the Code Terminal preview card.
 */
export interface CodeTerminalPreviewState {
  /** Whether the CLI command was recently copied. */
  copied: boolean;
  /** Copies the CLI export command to the clipboard. */
  copyCommand: () => Promise<void>;
}

/**
 * Manages clipboard copy feedback with timer cleanup for `CodeTerminalCard`.
 * @param command CLI command string to copy.
 * @returns Copied state and copy handler.
 */
export function useCodeTerminalPreview(command: string): CodeTerminalPreviewState {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    },
    [],
  );

  const copyCommand = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(command);
      setCopied(true);
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  }, [command]);

  return { copied, copyCommand };
}
