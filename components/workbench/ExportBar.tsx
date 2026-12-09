'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { compileDesignMd } from '@/lib/compilers/to-design-md';
import { compileHtmlDocument } from '@/lib/compilers/to-html';
import { compileStylesheet } from '@/lib/compilers/to-stylesheet';
import { compileTailwind } from '@/lib/compilers/to-tailwind';
import { buildExportArchive, designSystemArchiveName } from '@/lib/compilers/compactor/archive';
import { useWorkbench } from '@/store/workbench-context';
import { ExportOptionCard, type ExportOption } from './ExportOptionCard';
import { PanelSection, TinyButton } from './ui';

function downloadFile(filename: string, mime: string, content: string) {
  const blob = new Blob([content], { type: mime });
  downloadBlob(filename, blob);
}

function downloadBlob(filename: string, blob: Blob) {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
}

export function ExportBar() {
  const { state, preset, tokens, overrideCount, toggleOrnaments } = useWorkbench();
  const [status, setStatus] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [includeBothPolarities, setIncludeBothPolarities] = useState(true);
  const statusTimer = useRef<number | null>(null);
  const copiedTimer = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (statusTimer.current !== null) window.clearTimeout(statusTimer.current);
      if (copiedTimer.current !== null) window.clearTimeout(copiedTimer.current);
    },
    [],
  );

  const options = useMemo<ExportOption[]>(
    () => [
      {
        id: 'html',
        title: 'Standalone HTML',
        filename: `${preset.id}-specimen.html`,
        subtitle: 'Full interactive preview page',
        whatsInside:
          'Single self-contained HTML5 file with embedded CSS, Google Fonts, all 12 UI preview sections, working interactive controls, image filters, and active ornaments-ready to open in any browser.',
        bestFor:
          'Sharing a live visual mockup, archiving a customized theme, or inspecting rendered HTML/CSS.',
        mime: 'text/html',
        content: compileHtmlDocument({
          preset,
          tokens,
          polarity: state.polarity,
          ornamentsEnabled: state.ornamentsEnabled,
          activeSampleUrl: state.activeSampleUrl,
          overrideCount,
          textureVisible: state.textureVisible,
          includeBothPolarities,
        }),
      },
      {
        id: 'css',
        title: 'Vanilla CSS',
        filename: 'style.css',
        subtitle: 'CSS variables, states & media rules',
        whatsInside:
          'Standalone :root custom properties, exact four-corner radii, hover/active/focus state rules, image treatment filters and tablet/mobile media queries.',
        bestFor:
          'Dropping the theme into plain HTML/CSS projects or auditing the exact resolved token values.',
        mime: 'text/css',
        content: compileStylesheet(
          tokens,
          preset.imageTreatment,
          preset.ornament,
          state.ornamentsEnabled,
          includeBothPolarities,
        ),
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
        content: compileTailwind(
          tokens,
          preset.ornament,
          state.ornamentsEnabled,
          includeBothPolarities,
        ),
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
        content: compileDesignMd({
          preset,
          tokens,
          overrides: state.overrides,
          colorAdjust: state.colorAdjust,
          polarity: state.polarity,
          ornamentsEnabled: state.ornamentsEnabled,
          includeBothPolarities,
        }),
      },
    ],
    [preset, tokens, state, overrideCount, includeBothPolarities],
  );

  const summary = `${
    includeBothPolarities
      ? 'Both polarities (Light + Dark)'
      : `${state.polarity === 'dark' ? 'Dark' : 'Light'} polarity only`
  } · ${overrideCount} custom override${overrideCount === 1 ? '' : 's'} · Ornaments ${
    state.ornamentsEnabled ? 'Included' : 'Omitted'
  }`;

  const announce = (message: string) => {
    setStatus(message);
    if (statusTimer.current !== null) window.clearTimeout(statusTimer.current);
    statusTimer.current = window.setTimeout(() => setStatus(''), 2400);
  };

  const download = (option: ExportOption) => {
    downloadFile(option.filename, option.mime, option.content);
    announce(`Downloaded ${option.filename}`);
  };

  const copy = async (option: ExportOption) => {
    try {
      await navigator.clipboard.writeText(option.content);
      setCopiedId(option.id);
      announce(`Copied ${option.filename}`);
      if (copiedTimer.current !== null) window.clearTimeout(copiedTimer.current);
      copiedTimer.current = window.setTimeout(() => setCopiedId(null), 1800);
    } catch {
      announce('Clipboard blocked by browser');
    }
  };

  const downloadAll = async () => {
    try {
      const archive = await buildExportArchive(
        options.map((option) => ({ name: option.filename, content: option.content })),
      );
      downloadBlob(designSystemArchiveName(preset.id), archive);
      announce(`Downloaded ${designSystemArchiveName(preset.id)}`);
    } catch {
      announce('Could not build the .zip archive');
    }
  };

  return (
    <PanelSection
      title="Export"
      hint={`${preset.id} · ${overrideCount} override${overrideCount === 1 ? '' : 's'} · ${state.polarity}`}
      action={
        <TinyButton onClick={downloadAll} title="Download all four artifacts">
          All ↓
        </TinyButton>
      }
    >
      <button
        type="button"
        onClick={() => setIncludeBothPolarities((value) => !value)}
        aria-pressed={includeBothPolarities}
        className={`mb-2 w-full rounded-md border px-2 py-1.5 font-mono text-[10px] font-bold tracking-wide transition ${
          includeBothPolarities
            ? 'border-sky-300 bg-sky-400 text-slate-950'
            : 'border-white/10 bg-white/5 text-slate-200 hover:bg-white/10'
        }`}
      >
        Polarity:{' '}
        {includeBothPolarities
          ? 'BOTH (LIGHT + DARK)'
          : `ACTIVE ONLY (${state.polarity.toUpperCase()})`}
      </button>
      <button
        type="button"
        onClick={toggleOrnaments}
        aria-pressed={state.ornamentsEnabled}
        className={`mb-2 w-full rounded-md border px-2 py-1.5 font-mono text-[10px] font-bold tracking-wide transition ${
          state.ornamentsEnabled
            ? 'border-emerald-300 bg-emerald-400 text-slate-950'
            : 'border-white/10 bg-white/5 text-slate-200 hover:bg-white/10'
        }`}
      >
        Ornaments: {state.ornamentsEnabled ? 'ON' : 'OFF'} · {preset.ornament.name}
      </button>
      <div className="space-y-1.5">
        {options.map((option) => (
          <ExportOptionCard
            key={option.id}
            option={option}
            summary={summary}
            copied={copiedId === option.id}
            onDownload={() => download(option)}
            onCopy={() => void copy(option)}
          />
        ))}
      </div>
      <p className="mt-2 min-h-3 font-mono text-[9px] text-sky-300">{status}</p>
    </PanelSection>
  );
}
