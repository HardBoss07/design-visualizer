'use client';

import { useState } from 'react';
import { useInspectable } from './use-inspectable';

const COMMAND = 'npx design-visualizer export --preset swiss --format all';

const LINES: Array<{
  no: number;
  parts: Array<{ text: string; kind?: 'key' | 'string' | 'comment' | 'accent' }>;
}> = [
  { no: 1, parts: [{ text: '/* Generated tokens */', kind: 'comment' }] },
  {
    no: 2,
    parts: [
      { text: 'export const ', kind: 'key' },
      { text: 'theme', kind: 'accent' },
      { text: ' = {' },
    ],
  },
  {
    no: 3,
    parts: [
      { text: '  accent: ', kind: 'key' },
      { text: "'#E32219'", kind: 'string' },
      { text: ',' },
    ],
  },
  {
    no: 4,
    parts: [
      { text: '  surface: ', kind: 'key' },
      { text: "'#FFFFFF'", kind: 'string' },
      { text: ',' },
    ],
  },
  {
    no: 5,
    parts: [{ text: '  radius: ', kind: 'key' }, { text: "'0px'", kind: 'string' }, { text: ',' }],
  },
  {
    no: 6,
    parts: [
      { text: '  states: ', kind: 'key' },
      { text: "'hover active focus'", kind: 'string' },
    ],
  },
  { no: 7, parts: [{ text: '};' }] },
];

export function CodeTerminalCard() {
  const [copied, setCopied] = useState(false);
  const card = useInspectable('cardSurface', 'Terminal Surface');
  const badge = useInspectable('badge', 'Terminal Badge');

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(COMMAND);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <article className="ds-surface ds-panel flex flex-col gap-3" {...card}>
      <div className="flex items-center justify-between gap-2 border-b border-current/20 pb-3">
        <span className="ds-eyebrow">10 / Code Terminal</span>
        <span className="ds-badge px-2 py-0.5 text-[10px]" {...badge}>
          TOKENS v4
        </span>
      </div>

      <div className="ds-terminal">
        <div className="ds-terminal-bar">
          <span>design-visualizer - zsh</span>
          <button type="button" className="ds-copy" onClick={() => void copy()}>
            {copied ? 'Copied' : 'Copy'}
          </button>
        </div>
        <pre className="ds-terminal-body">
          {LINES.map((line) => (
            <span key={line.no} className="ds-terminal-line">
              <span className="ds-line-no">{line.no}</span>
              <span>
                {line.parts.map((part, index) => (
                  <span
                    key={`${line.no}-${index}`}
                    className={part.kind ? `ds-code-${part.kind}` : undefined}
                  >
                    {part.text}
                  </span>
                ))}
              </span>
            </span>
          ))}
        </pre>
      </div>

      <dl className="ds-meta-strip">
        <div>
          <dt>Shell</dt>
          <dd>zsh 5.9</dd>
        </div>
        <div>
          <dt>Preset</dt>
          <dd>swiss</dd>
        </div>
        <div>
          <dt>Format</dt>
          <dd>css / md</dd>
        </div>
        <div>
          <dt>Exit</dt>
          <dd>0</dd>
        </div>
      </dl>
    </article>
  );
}
