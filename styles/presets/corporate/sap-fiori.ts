import { defineKitPreset } from '@/styles/presets/_kit';
import { ornamentById } from '@/styles/presets/ornaments';

export const sapFiori = defineKitPreset({
  id: 'sap-fiori',
  number: '131',
  name: '131. SAP Fiori',
  era: '2013',
  kicker: 'FIORI LAUNCHPAD // ROLE-BASED',
  headline: 'SAP Fiori',
  subline:
    'Enterprise ERP made humane: slate-blue tiles, clean tabular workspaces, and role-based launchpads that turn complexity into focused tasks.',
  motifs: ['Launchpad Tile', 'SAP Blue', 'Analytical Table', 'Role-Based Shell'],
  editorial: {
    kicker: 'ENTERPRISE UX',
    title: 'One Task at a Time',
    excerpt:
      'SAP Fiori replaced dense mainframe-era ERP screens with role-based tiles and clear workflows. Its calm blue-and-white language signals control, clarity, and business confidence across complex operations.',
  },
  fontsLabel: '72 / Source Sans 3 + Source Sans 3 + IBM Plex Mono',
  rulesLabel: '1px shell rule // 8px radius // launchpad tile panels',
  display: "'Source Sans 3', '72', 'Helvetica Neue', Arial, sans-serif",
  body: "'Source Sans 3', '72', 'Helvetica Neue', Arial, sans-serif",
  mono: "'IBM Plex Mono', 'SFMono-Regular', monospace",
  polarity: 'light',
  colors: {
    page: '#F5F6F7',
    surface: '#FFFFFF',
    surfaceAlt: '#EEF2F6',
    inset: '#E5EAF0',
    textPrimary: '#1D2D3E',
    textSecondary: '#556B82',
    textInverse: '#FFFFFF',
    accentPrimary: '#0A6ED1', // SAP Fiori blue
    accentSecondary: '#354A5F', // shell slate
    accentHighlight: '#0854A0',
    border: '#D9D9D9',
  },
  cardRadius: 8,
  controlRadius: 8,
  borderWidth: 1,
  borderStyle: 'solid',
  shadow: '0 0 2px rgba(0,0,0,0.1), 0 2px 4px rgba(0,0,0,0.05)',
  weight: '600',
  tracking: '0',
  transform: 'none',
  texture: { kind: 'none', opacity: 0, color: '#000000', scale: '0px' },
  image: {
    cssFilter: 'saturate(0.85) contrast(1.02) brightness(1)',
    mixBlendMode: 'normal',
    overlay: 'none',
    overlayOpacity: 0,
    overlays: false,
  },
  icon: {
    stroke: 1.75,
    cap: 'round',
    join: 'round',
    frame: 'circle',
    fillAccent: false,
    glow: 'none',
  },
  ornament: ornamentById('fiori-object-kpi'),
  vibe: 'SAP Fiori: airy launchpad tiles, slate-blue enterprise calm, role-based clarity, and clean analytical workspaces for complex business tasks.',
  extraDo: [
    'Use tile-like grouping and clear page hierarchy to make complex workflows feel role-specific and manageable.',
    'Keep tables and forms spacious and legible; business density should not become visual noise.',
  ],
  extraDont: [
    'Do not recreate legacy ERP clutter with cramped borders and too many simultaneous controls.',
    'Do not use playful consumer gradients or decorative illustration in core workflows.',
  ],
});
