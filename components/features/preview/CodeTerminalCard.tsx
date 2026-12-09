'use client';

import { useInspectable } from '@/hooks/useInspectable';
import { useCodeTerminalPreview } from '@/hooks/usePreviewInteractions';

const COMMAND = 'npx design-visualizer export --preset swiss --format all';

interface CodePart {
  id: string;
  text: string;
  kind?: 'key' | 'string' | 'comment' | 'accent';
}

interface CodeLine {
  no: number;
  parts: readonly CodePart[];
}

const LINES: readonly CodeLine[] = [
  { no: 1, parts: [{ id: 'l1-c', text: '/* Generated tokens */', kind: 'comment' }] },
  {
    no: 2,
    parts: [
      { id: 'l2-k', text: 'export const ', kind: 'key' },
      { id: 'l2-a', text: 'theme', kind: 'accent' },
      { id: 'l2-p', text: ' = {' },
    ],
  },
  {
    no: 3,
    parts: [
      { id: 'l3-k', text: '  accent: ', kind: 'key' },
      { id: 'l3-s', text: "'#E32219'", kind: 'string' },
      { id: 'l3-c', text: ',' },
    ],
  },
  {
    no: 4,
    parts: [
      { id: 'l4-k', text: '  surface: ', kind: 'key' },
      { id: 'l4-s', text: "'#FFFFFF'", kind: 'string' },
      { id: 'l4-c', text: ',' },
    ],
  },
  {
    no: 5,
    parts: [
      { id: 'l5-k', text: '  radius: ', kind: 'key' },
      { id: 'l5-s', text: "'0px'", kind: 'string' },
      { id: 'l5-c', text: ',' },
    ],
  },
  {
    no: 6,
    parts: [
      { id: 'l6-k', text: '  states: ', kind: 'key' },
      { id: 'l6-s', text: "'hover active focus'", kind: 'string' },
    ],
  },
  { no: 7, parts: [{ id: 'l7-end', text: '};' }] },
];

/**
 * Monospace code terminal specimen with syntax-tinted tokens and copyable CLI command.
 * @returns Code terminal preview card.
 */
export function CodeTerminalCard() {
  const { copied, copyCommand } = useCodeTerminalPreview(COMMAND);
  const card = useInspectable('cardSurface', 'Terminal Surface');
  const badge = useInspectable('badge', 'Terminal Badge');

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
          <button type="button" className="ds-copy" onClick={() => void copyCommand()}>
            {copied ? 'Copied' : 'Copy'}
          </button>
        </div>
        <pre className="ds-terminal-body">
          {LINES.map((line) => (
            <span key={line.no} className="ds-terminal-line">
              <span className="ds-line-no">{line.no}</span>
              <span>
                {line.parts.map((part) => (
                  <span key={part.id} className={part.kind ? `ds-code-${part.kind}` : undefined}>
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
