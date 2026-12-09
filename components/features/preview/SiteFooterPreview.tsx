'use client';

import { useInspectable } from '@/hooks/useInspectable';
import { PRESET_COUNT } from '@/styles/registry';

const REPO = 'https://github.com/HardBoss07/design-visualizer';

const COLUMNS: ReadonlyArray<{
  title: string;
  links: ReadonlyArray<{ label: string; href: string }>;
}> = [
  {
    title: 'Architecture',
    links: [
      { label: 'Token Engine', href: `${REPO}/tree/main/lib` },
      { label: 'Primitives', href: `${REPO}/tree/main/styles` },
      { label: 'Compilers', href: `${REPO}/tree/main/lib/compilers` },
      { label: 'Presets', href: `${REPO}/tree/main/styles/presets` },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'README', href: `${REPO}/blob/main/README.md` },
      { label: 'Token Schema', href: `${REPO}/blob/main/types/theme.ts` },
      { label: 'Documentation', href: `${REPO}/tree/main/docs` },
      { label: 'License', href: `${REPO}/blob/main/LICENSE` },
    ],
  },
  {
    title: 'Governance',
    links: [
      { label: 'Commits', href: `${REPO}/commits/main` },
      { label: 'Agent Spec', href: `${REPO}/blob/main/AGENTS.md` },
      { label: 'Issues', href: `${REPO}/issues` },
      { label: 'Contact', href: 'https://m4tt3o.dev/contact' },
    ],
  },
];

const ACTIONS = [
  { label: 'm4tt3o.dev', href: 'https://m4tt3o.dev' },
  { label: 'Contact', href: 'https://m4tt3o.dev/contact' },
  { label: 'GitHub', href: 'https://github.com/HardBoss07' },
  { label: 'Repository', href: REPO },
] as const;

/**
 * Multi-column site footer specimen with real repository and documentation links.
 * @returns Site footer specimen block.
 */
export function SiteFooterPreview() {
  const surface = useInspectable('cardSurface', 'Site Footer');
  const link = useInspectable('navigationTab', 'Footer Link');
  const badge = useInspectable('badge', 'Footer Status');
  const chip = useInspectable('buttonSecondary', 'Footer Action');

  return (
    <footer className="dv-footer" {...surface}>
      <div className="dv-footer-top">
        <div className="dv-footer-brand">
          <div className="dv-footer-title">Design Visualizer</div>
          <p className="dv-footer-colophon">
            A client-side workbench for {PRESET_COUNT} aesthetic systems, compiled from one resolved
            token tree.
          </p>
          <span className="dv-footer-status" {...badge}>
            <span className="dv-footer-status-dot" aria-hidden="true" />
            ALL SYSTEMS NOMINAL
          </span>
          <p className="dv-footer-colophon">
            Built by{' '}
            <a
              href="https://m4tt3o.dev"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: 'var(--ds-accent-primary)', textDecoration: 'none' }}
            >
              m4tt3o.dev
            </a>
          </p>
        </div>

        {COLUMNS.map((column) => (
          <div key={column.title} className="dv-footer-col">
            <h4 className="dv-footer-col-title">{column.title}</h4>
            {column.links.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="dv-footer-link"
                style={{ textDecoration: 'none' }}
                {...link}
              >
                {item.label}
              </a>
            ))}
          </div>
        ))}
      </div>

      <div className="dv-footer-legal">
        <a
          href={`${REPO}/blob/main/types/theme.ts`}
          target="_blank"
          rel="noopener noreferrer"
          style={{ color: 'inherit', textDecoration: 'none' }}
        >
          {'v2.4 // TOKEN SPEC'}
        </a>
        <div className="dv-footer-social">
          {ACTIONS.map((action) => (
            <a
              key={action.label}
              href={action.href}
              target="_blank"
              rel="noopener noreferrer"
              className="dv-footer-chip"
              style={{ textDecoration: 'none' }}
              {...chip}
            >
              {action.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
