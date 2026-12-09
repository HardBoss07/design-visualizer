'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { buildExportArchive, designSystemArchiveName } from '@/lib/compilers/compactor/archive';
import type { AgentPromptFormat } from '@/lib/compilers/to-agent-prompt';
import type { HtmlExportScope } from '@/lib/compilers/to-html';
import { buildExportOptions, type ExportOption, triggerBlobDownload } from '@/lib/export-options';
import { shouldWarnAboutShareUrlLength } from '@/lib/url-codec';
import { useWorkbench } from '@/store/workbench-context';

export type { ExportOption } from '@/lib/export-options';

/**
 * State and action handlers for compiling, copying, sharing, and downloading theme exports.
 */
export interface ExportActionsController {
  /** Active preset identifier. */
  presetId: string;
  /** Active ornament display name. */
  ornamentName: string;
  /** Active polarity (`'light'` or `'dark'`). */
  polarity: 'light' | 'dark';
  /** Number of active token overrides. */
  overrideCount: number;
  /** Whether ornaments are included in exports. */
  ornamentsEnabled: boolean;
  /** Whether exports include both light and dark polarity palettes. */
  includeBothPolarities: boolean;
  /** Selected HTML export scope (`'current'` or `'all'`). */
  htmlScope: HtmlExportScope;
  /** Updates the HTML export scope. */
  setHtmlScope: (scope: HtmlExportScope) => void;
  /** Selected token format embedded in the Agent Prompt (`'css'` or `'tailwind'`). */
  agentPromptFormat: AgentPromptFormat;
  /** Updates the Agent Prompt token format. */
  setAgentPromptFormat: (format: AgentPromptFormat) => void;
  /** Human-readable export summary shown inside tooltips. */
  summary: string;
  /** Compiled export options. */
  options: readonly ExportOption[];
  /** Currently copied artifact ID, if any. */
  copiedId: string | null;
  /** Whether the shareable link was recently copied. */
  linkCopied: boolean;
  /** Non-blocking warning shown when an uncompressed share URL is very long. */
  shareWarning: string | null;
  /** Dismisses the share URL warning. */
  dismissShareWarning: () => void;
  /** Transient status message shown below the export list. */
  status: string;
  /** Toggles exporting both light and dark polarities vs. active polarity only. */
  toggleIncludeBothPolarities: () => void;
  /** Toggles ornament inclusion across preview and exports. */
  toggleOrnaments: () => void;
  /** Downloads a single compiled export artifact. */
  downloadOption: (option: ExportOption) => void;
  /** Copies a single compiled export artifact to the clipboard. */
  copyOption: (option: ExportOption) => Promise<void>;
  /** Bundles and downloads all export artifacts as a `.zip` archive. */
  downloadAllArchive: () => Promise<void>;
  /** Copies a shareable URL reflecting current in-memory theme state. */
  copyShareableLink: () => Promise<void>;
}

/**
 * Builds compiled export artifacts and provides clipboard, ZIP archive, and share-link actions.
 * @returns Controller state and handlers for `ExportBar`.
 */
