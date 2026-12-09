import { defineKitPreset } from '@/styles/presets/_kit';
import { ornamentById } from '@/styles/presets/ornaments';

export const salesforceSlds = defineKitPreset({
  id: 'salesforce-slds',
  number: '132',
  name: '132. Salesforce Lightning Design System / SLDS',
  era: '2015',
  kicker: 'LIGHTNING // DESIGN TOKENS',
  headline: 'Salesforce Lightning',
  subline:
    'Token-driven CRM clarity: cloud-blue actions, dense record pages, and modular cards that keep multi-tenant enterprise data coherent at scale.',
  motifs: ['Cloud Blue', 'Record Card', 'Design Token', 'Kanban Column'],
  editorial: {
    kicker: 'ENTERPRISE PLATFORM',
    title: 'Tokens for Scale',
    excerpt:
      'SLDS introduced platform-agnostic design tokens so a massive multi-tenant CRM could stay consistent across web, mobile, and partner apps. Its clean blue-and-white grammar makes dense records scannable and trustworthy.',
  },
  fontsLabel: 'Salesforce Sans / Source Sans 3 + Source Sans 3 + IBM Plex Mono',
  rulesLabel: '1px token border // 4px radius // record-page panels',
  display: "'Source Sans 3', 'Salesforce Sans', 'Helvetica Neue', Arial, sans-serif",
  body: "'Source Sans 3', 'Salesforce Sans', 'Helvetica Neue', Arial, sans-serif",
  mono: "'IBM Plex Mono', 'SFMono-Regular', monospace",
  polarity: 'light',
  colors: {
    page: '#F3F3F3',
    surface: '#FFFFFF',
    surfaceAlt: '#F3F6F9',
    inset: '#EAF1F8',
    textPrimary: '#181818',
    textSecondary: '#444444',
    textInverse: '#FFFFFF',
    accentPrimary: '#0176D3', // Lightning blue
    accentSecondary: '#586A7A', // slate
    accentHighlight: '#1B96FF',
    border: '#C9C9C9',
  },
  cardRadius: 4,
  controlRadius: 4,
  borderWidth: 1,
  borderStyle: 'solid',
  shadow: '0 2px 2px rgba(0,0,0,0.1)',
  weight: '700',
  tracking: '0',
  transform: 'none',
  texture: { kind: 'none', opacity: 0, color: '#000000', scale: '0px' },
  image: {
    cssFilter: 'saturate(0.9) contrast(1.02)',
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
  ornament: ornamentById('slds-record-header'),
  vibe: 'Salesforce Lightning SLDS: tokenized cloud-blue CRM UI, clean record cards, kanban-ready structure, and scalable enterprise clarity.',
  extraDo: [
    'Use clear record headers, structured form sections, and status badges for dense CRM workflows.',
    'Keep blue action-oriented and consistent; tokens should make spacing and color feel systematic.',
  ],
  extraDont: [
    'Do not use decorative gradients or consumer playfulness that undermines data trust.',
    'Do not cram fields without grouping; density needs hierarchy and whitespace.',
  ],
});
