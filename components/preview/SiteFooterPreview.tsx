'use client';

import { useInspectable } from './use-inspectable';

const COLUMNS: ReadonlyArray<{ title: string; links: readonly string[] }> = [
  { title: 'Architecture', links: ['Token Engine', 'Primitives', 'Compilers', 'Changelog'] },
  { title: 'Resources', links: ['Documentation', 'API Reference', 'Examples', 'License'] },
  { title: 'Governance', links: ['Roadmap', 'Contributing', 'Security', 'Contact'] },
];

export function SiteFooterPreview() {
  const surface = useInspectable('cardSurface', 'Site Footer');
  const link = useInspectable('navigationTab', 'Footer Link');
  const badge = useInspectable('badge', 'Footer Status');
  const chip = useInspectable('buttonSecondary', 'Footer Action');

  return (
    <footer className="dv-footer" aria-label="Site footer" {...surface}>
      <div className="dv-footer-top">
        <div className="dv-footer-brand">
          <div className="dv-footer-title">Design Visualizer</div>
          <p className="dv-footer-colophon">
            A client-side workbench for 100 aesthetic systems, compiled from one resolved token
            tree.
          </p>
          <span className="dv-footer-status" {...badge}>
            <span className="dv-footer-status-dot" aria-hidden="true" />
            ALL SYSTEMS NOMINAL
          </span>
        </div>

        {COLUMNS.map((column) => (
          <div key={column.title} className="dv-footer-col">
            <h4 className="dv-footer-col-title">{column.title}</h4>
            {column.links.map((item) => (
              <button key={item} type="button" className="dv-footer-link" {...link}>
                {item}
              </button>
            ))}
          </div>
        ))}
      </div>

      <div className="dv-footer-legal">
        <span>v2.4 // TOKEN SPEC</span>
        <div className="dv-footer-social">
          <button type="button" className="dv-footer-chip" {...chip}>
            GitHub
          </button>
          <button type="button" className="dv-footer-chip" {...chip}>
            Status
          </button>
          <button type="button" className="dv-footer-chip" {...chip}>
            RSS
          </button>
        </div>
      </div>
    </footer>
  );
}
