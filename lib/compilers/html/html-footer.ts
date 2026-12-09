import { PRESET_COUNT } from '@/styles/registry';
import { escapeAttr, escapeHtml } from './html-escape';

const REPO = 'https://github.com/HardBoss07/design-visualizer';

const COLUMNS = [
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
] as const;

const ACTIONS = [
  { label: 'm4tt3o.dev', href: 'https://m4tt3o.dev' },
  { label: 'Contact', href: 'https://m4tt3o.dev/contact' },
  { label: 'GitHub', href: 'https://github.com/HardBoss07' },
  { label: 'Repository', href: REPO },
] as const;

/** Exported footer chrome, mirroring <SiteFooterPreview />. */
export function footerSection(): string {
  const cols = COLUMNS.map(
    (column) =>
      `<div class="dv-footer-col"><h4 class="dv-footer-col-title">${column.title}</h4>${column.links.map((link) => `<a href="${escapeAttr(link.href)}" target="_blank" rel="noopener noreferrer" class="dv-footer-link" style="text-decoration:none">${escapeHtml(link.label)}</a>`).join('')}</div>`,
  ).join('');
  const actions = ACTIONS.map(
    (action) =>
      `<a href="${escapeAttr(action.href)}" target="_blank" rel="noopener noreferrer" class="dv-footer-chip" style="text-decoration:none">${escapeHtml(action.label)}</a>`,
  ).join('');
  return `      <footer class="dv-footer" aria-label="Site footer">
        <div class="dv-footer-top"><div class="dv-footer-brand"><div class="dv-footer-title">Design Visualizer</div><p class="dv-footer-colophon">A client-side workbench for ${PRESET_COUNT} aesthetic systems, compiled from one resolved token tree.</p><span class="dv-footer-status"><span class="dv-footer-status-dot" aria-hidden="true"></span>ALL SYSTEMS NOMINAL</span><p class="dv-footer-colophon">Built by <a href="https://m4tt3o.dev" target="_blank" rel="noopener noreferrer" style="color:var(--ds-accent-primary);text-decoration:none">m4tt3o.dev</a></p></div>${cols}</div>
        <div class="dv-footer-legal"><a href="${REPO}/blob/main/types/theme.ts" target="_blank" rel="noopener noreferrer" style="color:inherit;text-decoration:none">v2.4 // TOKEN SPEC</a><div class="dv-footer-social">${actions}</div></div>
      </footer>`;
}
