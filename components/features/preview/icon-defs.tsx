import type { ReactNode } from 'react';

/**
 * Vector glyph specimen definition rendered inside `IconGrid`.
 */
export interface PreviewIcon {
  /** Unique glyph identifier. */
  id: string;
  /** Display caption shown below the icon. */
  name: string;
  /** Monospace catalog code shown in the card header. */
  code: string;
  /** Inline SVG geometry elements inside a 24x24 viewBox. */
  paths: ReactNode;
}

/**
 * Built-in six-glyph adaptive vector set rendered on the preview stage.
 */
export const PREVIEW_ICONS: PreviewIcon[] = [
  {
    id: 'radar',
    name: 'Signal / Radar',
    code: 'GLYPH-01',
    paths: (
      <>
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="5" />
        <line x1="12" y1="12" x2="18.5" y2="5.5" />
        <circle cx="12" cy="12" r="1.5" fill="currentColor" />
      </>
    ),
  },
  {
    id: 'power',
    name: 'Power / Core',
    code: 'GLYPH-02',
    paths: <polygon points="13 2 4 14 11 14 11 22 20 10 13 10 13 2" />,
  },
  {
    id: 'archive',
    name: 'Archive / Grid',
    code: 'GLYPH-03',
    paths: (
      <>
        <rect x="3" y="3" width="7" height="7" />
        <rect x="14" y="3" width="7" height="7" />
        <rect x="14" y="14" width="7" height="7" />
        <rect x="3" y="14" width="7" height="7" />
      </>
    ),
  },
  {
    id: 'terminal',
    name: 'Terminal / Code',
    code: 'GLYPH-04',
    paths: (
      <>
        <rect x="2" y="4" width="20" height="16" rx="1" />
        <polyline points="6 9 10 12 6 15" />
        <line x1="12" y1="15" x2="18" y2="15" />
      </>
    ),
  },
  {
    id: 'compass',
    name: 'Compass / Nav',
    code: 'GLYPH-05',
    paths: (
      <>
        <circle cx="12" cy="12" r="9" />
        <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
      </>
    ),
  },
  {
    id: 'hazard',
    name: 'Hazard / Alert',
    code: 'GLYPH-06',
    paths: (
      <>
        <polygon points="12 3 22 20 2 20 12 3" />
        <line x1="12" y1="9" x2="12" y2="14" />
        <circle cx="12" cy="17.5" r="0.8" fill="currentColor" />
      </>
    ),
  },
];
