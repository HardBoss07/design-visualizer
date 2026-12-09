import { corners, definePreset } from '@/styles/presets/_factory';
import type {
  AiDirectives,
  Category,
  CornerRadii,
  CornerShapeOption,
  EditorialContent,
  IconStyle,
  ImageTreatment,
  Polarity,
  PresetOrnament,
  SurfaceMaterial,
  TextureShader,
  ThemeColors,
} from '@/types/theme';

export interface KitPresetInput {
  id: string;
  number: string;
  name: string;
  category?: Category;
  era: string;
  kicker: string;
  headline: string;
  subline: string;
  motifs: [string, string, string, string];
  editorial: EditorialContent;
  fontsLabel: string;
  rulesLabel: string;
  display: string;
  body: string;
  mono: string;
  polarity: Polarity;
  colors: Omit<ThemeColors, 'success' | 'warning' | 'danger'> &
    Partial<Pick<ThemeColors, 'success' | 'warning' | 'danger'>>;
  cardRadius: number;
  cardCorners?: Partial<CornerRadii>;
  controlRadius?: number;
  borderWidth?: number;
  borderStyle?: string;
  shadow?: string;
  cornerShape?: CornerShapeOption;
  weight?: string;
  tracking?: string;
  transform?: 'uppercase' | 'none';
  transitionSpeed?: string;
  texture: TextureShader;
  surfaceMaterial?: Partial<SurfaceMaterial>;
  image: ImageTreatment;
  icon?: Partial<IconStyle>;
  ornament: PresetOrnament;
  vibe: string;
  extraDo?: string[];
  extraDont?: string[];
}

function directives(input: KitPresetInput): AiDirectives {
  const [material, accent, detail] = input.motifs;
  return {
    vibe: input.vibe,
    layoutRules: [
      `Frame the page with ${input.rulesLabel}.`,
      `Reserve ${accent} for state, emphasis and interactive affordances.`,
      `Use ${detail} as a functional detail rather than ornament.`,
      'Collapse to two columns at 1024px and one column at 640px.',
    ],
    doRules: [
      `Build surfaces from ${material}.`,
      'Respect the authored four-corner radii, corner shape and border weight.',
      'Use tabular numerics for telemetry and metadata.',
      'Keep 44px minimum touch targets on mobile controls.',
      ...(input.extraDo ?? []),
    ],
    dontRules: [
      'Do not substitute default SaaS gradients or glass cards.',
      'Do not flatten corner geometry to a single radius.',
      `Do not use ${accent} as a large background wash.`,
      ...(input.extraDont ?? []),
    ],
    iconography: `${input.motifs[2]} iconography, stroke ${input.icon?.stroke ?? 2}px, ${
      input.icon?.frame ?? 'square'
    } framing${input.icon?.glow && input.icon.glow !== 'none' ? ` and a ${input.icon.glow} glow` : ''}.`,
  };
}

/** Compact authored-preset builder: full tokens, safe card geometry, trinket. */
export function defineKitPreset(input: KitPresetInput) {
  const borderWidth = `${input.borderWidth ?? 1}px`;
  const radius = Math.min(input.cardRadius, 24);
  const control = Math.min(input.controlRadius ?? Math.min(radius, 14), 24);
  const shadow = input.shadow ?? 'none';
  const shape = input.cornerShape ?? 'custom';
  const shared = {
    shadow,
    borderWidth,
    borderStyle: input.borderStyle ?? 'solid',
    cornerShape: shape,
  };
  const colors: ThemeColors = {
    ...input.colors,
    success: input.colors.success ?? '#2E9E5B',
    warning: input.colors.warning ?? '#D99A1B',
    danger: input.colors.danger ?? '#D64545',
  };

  return definePreset({
    id: input.id,
    number: input.number,
    name: input.name,
    category: input.category,
    era: input.era,
    kicker: input.kicker,
    headline: input.headline,
    subline: input.subline,
    motifs: input.motifs,
    editorial: input.editorial,
    fontsLabel: input.fontsLabel,
    rulesLabel: input.rulesLabel,
    polarity: input.polarity,
    iconStyle: {
      stroke: 2,
      cap: 'round',
      join: 'round',
      frame: 'square',
      fillAccent: false,
      glow: 'none',
      ...input.icon,
    },
    ornament: input.ornament,
    aiDirectives: directives(input),
    imageTreatment: input.image,
    tokens: {
      colors,
      typography: {
        display: input.display,
        body: input.body,
        mono: input.mono,
        headlineTransform: input.transform ?? 'none',
        headlineTracking: input.tracking ?? '0',
        headlineWeight: input.weight ?? '700',
        transitionSpeed: input.transitionSpeed ?? '160ms',
      },
      texture: input.texture,
      surfaceMaterial: input.surfaceMaterial,
      geometry: {
        card: { radius: { ...corners(`${radius}px`), ...input.cardCorners }, ...shared },
        buttonPrimary: { radius: corners(`${control}px`), ...shared },
        buttonSecondary: { radius: corners(`${control}px`), ...shared },
        badge: { radius: corners(`${Math.min(control, 8)}px`), ...shared },
        input: { radius: corners(`${Math.min(control, 10)}px`), ...shared },
        toggle: { radius: corners(`${Math.min(control, 12)}px`), ...shared },
        tab: { radius: corners(`${Math.min(control, 10)}px`), ...shared },
        alert: { radius: corners(`${Math.min(radius, 12)}px`), ...shared },
      },
    },
  });
}

export type { ThemeColors };
