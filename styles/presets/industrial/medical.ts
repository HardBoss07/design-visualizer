import { corners, definePreset } from '@/styles/presets/_factory';
import { ornamentById } from '@/styles/presets/ornaments';
import type { AiDirectives } from '@/types/theme';

const ai: AiDirectives = {
  vibe: 'Clinical Telemetry - Sterile laboratory white surfaces, high-legibility bio-blue and clinical warning red accents, strict tabular readouts, and zero decorative flourishes. Treat Sterile Clinical White as the governing material and Bio-Blue #0284C7 as the energy source.',
  layoutRules: [
    'Anchor the composition with 1px solid #CBD5E1 // Radius: 6px // Clean clinical micro-grid.',
    'Use Bio-Blue #0284C7 only where the interface changes state.',
    'Let Warning Red #DC2626 carry structure, never decoration.',
    'At 1024px collapse to two columns; at 640px stack to one column with 44px controls.',
  ],
  doRules: [
    'Commit to Sterile Clinical White and Bio-Blue #0284C7 as the full palette logic.',
    'Repeat ISO Precision Grid as a recognizable wayfinding signature.',
    'Keep borders and radii exactly as authored: 1px solid #CBD5E1 // Radius: 6px // Clean clinical micro-grid.',
    'Use tabular numerics for all telemetry, indices and timestamps.',
  ],
  dontRules: [
    'Do not import generic SaaS gloss, blur or default indigo gradients.',
    'Do not round every corner; the four-corner radii are part of the identity.',
    'Do not use Bio-Blue #0284C7 for body text or large background fills.',
    'Do not exceed the authored border weight or shadow depth.',
  ],
  iconography: 'Stroke 2px with round caps and round joins; square framing.',
};

export const medical = definePreset({
  id: 'medical',
  number: '44',
  name: '44. Medical & Laboratory Instrumentation',
  era: 'ISO-7010 / Clinical',
  kicker: 'DIAGNOSTIC UNIT // ISO-13485',
  headline: 'Clinical Telemetry',
  subline:
    'Sterile laboratory white surfaces, high-legibility bio-blue and clinical warning red accents, strict tabular readouts, and zero decorative flourishes.',
  motifs: [
    'Sterile Clinical White',
    'Bio-Blue #0284C7',
    'Warning Red #DC2626',
    'ISO Precision Grid',
  ],
  editorial: {
    kicker: 'BIOMEDICAL DIAGNOSTICS',
    title: 'Unambiguous Legibility Under Pressure',
    excerpt:
      'Medical interfaces eliminate ambiguity through clear hierarchy, standardized ISO hazard symbols, and rock-solid tabular numeric alignment.',
  },
  fontsLabel: 'Inter + IBM Plex Mono',
  rulesLabel: '1px solid #CBD5E1 // Radius: 6px // Clean clinical micro-grid',
  iconStyle: {
    stroke: 2,
    cap: 'round',
    join: 'round',
    frame: 'square',
    fillAccent: false,
    glow: 'none',
  },
  polarity: 'light',
  tokens: {
    colors: {
      page: '#F1F5F9',
      surface: '#FFFFFF',
      surfaceAlt: '#F8FAFC',
      inset: '#0F172A',
      textPrimary: '#0F172A',
      textSecondary: '#475569',
      textInverse: '#38BDF8',
      accentPrimary: '#0284C7',
      accentSecondary: '#DC2626',
      accentHighlight: '#10B981',
      border: '#CBD5E1',
    },
    geometry: {
      card: {
        radius: corners('8px', '8px', '8px', '8px'),
        shadow: '0 1px 3px rgba(15, 23, 42, 0.08)',
        borderWidth: '1px',
        borderStyle: 'solid',
      },
      buttonPrimary: {
        radius: corners('6px', '6px', '6px', '6px'),
        shadow: '0 1px 2px rgba(15, 23, 42, 0.08)',
        borderWidth: '1px',
        borderStyle: 'solid',
      },
      buttonSecondary: {
        radius: corners('6px', '6px', '6px', '6px'),
        shadow: '0 1px 2px rgba(15, 23, 42, 0.08)',
        borderWidth: '1px',
        borderStyle: 'solid',
      },
      badge: {
        radius: corners('4px', '4px', '4px', '4px'),
        shadow: 'none',
        borderWidth: '1px',
        borderStyle: 'solid',
      },
      input: {
        radius: corners('4px', '4px', '4px', '4px'),
        shadow: 'none',
        borderWidth: '1px',
        borderStyle: 'solid',
      },
    },
    typography: {
      display: "'Inter', sans-serif",
      body: "'Inter', sans-serif",
      mono: "'IBM Plex Mono', monospace",
      headlineTransform: 'none',
      headlineTracking: '-0.02em',
      headlineWeight: '700',
      transitionSpeed: '160ms',
    },
    texture: {
      kind: 'grid',
      opacity: 0.1,
      color: '#94A3B8',
      scale: '20px',
    },
    surfaceMaterial: {
      surfaceGradient:
        'repeating-linear-gradient(0deg, rgba(148,163,184,0.18) 0 1px, transparent 1px 4px), repeating-linear-gradient(90deg, rgba(148,163,184,0.18) 0 1px, transparent 1px 4px)',
    },
  },
  imageTreatment: {
    cssFilter: 'saturate(0.85) contrast(1.08)',
    mixBlendMode: 'normal',
    overlay: 'grid',
    overlayOpacity: 0.12,
    overlays: true,
  },
  ornament: ornamentById('ecg-waveform'),
  aiDirectives: ai,
});
