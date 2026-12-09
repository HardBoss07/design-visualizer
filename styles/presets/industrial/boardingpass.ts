import { corners, definePreset } from '@/styles/presets/_factory';
import { ornamentById } from '@/styles/presets/ornaments';
import type { AiDirectives } from '@/types/theme';

const ai: AiDirectives = {
  vibe: 'BOARDING PASS // PAN-AM - Perforated dashed tear stubs, bold IATA three-letter airport codes, Pan-Am aviation blue and vermilion stripes, and dot-matrix thermal impact ink. Treat Perforated Tear Stubs as the governing material and IATA Airport Codes as the energy source.',
  layoutRules: [
    'Anchor the composition with 2px dashed #0C4A6E // Radius: 6px // Perforated ticket stub.',
    'Use IATA Airport Codes only where the interface changes state.',
    'Let Aviation Blue & Red carry structure, never decoration.',
    'At 1024px collapse to two columns; at 640px stack to one column with 44px controls.',
  ],
  doRules: [
    'Commit to Perforated Tear Stubs and IATA Airport Codes as the full palette logic.',
    'Repeat Impact Printer Ink as a recognizable wayfinding signature.',
    'Keep borders and radii exactly as authored: 2px dashed #0C4A6E // Radius: 6px // Perforated ticket stub.',
    'Etch a compact 2D PDF417 barcode cue beside every coupon code.',
    'Use tabular numerics for all telemetry, indices and timestamps.',
  ],
  dontRules: [
    'Do not import generic SaaS gloss, blur or default indigo gradients.',
    'Do not round every corner; the four-corner radii are part of the identity.',
    'Do not use IATA Airport Codes for body text or large background fills.',
    'Do not exceed the authored border weight or shadow depth.',
  ],
  iconography: 'Stroke 2px with square caps and miter joins; square framing, accent-filled.',
};

export const boardingpass = definePreset({
  id: 'boardingpass',
  number: '18',
  name: '18. Vintage Airline Boarding Pass & Baggage Tag',
  era: '1970s-1990s',
  kicker: 'ZRH ✈ JFK // SEAT 04A // GATE B12',
  headline: 'BOARDING PASS // PAN-AM',
  subline:
    'Perforated dashed tear stubs, bold IATA three-letter airport codes, Pan-Am aviation blue and vermilion stripes, and dot-matrix thermal impact ink.',
  motifs: [
    'Perforated Tear Stubs',
    'IATA Airport Codes',
    'Aviation Blue & Red',
    'Impact Printer Ink',
  ],
  editorial: {
    kicker: 'INTERNATIONAL AIR TRANSPORT',
    title: 'Ephemeral Logistics of Jet-Age Travel',
    excerpt:
      'Every flight coupon encoded routing, fare class, gate, and baggage claim numbers onto perforated cardstock meant to be torn at the jetbridge.',
  },
  fontsLabel: 'Oswald + Courier Prime',
  rulesLabel: '2px dashed #0C4A6E // Radius: 6px // Perforated ticket stub',
  iconStyle: {
    stroke: 2,
    cap: 'square',
    join: 'miter',
    frame: 'square',
    fillAccent: true,
    glow: 'none',
  },
  polarity: 'light',
  tokens: {
    colors: {
      page: '#E2E8F0',
      surface: '#FFFFFF',
      surfaceAlt: '#F1F5F9',
      inset: '#0C4A6E',
      textPrimary: '#0F172A',
      textSecondary: '#0C4A6E',
      textInverse: '#FFFFFF',
      accentPrimary: '#0284C7',
      accentSecondary: '#DC2626',
      accentHighlight: '#F59E0B',
      border: '#0C4A6E',
    },
    geometry: {
      card: {
        radius: corners('8px', '8px', '8px', '8px'),
        shadow: '0 4px 12px rgba(15, 23, 42, 0.12)',
        borderWidth: '2px',
        borderStyle: 'dashed',
      },
      buttonPrimary: {
        radius: corners('6px', '6px', '6px', '6px'),
        shadow: '0 2px 0 #0C4A6E',
        borderWidth: '2px',
        borderStyle: 'dashed',
      },
      buttonSecondary: {
        radius: corners('6px', '6px', '6px', '6px'),
        shadow: '0 2px 0 #0C4A6E',
        borderWidth: '2px',
        borderStyle: 'dashed',
      },
      badge: {
        radius: corners('4px', '4px', '4px', '4px'),
        shadow: 'none',
        borderWidth: '2px',
        borderStyle: 'dashed',
      },
      input: {
        radius: corners('4px', '4px', '4px', '4px'),
        shadow: 'none',
        borderWidth: '2px',
        borderStyle: 'dashed',
      },
    },
    typography: {
      display: "'Oswald', sans-serif",
      body: "'Courier Prime', monospace",
      mono: "'Courier Prime', monospace",
      headlineTransform: 'uppercase',
      headlineTracking: '0.03em',
      headlineWeight: '700',
      transitionSpeed: '160ms',
    },
    texture: {
      kind: 'stripes',
      opacity: 0.3,
      color: '#0C4A6E',
      scale: '12px',
    },
  },
  imageTreatment: {
    cssFilter: 'sepia(0.2) saturate(0.8) contrast(1.08)',
    mixBlendMode: 'multiply',
    overlay: 'halftone',
    overlayOpacity: 0.28,
    overlays: true,
  },
  ornament: ornamentById('boarding-stub'),
  aiDirectives: ai,
});
