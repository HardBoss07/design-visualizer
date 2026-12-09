import { defineKitPreset } from '@/styles/presets/_kit';
import { ornamentById } from '@/styles/presets/ornaments';

export const xeroxStar8010 = defineKitPreset({
  id: 'xerox-star-8010',
  number: '122',
  name: '122. Xerox Star 8010 Desktop Interface',
  era: '1981',
  kicker: 'XEROX STAR // DESKTOP METAPHOR',
  headline: 'Xerox Star 8010',
  subline:
    'The original office desktop: document icons, property sheets, and calm bitmapped windows that made computing feel like paperwork you could touch.',
  motifs: ['Desktop Metaphor', 'Bitmapped Window', 'Property Sheet', 'Office Icon'],
  editorial: {
    kicker: 'FOUNDATIONAL GUI',
    title: 'The Office on Screen',
    excerpt:
      'Xerox Star turned abstract commands into familiar office objects-folders, documents, and property sheets on a bitmapped desktop. It established the visual grammar that later GUIs would inherit.',
  },
  fontsLabel: 'IBM Plex Sans + IBM Plex Serif + IBM Plex Mono',
  rulesLabel: '1px window rule // 2px radius // desktop property-sheet panels',
  display: "'IBM Plex Sans', 'Helvetica Neue', Arial, sans-serif",
  body: "'IBM Plex Serif', Georgia, serif",
  mono: "'IBM Plex Mono', 'Courier New', monospace",
  polarity: 'light',
  colors: {
    page: '#EAEAEA',
    surface: '#F7F7F5',
    surfaceAlt: '#DDDDDA',
    inset: '#D2D2CE',
    textPrimary: '#1A1A1A',
    textSecondary: '#4A4A46',
    textInverse: '#F7F7F5',
    accentPrimary: '#2F5D8A', // muted office blue
    accentSecondary: '#6A6A64', // neutral gray
    accentHighlight: '#8A5A2A', // folder tan accent
    border: '#7A7A74',
  },
  cardRadius: 2,
  controlRadius: 2,
  borderWidth: 1,
  borderStyle: 'solid',
  shadow: '1px 1px 0 rgba(26,26,26,0.18)',
  weight: '600',
  tracking: '0',
  transform: 'none',
  texture: { kind: 'dots', opacity: 0.05, color: '#5A5A56', scale: '8px' },
  image: {
    cssFilter: 'grayscale(1) contrast(1.05) brightness(1)',
    mixBlendMode: 'multiply',
    overlay: 'dots',
    overlayOpacity: 0.06,
    overlays: true,
  },
  icon: {
    stroke: 1.5,
    cap: 'square',
    join: 'miter',
    frame: 'square',
    fillAccent: false,
    glow: 'none',
  },
  ornament: ornamentById('xerox-star-window'),
  vibe: 'Xerox Star 8010: pale office desktop, bitmapped window chrome, property sheets, and the calm first language of graphical office computing.',
  extraDo: [
    'Use window-like panels, clear labels, and document/property-sheet structure.',
    'Keep the palette muted and office-neutral; the metaphor should feel tangible and calm.',
  ],
  extraDont: [
    'Do not use saturated neon colors, glossy gradients, or modern mobile-first chrome.',
    'Do not over-animate; interactions should feel deliberate and workstation-like.',
  ],
});