export function useExportActions(): ExportActionsController {
  const { state, preset, tokens, overrideCount, toggleOrnaments, getShareableUrl } = useWorkbench();
  const [status, setStatus] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [linkCopied, setLinkCopied] = useState(false);
  const [shareWarning, setShareWarning] = useState<string | null>(null);
  const [includeBothPolarities, setIncludeBothPolarities] = useState(true);
  const [htmlScope, setHtmlScope] = useState<HtmlExportScope>('current');
  const [agentPromptFormat, setAgentPromptFormat] = useState<AgentPromptFormat>('css');
  const statusTimer = useRef<number | null>(null);
  const copiedTimer = useRef<number | null>(null);
  const linkTimer = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (statusTimer.current !== null) window.clearTimeout(statusTimer.current);
      if (copiedTimer.current !== null) window.clearTimeout(copiedTimer.current);
      if (linkTimer.current !== null) window.clearTimeout(linkTimer.current);
    },
    [],
  );

  const announce = useCallback((message: string) => {
    setStatus(message);
    if (statusTimer.current !== null) window.clearTimeout(statusTimer.current);
    statusTimer.current = window.setTimeout(() => setStatus(''), 2400);
  }, []);

  const options = useMemo<ExportOption[]>(
    () =>
      buildExportOptions({
        preset,
        tokens,
        polarity: state.polarity,
        ornamentsEnabled: state.ornamentsEnabled,
        activeSampleUrl: state.activeSampleUrl,
        activePreviewPage: state.activePreviewPage,
        htmlScope,
        agentPromptFormat,
        textureVisible: state.textureVisible,
        overrides: state.overrides,
        colorAdjust: state.colorAdjust,
        overrideCount,
        includeBothPolarities,
      }),
    [
      preset,
      tokens,
      state.polarity,
      state.ornamentsEnabled,
      state.activeSampleUrl,
      state.activePreviewPage,
      state.textureVisible,
      state.overrides,
      state.colorAdjust,
      overrideCount,
      includeBothPolarities,
      htmlScope,
      agentPromptFormat,
    ],
  );

  const summary = useMemo(
    () =>
      `${
        includeBothPolarities
          ? 'Both polarities (Light + Dark)'
          : `${state.polarity === 'dark' ? 'Dark' : 'Light'} polarity only`
      } · ${overrideCount} custom override${overrideCount === 1 ? '' : 's'} · Ornaments ${
        state.ornamentsEnabled ? 'Included' : 'Omitted'
      }`,
    [includeBothPolarities, state.polarity, state.ornamentsEnabled, overrideCount],
  );

  const downloadOption = useCallback(
    (option: ExportOption) => {
      triggerBlobDownload(option.filename, new Blob([option.content], { type: option.mime }));
      announce(`Downloaded ${option.filename}`);
    },
    [announce],
  );

  const copyOption = useCallback(
    async (option: ExportOption) => {
      try {
        await navigator.clipboard.writeText(option.content);
        setCopiedId(option.id);
        announce(`Copied ${option.filename}`);
        if (copiedTimer.current !== null) window.clearTimeout(copiedTimer.current);
        copiedTimer.current = window.setTimeout(() => setCopiedId(null), 1800);
      } catch {
        announce('Clipboard blocked by browser');
      }
    },
    [announce],
  );

  const downloadAllArchive = useCallback(async () => {
    try {
      const archive = await buildExportArchive(
        options.map((option) => ({ name: option.filename, content: option.content })),
      );
      triggerBlobDownload(designSystemArchiveName(preset.id), archive);
      announce(`Downloaded ${designSystemArchiveName(preset.id)}`);
    } catch {
      announce('Could not build the .zip archive');
    }
  }, [announce, options, preset.id]);

  const copyShareableLink = useCallback(async () => {
    const shareUrl = getShareableUrl();
    try {
      await navigator.clipboard.writeText(shareUrl);
      setLinkCopied(true);
      setShareWarning(
        shouldWarnAboutShareUrlLength(shareUrl)
          ? 'Compression is unavailable in this browser, so the copied URL is over 2,000 characters. Some apps may truncate it.'
          : null,
      );
      announce('Copied shareable link');
      if (linkTimer.current !== null) window.clearTimeout(linkTimer.current);
      linkTimer.current = window.setTimeout(() => setLinkCopied(false), 1800);
    } catch {
      announce('Clipboard blocked by browser');
    }
  }, [announce, getShareableUrl]);

  const dismissShareWarning = useCallback(() => setShareWarning(null), []);

  const toggleIncludeBothPolarities = useCallback(() => {
    setIncludeBothPolarities((value) => !value);
  }, []);

  return {
    presetId: preset.id,
    ornamentName: preset.ornament.name,
    polarity: state.polarity,
    overrideCount,
    ornamentsEnabled: state.ornamentsEnabled,
    includeBothPolarities,
    htmlScope,
    setHtmlScope,
    agentPromptFormat,
    setAgentPromptFormat,
    summary,
    options,
    copiedId,
    linkCopied,
    shareWarning,
    dismissShareWarning,
    status,
    toggleIncludeBothPolarities,
    toggleOrnaments,
    downloadOption,
    copyOption,
    downloadAllArchive,
    copyShareableLink,
  };
}
