import type { ThemeTypography } from '@/types/theme';

export interface GoogleFontDef {
  family: string;
  id: string;
  slug: string;
  weights: readonly string[];
}

export const GOOGLE_FONT_DEFS: readonly GoogleFontDef[] = [
  { family: 'Abril Fatface', id: 'Abril_Fatface', slug: 'abril-fatface', weights: ['400'] },
  { family: 'Anton', id: 'Anton', slug: 'anton', weights: ['400'] },
  { family: 'Archivo', id: 'Archivo', slug: 'archivo', weights: ['400', '500', '600', '700'] },
  { family: 'Archivo Black', id: 'Archivo_Black', slug: 'archivo-black', weights: ['400'] },
  {
    family: 'Atkinson Hyperlegible',
    id: 'Atkinson_Hyperlegible',
    slug: 'atkinson-hyperlegible',
    weights: ['400', '700'],
  },
  { family: 'Bangers', id: 'Bangers', slug: 'bangers', weights: ['400'] },
  {
    family: 'Barlow Condensed',
    id: 'Barlow_Condensed',
    slug: 'barlow-condensed',
    weights: ['400', '500', '600', '700'],
  },
  { family: 'Bungee', id: 'Bungee', slug: 'bungee', weights: ['400'] },
  {
    family: 'Cascadia Code',
    id: 'Cascadia_Code',
    slug: 'cascadia-code',
    weights: ['400', '500', '600', '700'],
  },
  {
    family: 'Cascadia Mono',
    id: 'Cascadia_Mono',
    slug: 'cascadia-mono',
    weights: ['400', '500', '600', '700'],
  },
  {
    family: 'Cinzel',
    id: 'Cinzel',
    slug: 'cinzel',
    weights: ['400', '500', '600', '700', '800', '900'],
  },
  {
    family: 'Cormorant Garamond',
    id: 'Cormorant_Garamond',
    slug: 'cormorant-garamond',
    weights: ['400', '500', '600', '700'],
  },
  {
    family: 'Cormorant Unicase',
    id: 'Cormorant_Unicase',
    slug: 'cormorant-unicase',
    weights: ['400', '500', '600', '700'],
  },
  { family: 'Courier Prime', id: 'Courier_Prime', slug: 'courier-prime', weights: ['400', '700'] },
  { family: 'DM Mono', id: 'DM_Mono', slug: 'dm-mono', weights: ['400', '500'] },
  { family: 'DM Sans', id: 'DM_Sans', slug: 'dm-sans', weights: ['400', '500', '600', '700'] },
  {
    family: 'EB Garamond',
    id: 'EB_Garamond',
    slug: 'eb-garamond',
    weights: ['400', '500', '600', '700', '800'],
  },
  {
    family: 'IBM Plex Mono',
    id: 'IBM_Plex_Mono',
    slug: 'ibm-plex-mono',
    weights: ['400', '500', '600', '700'],
  },
  {
    family: 'IBM Plex Sans',
    id: 'IBM_Plex_Sans',
    slug: 'ibm-plex-sans',
    weights: ['400', '500', '600', '700'],
  },
  {
    family: 'IBM Plex Serif',
    id: 'IBM_Plex_Serif',
    slug: 'ibm-plex-serif',
    weights: ['400', '500', '600', '700'],
  },
  { family: 'IM Fell English', id: 'IM_Fell_English', slug: 'im-fell-english', weights: ['400'] },
  {
    family: 'Inter',
    id: 'Inter',
    slug: 'inter',
    weights: ['400', '500', '600', '700', '800', '900'],
  },
  {
    family: 'JetBrains Mono',
    id: 'JetBrains_Mono',
    slug: 'jetbrains-mono',
    weights: ['400', '500', '600', '700'],
  },
  {
    family: 'Libre Baskerville',
    id: 'Libre_Baskerville',
    slug: 'libre-baskerville',
    weights: ['400', '700'],
  },
  { family: 'Marcellus', id: 'Marcellus', slug: 'marcellus', weights: ['400'] },
  {
    family: 'Merriweather',
    id: 'Merriweather',
    slug: 'merriweather',
    weights: ['400', '500', '600', '700', '800', '900'],
  },
  { family: 'Modak', id: 'Modak', slug: 'modak', weights: ['400'] },
  {
    family: 'Noto Sans',
    id: 'Noto_Sans',
    slug: 'noto-sans',
    weights: ['400', '500', '600', '700'],
  },
  {
    family: 'Noto Sans JP',
    id: 'Noto_Sans_JP',
    slug: 'noto-sans-jp',
    weights: ['400', '700'],
  },
  {
    family: 'Nunito Sans',
    id: 'Nunito_Sans',
    slug: 'nunito-sans',
    weights: ['400', '500', '600', '700'],
  },
  {
    family: 'Orbitron',
    id: 'Orbitron',
    slug: 'orbitron',
    weights: ['400', '500', '600', '700', '800', '900'],
  },
  { family: 'Oswald', id: 'Oswald', slug: 'oswald', weights: ['400', '500', '600', '700'] },
  {
    family: 'Permanent Marker',
    id: 'Permanent_Marker',
    slug: 'permanent-marker',
    weights: ['400'],
  },
  {
    family: 'Playfair Display',
    id: 'Playfair_Display',
    slug: 'playfair-display',
    weights: ['400', '500', '600', '700', '800', '900'],
  },
  { family: 'Poiret One', id: 'Poiret_One', slug: 'poiret-one', weights: ['400'] },
  { family: 'Poppins', id: 'Poppins', slug: 'poppins', weights: ['400', '500', '600', '700'] },
  { family: 'Press Start 2P', id: 'Press_Start_2P', slug: 'press-start-2p', weights: ['400'] },
  {
    family: 'Public Sans',
    id: 'Public_Sans',
    slug: 'public-sans',
    weights: ['400', '500', '600', '700'],
  },
  { family: 'Rajdhani', id: 'Rajdhani', slug: 'rajdhani', weights: ['400', '500', '600', '700'] },
  { family: 'Roboto', id: 'Roboto', slug: 'roboto', weights: ['400', '500', '700'] },
  {
    family: 'Roboto Flex',
    id: 'Roboto_Flex',
    slug: 'roboto-flex',
    weights: ['400', '500', '600', '700'],
  },
  {
    family: 'Roboto Mono',
    id: 'Roboto_Mono',
    slug: 'roboto-mono',
    weights: ['400', '500', '600', '700'],
  },
  { family: 'Share Tech Mono', id: 'Share_Tech_Mono', slug: 'share-tech-mono', weights: ['400'] },
  {
    family: 'Shippori Mincho',
    id: 'Shippori_Mincho',
    slug: 'shippori-mincho',
    weights: ['400', '700'],
  },
  { family: 'Silkscreen', id: 'Silkscreen', slug: 'silkscreen', weights: ['400', '700'] },
  {
    family: 'Source Code Pro',
    id: 'Source_Code_Pro',
    slug: 'source-code-pro',
    weights: ['400', '500', '600', '700'],
  },
  {
    family: 'Source Sans 3',
    id: 'Source_Sans_3',
    slug: 'source-sans-3',
    weights: ['400', '500', '600', '700'],
  },
  {
    family: 'Source Serif 4',
    id: 'Source_Serif_4',
    slug: 'source-serif-4',
    weights: ['400', '500', '600', '700'],
  },
  {
    family: 'Space Grotesk',
    id: 'Space_Grotesk',
    slug: 'space-grotesk',
    weights: ['400', '500', '600', '700'],
  },
  { family: 'Space Mono', id: 'Space_Mono', slug: 'space-mono', weights: ['400', '700'] },
  { family: 'Special Elite', id: 'Special_Elite', slug: 'special-elite', weights: ['400'] },
  { family: 'Spectral', id: 'Spectral', slug: 'spectral', weights: ['400', '500', '600', '700'] },
  { family: 'Syne', id: 'Syne', slug: 'syne', weights: ['400', '500', '600', '700', '800'] },
  {
    family: 'UnifrakturMaguntia',
    id: 'UnifrakturMaguntia',
    slug: 'unifrakturmaguntia',
    weights: ['400'],
  },
  { family: 'VT323', id: 'VT323', slug: 'vt323', weights: ['400'] },
] as const;

