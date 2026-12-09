import { defineKitPreset } from '@/styles/presets/_kit';
import { ornamentById } from '@/styles/presets/ornaments';

export const dadaismPhotomontage = defineKitPreset({
  id: 'dadaism-photomontage',
  number: '113',
  name: '113. Dadaism & Photomontage',
  era: 'c. 1916 - 1924',
  kicker: 'ANTI-ART // CABARET VOLTAIRE',
  headline: 'Dada Photomontage',
  subline:
    'Ransom-note letters, cut newsprint, and deliberate discord. Meaning is assembled from fragments and refuses to behave.',
  motifs: ['Newsprint Collage', 'Ransom Type', 'Cut-Edge Fragment', 'Ink Black & Red'],
  editorial: {
    kicker: 'ANTI-MANIFESTO',
    title: 'Logic Is Broken',
    excerpt:
      'Dada answered the catastrophe of WWI with absurdity and collage. Photomontage and mismatched letterforms mocked propaganda, taste, and the idea that design must be harmonious.',
  },
  fontsLabel: 'Special Elite + Courier Prime + IBM Plex Mono',
  rulesLabel: '2px cut rule // 0px radius // collage-slab panels',
  display: "'Special Elite', 'Courier New', monospace",
  body: "'Courier Prime', 'Courier New', monospace",
  mono: "'IBM Plex Mono', monospace",
  polarity: 'light',
  colors: {
    page: '#EFE7D8',
    surface: '#F8F2E6',
    surfaceAlt: '#E3D8C4',
    inset: '#D8CCB6',
    textPrimary: '#161514',
    textSecondary: '#3E3A35',
    textInverse: '#F8F2E6',
    accentPrimary: '#B12E2A', // agitational red
    accentSecondary: '#1A1A1A', // ink black
    accentHighlight: '#6B6A66', // newsprint gray
    border: '#2A2825',
  },
  cardRadius: 0,
  controlRadius: 0,
  borderWidth: 2,
  borderStyle: 'solid',
  shadow: '3px 3px 0 rgba(22,21,20,0.16)',
  weight: '400',
  tracking: '0.02em',
  transform: 'uppercase',
  texture: { kind: 'paper', opacity: 0.2, color: '#5A554D', scale: '120px' },
  image: {
    cssFilter: 'grayscale(1) contrast(1.35) brightness(0.96)',
    mixBlendMode: 'multiply',
    overlay: 'stipple',
    overlayOpacity: 0.14,
    overlays: true,
  },
  icon: {
    stroke: 1.75,
    cap: 'square',
    join: 'miter',
    frame: 'square',
    fillAccent: false,
    glow: 'none',
  },
  ornament: ornamentById('dada-cutout'),
  vibe: 'Dada photomontage: newsprint collage, ransom-note type, cut-paper black and red, and anti-harmonious protest against polite design.',
  extraDo: [
    'Use hard-edged panels, stark black rules, and typewriter/mono textures to evoke cut-and-paste assembly.',
    'Let contrast feel abrupt; red should puncture the grayscale like a propaganda slash.',
    'Mix ransom-note type scales: clipped headlines against quiet typewriter body copy.',
  ],
  extraDont: [
    'Do not use polished gradients, harmonious pastel systems, or smooth corporate symmetry.',
    'Do not make everything neat; controlled roughness is the point, but keep text legible.',
  ],
});
