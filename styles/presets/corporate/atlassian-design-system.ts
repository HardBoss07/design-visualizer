import { defineKitPreset } from '@/styles/presets/_kit';
import { ornamentById } from '@/styles/presets/ornaments';

export const atlassianDesignSystem = defineKitPreset({
  id: 'atlassian-design-system',
  number: '133',
  name: '133. Atlassian Design System',
  era: '2015',
  kicker: 'JIRA / CONFLUENCE // TEAM FLOW',
  headline: 'Atlassian Design System',
  subline:
    'Crisp cobalt actions, modular issue cards, and status lozenges for collaborative software. Built for velocity, visibility, and shared work.',
  motifs: ['Cobalt Action', 'Kanban Card', 'Status Lozenge', 'Neutral Slate'],
  editorial: {
    kicker: 'COLLABORATION SYSTEM',
    title: 'Make Work Visible',
    excerpt:
      'Atlassian’s system standardizes agile tracking and documentation with scannable cards, clear status badges, and confident blue actions. It turns team coordination into a legible, repeatable interface language.',
  },
  fontsLabel: 'Charlie Text / Inter + Inter + IBM Plex Mono',
  rulesLabel: '1px neutral rule // 3px radius // kanban card panels',
  display: "'Inter', 'Charlie Display', 'Helvetica Neue', Arial, sans-serif",
  body: "'Inter', 'Charlie Text', 'Helvetica Neue', Arial, sans-serif",
  mono: "'IBM Plex Mono', 'SFMono-Regular', monospace",
  polarity: 'light',
  colors: {
    page: '#F4F5F7',
    surface: '#FFFFFF',
    surfaceAlt: '#EBECF0',
    inset: '#DFE1E6',
    textPrimary: '#172B4D',
    textSecondary: '#44546F',
    textInverse: '#FFFFFF',
    accentPrimary: '#0C66E4', // Atlassian blue (AA)
    accentSecondary: '#5E6C84', // neutral
    accentHighlight: '#1D7AFC',
    border: '#C1C7D0',
  },
  cardRadius: 3,
  controlRadius: 3,
  borderWidth: 1,
  borderStyle: 'solid',
  shadow: '0 1px 1px rgba(9,30,66,0.13), 0 0 1px rgba(9,30,66,0.25)',
  weight: '600',
  tracking: '-0.01em',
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
  ornament: ornamentById('atlassian-lozenge'),
  vibe: 'Atlassian Design System: cobalt actions, neutral slate surfaces, kanban cards and status lozenges for clear collaborative team software.',
  extraDo: [
    'Use compact cards, lozenge-like badges, and clear status color coding with text labels.',
    'Keep layouts scannable for issue tracking and documentation workflows.',
  ],
  extraDont: [
    'Do not use decorative gradients or heavy shadows that obscure content hierarchy.',
    'Do not rely on color alone for status; pair with labels and icons where possible.',
  ],
});