export const GOOGLE_FONT_VAR_MAP: Readonly<Record<string, string>> = Object.freeze(
  Object.fromEntries(
    GOOGLE_FONT_DEFS.map((d) => [d.family.toLowerCase(), `var(--font-${d.slug})`]),
  ),
);

const GOOGLE_FONT_BY_NAME = new Map(GOOGLE_FONT_DEFS.map((d) => [d.family.toLowerCase(), d]));

function splitFontStack(stack: string): string[] {
  return stack
    .split(',')
    .map((segment) =>
      segment
        .trim()
        .replace(/^['\"]|['\"]$/g, '')
        .trim(),
    )
    .filter(Boolean);
}

export function resolvePreviewFontStack(stack: string): string {
  return stack
    .split(',')
    .map((segment) => {
      const raw = segment.trim();
      if (!raw) return raw;
      const family = raw.replace(/^['\"]|['\"]$/g, '').trim();
      const mapped = GOOGLE_FONT_VAR_MAP[family.toLowerCase()];
      if (mapped) return mapped;
      return raw;
    })
    .join(', ');
}

export function extractGoogleFonts(typography: ThemeTypography): string[] {
  const seen = new Set<string>();
  for (const stack of [typography.display, typography.body, typography.mono]) {
    for (const family of splitFontStack(stack)) {
      const def = GOOGLE_FONT_BY_NAME.get(family.toLowerCase());
      if (!def) continue;
      seen.add(def.family);
    }
  }
  return [...seen].sort((a, b) => a.localeCompare(b));
}

export function buildGoogleFontsUrl(families: readonly string[]): string | null {
  if (families.length === 0) return null;
  const params = families
    .map((family) => {
      const def = GOOGLE_FONT_BY_NAME.get(family.toLowerCase());
      if (!def) return null;
      const weights = [...def.weights].join(';');
      return `family=${encodeURIComponent(def.family).replace(/%20/g, '+')}:wght@${weights}`;
    })
    .filter((v): v is string => v !== null);
  if (params.length === 0) return null;
  return `https://fonts.googleapis.com/css2?${params.join('&')}&display=swap`;
}

export function isGoogleFontFamily(family: string): boolean {
  return GOOGLE_FONT_BY_NAME.has(family.trim().toLowerCase());
}
